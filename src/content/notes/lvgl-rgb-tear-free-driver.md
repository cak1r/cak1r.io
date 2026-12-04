---
code: AN-002
title: 'LVGL on an ESP32-S3 RGB panel: tear-free driver, direct mode and fonts'
description: 'Avoiding tearing on an 800×480 RGB panel with double PSRAM framebuffers, a bounce buffer and LVGL direct mode; Turkish-aware font subsets with lv_font_conv.'
date: 2026-12-04
lang: en
tags: [LVGL, ESP-IDF, ESP32-S3, display]
minutes: 9
draft: true # [SET TO false ONCE THE GAPS ARE FILLED]
toc:
  - { id: the-problem-tearing, label: '01 The problem: tearing' }
  - { id: panel-and-timing, label: '02 Panel and timing' }
  - { id: direct-mode, label: '03 Direct mode' }
  - { id: fonts, label: '04 Fonts' }
  - { id: background, label: '05 Background' }
  - { id: conclusion, label: '06 Conclusion' }
---

My desk info panel runs on a Waveshare ESP32-S3-Touch-LCD-7: 800×480, a 16-bit parallel RGB interface, a GT911 touch controller and a CH422G I/O expander that drives the backlight. The key difference from an SPI display is that an RGB panel has no memory of its own: the ESP32-S3 refreshes every frame by streaming pixels continuously. This note covers how I keep that kind of panel from tearing with LVGL 8.4, and how I prepared the fonts.

> **Note:** The port layer (`lvgl_port.c`, `waveshare_rgb_lcd_port.c`) comes from Espressif's "RGB avoid tearing" example (CC0). This post doesn't pretend I wrote it from scratch; it explains which settings I chose, why, and what happens at runtime.

## The problem: tearing

On an RGB interface the LCD peripheral reads the framebuffer over DMA without pause. If the scan passes through a region while LVGL is drawing into that same buffer, the top half of the screen shows the new frame and the bottom half the old one. With swipeable `lv_tileview` transitions this is obvious immediately.

[Where and how you first noticed the tearing — 1 paragraph. Photo/video if you have one: under public/media.]

## Panel and timing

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
    .num_fbs = LVGL_PORT_LCD_RGB_BUFFER_NUMS,  // mode 3 → 2
    .bounce_buffer_size_px = 800 * 10,         // 10 lines
    .psram_trans_align = 64,
    .flags = { .fb_in_psram = 1 },
    /* ... GPIOs ... */
};
```

A few numbers that follow from these values (arithmetic, not measurements):

- One frame: 800 × 480 × 2 B = **768,000 B (750 KiB)**. Two framebuffers take ≈ 1.5 MB of PSRAM; they don't fit in internal SRAM.
- With porches and sync pulses a line is 820 clocks and a frame is 500 lines: 820 × 500 = 410,000 clocks. At 16 MHz the theoretical refresh is ≈ **39 Hz**.
- Bounce buffer: 800 × 10 pixels × 2 B = 16,000 B, in internal SRAM. DMA reads from this small buffer instead of PSRAM while the CPU refills it from PSRAM; that is what keeps the image from shifting when PSRAM bandwidth is shared with Wi-Fi and LVGL.

With the bounce buffer enabled, "frame done" comes from `on_bounce_frame_finish` instead of `on_vsync`; the port picks one at compile time:

```c
esp_lcd_rgb_panel_event_callbacks_t cbs = {
#if EXAMPLE_RGB_BOUNCE_BUFFER_SIZE > 0
    .on_bounce_frame_finish = rgb_lcd_on_vsync_event,
#else
    .on_vsync = rgb_lcd_on_vsync_event,
#endif
};
```

[Why 16 MHz PCLK, and what did you see above it? Your measured frame rate (with LV_USE_PERF_MONITOR on): [FPS] / [CPU %].]

## Direct mode

The port offers three anti-tearing modes:

| Mode | RGB framebuffers | LVGL mode |
| --- | --- | --- |
| 1 | 2 | full refresh |
| 2 | 3 | full refresh |
| 3 | 2 | direct mode |

I use `CONFIG_EXAMPLE_LVGL_PORT_AVOID_TEAR_MODE=3`. In this mode LVGL gets no separate draw buffer; the panel's own two framebuffers become LVGL's two buffers:

```c
buffer_size = LVGL_PORT_H_RES * LVGL_PORT_V_RES;
ESP_ERROR_CHECK(esp_lcd_rgb_panel_get_frame_buffer(panel_handle, 2, &buf1, &buf2));
lv_disp_draw_buf_init(&disp_buf, buf1, buf2, buffer_size);
disp_drv.direct_mode = 1;
```

LVGL draws only the changed areas, at their on-screen positions, into the buffer that isn't currently being shown. The flush callback only acts on the last area: it switches the panel to the new buffer and waits for the frame to finish.

```c
static void flush_callback(lv_disp_drv_t *drv, const lv_area_t *area, lv_color_t *color_map)
{
    esp_lcd_panel_handle_t panel_handle = (esp_lcd_panel_handle_t) drv->user_data;

    if (lv_disp_flush_is_last(drv)) {
        /* Switch the RGB output to the color_map buffer */
        esp_lcd_panel_draw_bitmap(panel_handle, area->x1, area->y1,
                                  area->x2 + 1, area->y2 + 1, color_map);
        /* Wait until the previous buffer has been sent out */
        ulTaskNotifyValueClear(NULL, ULONG_MAX);
        ulTaskNotifyTake(pdTRUE, portMAX_DELAY);
    }
    lv_disp_flush_ready(drv);
}
```

The wait ends with a task notification from the interrupt. The ISR side is short:

```c
bool lvgl_port_notify_rgb_vsync(void)
{
    BaseType_t need_yield = pdFALSE;
    xTaskNotifyFromISR(lvgl_task_handle, ULONG_MAX, eNoAction, &need_yield);
    return (need_yield == pdTRUE);
}
```

Keeping the two buffers consistent is LVGL 8.4's own job: in direct mode with a `buf2`, it adds the areas drawn in one frame to a `sync_areas` list and copies them into the other buffer at the start of the next frame with `refr_sync_areas()`. So frames are never redrawn in full; only the changed rectangles are written twice.

LVGL runs `lv_timer_handler()` in its own FreeRTOS task (core 1, priority 2, 6 KB stack); other tasks only touch LVGL through a recursive mutex:

```c
if (lvgl_port_lock(-1)) {
    ui_init();
    lvgl_port_unlock();
}
```

[Did you compare modes 1/2 with mode 3? Scroll smoothness, PSRAM use, what you saw — 1 paragraph.]

## Fonts

The UI uses Manrope and the Tabler icon set, all converted with `lv_font_conv` at `--bpp 4` (4 bits is essential for anti-aliasing at large sizes). The important part is subsetting: the 163 px clock font contains only digits and a colon.

```bash
# Clock: only 0-9 and ':'
lv_font_conv --font Manrope-Medium.ttf --size 163 --bpp 4 --format lvgl \
  --symbols 0123456789: --lv-font-name manrope_medium_163_num -o manrope_medium_163_num.c

# Body: ASCII + Turkish letters
lv_font_conv --font Manrope-Light.ttf --size 20 --bpp 4 --format lvgl \
  -r 0x20-0x7E,0xC7,0xD6,0xDC,0xE7,0xF6,0xFC,0x11E,0x11F,0x130,0x131,0x15E,0x15F \
  --lv-font-name manrope_light_20 -o manrope_light_20.c

# Icons: only the 7 Tabler glyphs in use
lv_font_conv --font tabler-icons-outline.ttf --size 36 --bpp 4 --format lvgl \
  -r 0xea2d,0xeae2,0xeb51,0xed45,0xed46,0xed4b,0xed4c \
  --lv-font-name tabler_icons_36 -o tabler_icons_36.c
```

The Turkish range is Ç Ö Ü ç ö ü (Latin-1) plus Ğ ğ İ ı Ş ş (Latin Extended-A). Miss one and LVGL leaves that letter blank: "Öğle" turns into "Öle".

The icon glyphs live as macros in `ui_theme.h`, which keeps the code readable:

```c
#define UI_ICON_PLAYER_PLAY ""
#define UI_ICON_VOLUME      ""
#define UI_ICON_LOCK        ""
```

[Flash used by the font files: [KB], before and after subsetting.]

## Background

The panel's background started out as a gradient computed at runtime with `LV_DITHER_ERR_DIFF`. Because it was recomputed on every redraw, it made the tileview scroll animations stutter. Now `assets/gen_bg_gradient.py` bakes the gradient once into an 800×480 RGB565 image and LVGL just copies it:

```c
lv_style_init(&s_style_bg_gradient);
lv_style_set_bg_img_src(&s_style_bg_gradient, &bg_gradient);
lv_style_set_bg_img_opa(&s_style_bg_gradient, LV_OPA_COVER);
```

I first tried tiling a narrow strip; the repeating dither pattern showed up as a wave-like artifact. After that, every dithering scheme I tried (per-row error diffusion, uniform and triangular noise) was visible on the real panel as either a pattern or grain. The result: no dithering, plain RGB565 rounding and a single full-width image. The cost is 768,000 B of flash.

[How you noticed/measured the stutter, and the difference after the change — 1 paragraph.]

## Conclusion

[Where the panel stands now, the frame rate and memory figures you see in daily use, and what you'd change in the next revision (e.g. moving to LVGL v9, PPA/2D DMA, a higher PCLK).]
