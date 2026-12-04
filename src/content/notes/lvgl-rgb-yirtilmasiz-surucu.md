---
code: AN-002
title: 'ESP32-S3 RGB panelde LVGL: yırtılmasız sürücü, direct mode ve fontlar'
description: '800×480 RGB panelde PSRAM çift framebuffer, bounce buffer ve LVGL direct mode ile yırtılmayı önlemek; lv_font_conv ile Türkçe font alt kümeleri.'
date: 2026-12-04
lang: tr
tags: [LVGL, ESP-IDF, ESP32-S3, ekran]
minutes: 9
draft: true # [BOŞLUKLARI DOLDURUNCA false YAP]
toc:
  - { id: 'sorun-yırtılma', label: '01 Sorun: yırtılma' }
  - { id: panel-ve-zamanlama, label: '02 Panel ve zamanlama' }
  - { id: direct-mode, label: '03 Direct mode' }
  - { id: fontlar, label: '04 Fontlar' }
  - { id: arka-plan, label: '05 Arka plan' }
  - { id: 'sonuç', label: '06 Sonuç' }
---

Masaüstü bilgi panelim bir Waveshare ESP32-S3-Touch-LCD-7 üzerinde çalışıyor: 800×480, 16 bit paralel RGB arayüz, GT911 dokunmatik ve arka ışığı süren bir CH422G G/Ç genişletici. RGB panelin SPI ekranlardan temel farkı, kendi belleği olmaması: ESP32-S3 her kareyi pikselleri sürekli göndererek tazeler. Bu not, LVGL 8.4 ile bu tür bir panelde yırtılmayı nasıl engellediğimi ve fontları nasıl hazırladığımı anlatıyor.

> **Not:** Port katmanı (`lvgl_port.c`, `waveshare_rgb_lcd_port.c`) Espressif'in "RGB avoid tearing" örneğinden geliyor (CC0). Bu yazı o örneği sıfırdan yazmış gibi yapmıyor; hangi ayarı neden seçtiğimi ve çalışırken ne olduğunu anlatıyor.

## Sorun: yırtılma

RGB arayüzde LCD çevre birimi framebuffer'ı DMA ile kesintisiz okur. LVGL aynı arabelleğe çizim yaparken tarama o bölgeden geçerse ekranın üst yarısında yeni kare, alt yarısında eski kare görünür. Kaydırmalı `lv_tileview` geçişlerinde bu hemen göze batar.

[Yırtılmayı ilk nerede ve nasıl fark ettiğin — 1 paragraf. Varsa fotoğraf/video: public/media altına.]

## Panel ve zamanlama

```c
esp_lcd_rgb_panel_config_t panel_config = {
    .clk_src = LCD_CLK_SRC_DEFAULT,
    .timings = {
        .pclk_hz = 16 * 1000 * 1000,
        .h_res = 800, .v_res = 480,
        .hsync_pulse_width = 4, .hsync_back_porch = 8, .hsync_front_porch = 8,
        .vsync_pulse_width = 4, .vsync_back_porch = 8, .vsync_front_porch = 8,
        .flags = { .pclk_active_neg = 1 },
    },
    .data_width = 16,
    .bits_per_pixel = 16,                      // RGB565
    .num_fbs = LVGL_PORT_LCD_RGB_BUFFER_NUMS,  // mod 3 → 2
    .bounce_buffer_size_px = 800 * 10,         // 10 satır
    .psram_trans_align = 64,
    .flags = { .fb_in_psram = 1 },
    /* ... GPIO'lar ... */
};
```

Bu değerlerden çıkan birkaç hesap (ölçüm değil, aritmetik):

- Bir kare: 800 × 480 × 2 B = **768 000 B (750 KiB)**. İki framebuffer PSRAM'de ≈ 1,5 MB yer tutar; dahili SRAM'e sığmaz.
- Porch ve senkron darbeleriyle bir satır 820, bir kare 500 PCLK satırı: 820 × 500 = 410 000 saat. 16 MHz'de teorik tazeleme ≈ **39 Hz**.
- Bounce buffer: 800 × 10 piksel × 2 B = 16 000 B, dahili SRAM'de. DMA PSRAM yerine bu küçük arabellekten okur, CPU onu PSRAM'den doldurur; PSRAM bant genişliği Wi-Fi ve LVGL ile paylaşılırken görüntünün kaymasını engelleyen şey bu.

Bounce buffer açıkken "kare bitti" bilgisi `on_vsync` yerine `on_bounce_frame_finish` olayından gelir; port bunu derleme zamanında seçiyor:

```c
esp_lcd_rgb_panel_event_callbacks_t cbs = {
#if EXAMPLE_RGB_BOUNCE_BUFFER_SIZE > 0
    .on_bounce_frame_finish = rgb_lcd_on_vsync_event,
#else
    .on_vsync = rgb_lcd_on_vsync_event,
#endif
};
```

[16 MHz PCLK'yi neden seçtin, daha yüksekte ne gördün? Kendi ölçtüğün kare hızı (LV_USE_PERF_MONITOR açık): [FPS] / [CPU %].]

## Direct mode

Port üç yırtılma önleme modu sunuyor:

| Mod | RGB framebuffer | LVGL modu |
| --- | --- | --- |
| 1 | 2 | full refresh |
| 2 | 3 | full refresh |
| 3 | 2 | direct mode |

Ben `CONFIG_EXAMPLE_LVGL_PORT_AVOID_TEAR_MODE=3` kullanıyorum. Bu modda LVGL'e ayrı bir çizim arabelleği verilmiyor; panelin kendi iki framebuffer'ı doğrudan LVGL'in iki arabelleği oluyor:

```c
buffer_size = LVGL_PORT_H_RES * LVGL_PORT_V_RES;
ESP_ERROR_CHECK(esp_lcd_rgb_panel_get_frame_buffer(panel_handle, 2, &buf1, &buf2));
lv_disp_draw_buf_init(&disp_buf, buf1, buf2, buffer_size);
disp_drv.direct_mode = 1;
```

LVGL yalnızca değişen alanları, ekrandaki konumlarıyla, o an gösterilmeyen arabelleğe çizer. Flush geri çağrısı sadece son alanda çalışır: paneli yeni arabelleğe çevirir ve kare bitene kadar bekler.

```c
static void flush_callback(lv_disp_drv_t *drv, const lv_area_t *area, lv_color_t *color_map)
{
    esp_lcd_panel_handle_t panel_handle = (esp_lcd_panel_handle_t) drv->user_data;

    if (lv_disp_flush_is_last(drv)) {
        /* RGB çıkışını color_map arabelleğine çevir */
        esp_lcd_panel_draw_bitmap(panel_handle, area->x1, area->y1,
                                  area->x2 + 1, area->y2 + 1, color_map);
        /* Önceki arabelleğin gönderimi bitene kadar bekle */
        ulTaskNotifyValueClear(NULL, ULONG_MAX);
        ulTaskNotifyTake(pdTRUE, portMAX_DELAY);
    }
    lv_disp_flush_ready(drv);
}
```

Bekleme, kesmeden gelen bir task bildirimiyle biter. Kesme tarafı kısa:

```c
bool lvgl_port_notify_rgb_vsync(void)
{
    BaseType_t need_yield = pdFALSE;
    xTaskNotifyFromISR(lvgl_task_handle, ULONG_MAX, eNoAction, &need_yield);
    return (need_yield == pdTRUE);
}
```

İki arabellek arasında tutarlılığı LVGL 8.4'ün kendisi sağlıyor: direct mode ve `buf2` varsa, bir karede çizilen alanları `sync_areas` listesine ekliyor ve bir sonraki karenin başında `refr_sync_areas()` ile bu alanları diğer arabelleğe kopyalıyor. Yani her kare tam ekran çizilmiyor, yalnızca değişen dikdörtgenler iki kez yazılıyor.

LVGL ayrı bir FreeRTOS görevinde (çekirdek 1, öncelik 2, 6 KB yığın) `lv_timer_handler()` çağırıyor; diğer görevler LVGL'e yalnızca özyinelemeli bir mutex ile dokunuyor:

```c
if (lvgl_port_lock(-1)) {
    ui_init();
    lvgl_port_unlock();
}
```

[Mod 1/2 ile mod 3'ü karşılaştırdın mı? Kaydırma akıcılığı, PSRAM kullanımı, gözlem — 1 paragraf.]

## Fontlar

Arayüzde Manrope ve Tabler ikon seti kullanıyorum; hepsi `lv_font_conv` ile `--bpp 4` dönüştürüldü (büyük puntoda kenar yumuşatma için 4 bit şart). Önemli olan alt küme: 163 px saat fontu yalnızca rakamlar ve iki nokta içeriyor.

```bash
# Saat: yalnızca 0-9 ve ':'
lv_font_conv --font Manrope-Medium.ttf --size 163 --bpp 4 --format lvgl \
  --symbols 0123456789: --lv-font-name manrope_medium_163_num -o manrope_medium_163_num.c

# Gövde: ASCII + Türkçe karakterler
lv_font_conv --font Manrope-Light.ttf --size 20 --bpp 4 --format lvgl \
  -r 0x20-0x7E,0xC7,0xD6,0xDC,0xE7,0xF6,0xFC,0x11E,0x11F,0x130,0x131,0x15E,0x15F \
  --lv-font-name manrope_light_20 -o manrope_light_20.c

# İkonlar: Tabler'dan yalnızca kullanılan 7 glif
lv_font_conv --font tabler-icons-outline.ttf --size 36 --bpp 4 --format lvgl \
  -r 0xea2d,0xeae2,0xeb51,0xed45,0xed46,0xed4b,0xed4c \
  --lv-font-name tabler_icons_36 -o tabler_icons_36.c
```

Türkçe aralık: Ç Ö Ü ç ö ü (Latin-1) ile Ğ ğ İ ı Ş ş (Latin Extended-A). Bunlardan biri eksik kalırsa LVGL o harfi boş bırakır; "Öğle" yerine "Öle" görürsün.

İkon glifleri `ui_theme.h` içinde makro olarak duruyor, böylece kod okunur kalıyor:

```c
#define UI_ICON_PLAYER_PLAY ""
#define UI_ICON_VOLUME      ""
#define UI_ICON_LOCK        ""
```

[Font dosyalarının flash'ta kapladığı yer: [KB]. Alt küme almadan önce ve sonra.]

## Arka plan

Panelin arka planı ilk başta `LV_DITHER_ERR_DIFF` ile çalışma anında hesaplanan bir gradyandı. Her yeniden çizimde tekrar hesaplandığı için tileview kaydırma animasyonlarında takılma yaptı. Şimdi `assets/gen_bg_gradient.py` gradyanı bir kez 800×480 RGB565 görüntüye pişiriyor ve LVGL onu sadece kopyalıyor:

```c
lv_style_init(&s_style_bg_gradient);
lv_style_set_bg_img_src(&s_style_bg_gradient, &bg_gradient);
lv_style_set_bg_img_opa(&s_style_bg_gradient, LV_OPA_COVER);
```

Önce dar bir şeridi döşemeyi denedim; dither deseninin tekrarı dalga gibi bir artefakt olarak görünür oldu. Ardından denenen her dither yöntemi (satır başına hata yayma, düz ve üçgen gürültü) gerçek panelde ya desen ya da kumlanma olarak göründü. Sonuçta dither yok, düz RGB565 yuvarlama ve tam genişlikte tek görüntü. Bedeli flash'ta 768 000 B.

[Takılmayı nasıl ölçtün/fark ettin, değişiklikten sonraki fark — 1 paragraf.]

## Sonuç

[Panelin şu anki durumu, günlük kullanımda gözlemlediğin kare hızı ve bellek tablosu, bir sonraki revizyonda neyi değiştirirdin (ör. LVGL v9'a geçiş, PPA/2D DMA, daha yüksek PCLK).]
