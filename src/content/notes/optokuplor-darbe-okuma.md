---
code: AN-001
title: 'Optokuplörle endüstriyel darbe okuma: kesme, debounce ve gürültü'
description: 'Bir dikiş makinesinin darbe çıkışını saymak kâğıt üzerinde tek satır kod. Sahada ise toprak farkı, motor gürültüsü ve kontak sekmesiyle uğraşmak gerekiyor. Galvanik izolasyondan zaman tabanlı debounce’a, güvenilir sayımın adımları.'
date: 2026-12-01
lang: tr
translation: optocoupler-pulse-reading
tags: [donanım, ISR, ESP-IDF, endüstriyel]
draft: true # [BOŞLUKLARI DOLDURUNCA false YAP]
---

Bir dikiş makinesinin her turda verdiği darbeyi saymak kâğıt üzerinde basit görünür: bir GPIO, bir kesme, bir sayaç. Masada da öyledir. Ama aynı kodu fabrikaya götürdüğünüzde makine ile mikrodenetleyici farklı gerilim ve topraklarda çalışır, motorlar hatta gürültü basar ve mekanik kontaklar her darbede birkaç kez seker. Sayaç ya darbe kaçırır ya da olmayan darbeleri sayar; verim raporu da ancak bu sayı kadar doğrudur.

Bu yazı, [tekstil performans takip cihazında](/projeler/tekstil-performans-takip/) darbe okumayı nasıl güvenilir hale getirdiğimi anlatıyor: sinyali neden izole ettiğimi, devrenin nasıl kurulduğunu, yazılım tarafında sekmeleri nasıl elediğimi ve sahada neyle karşılaştığımı.

<div class="tldr">
<span class="k">// kısaca</span>
<ul>
<li>Makinenin darbe çıkışı MCU’ya doğrudan değil, <strong>optokuplör</strong> üzerinden bağlanıyor; iki taraf arasında galvanik bağ yok.</li>
<li>Optokuplör çıkışı aktif-düşük; <strong>düşen kenarda kesme</strong> alınıyor.</li>
<li>Sekmeler, son kabul edilen kenardan bu yana geçen süreye bakan <strong>zaman tabanlı debounce</strong> ile eleniyor. ISR içinde bekleme yok.</li>
<li>Debounce süresi, sekme süresinden uzun ama iki gerçek darbe arasındaki en kısa süreden kısa seçiliyor.</li>
</ul>
</div>

## Sorun: saymak kolay, doğru saymak zor

Darbe sayımında hatalar iki yönde olur ve ikisi de rapora doğrudan yansır:

- **Kaçırılan darbe:** Sinyal eşiği aşacak kadar güçlü değilse ya da yazılım bir kenarı gözden kaçırırsa üretim olduğundan az görünür.
- **Fazladan sayılan darbe:** Kontak sekmesi, motor kalkışındaki geçici gerilimler ya da kabloya binen gürültü tek bir darbeyi birkaç darbeye çevirir.

Bu iki hatanın kaynağı farklıdır: biri elektriksel arayüz, diğeri zamanlama. Bu yüzden çözüm de iki katmanlı: önce donanımda temiz ve güvenli bir sinyal, sonra yazılımda o sinyali doğru yorumlamak.

## Neden galvanik izolasyon?

Makinenin darbe çıkışını doğrudan MCU pinine bağlamak, iki sistemin toprağını birleştirmek demek. Fabrika ortamında bu üç risk getirir:

1. **Toprak potansiyel farkı:** Makine ile cihaz aynı noktadan topraklanmamışsa iki toprak arasında gerilim farkı oluşur ve sinyal hattı üzerinden akım akar.
2. **Geçici gerilimler:** Motor ve röle anahtarlaması hatta kısa ama yüksek gerilim sıçramaları bindirir.
3. **Kablolama hatası:** Yanlış bağlanan tek bir kablo, MCU’nun kaldıramayacağı bir gerilimi pinine taşıyabilir.

Optokuplör sinyali ışıkla taşır: giriş tarafında bir LED, çıkış tarafında bir fototransistör vardır ve aralarında elektriksel bağ yoktur. Makine tarafında ne olursa olsun, MCU tarafı yalnızca “ışık var / yok” bilgisini görür. Bir arıza tek bir kartla sınırlı kalır, bütün hatta yayılmaz.

## Devre: sinyal yolu

<figure>
<div style="border:1px solid var(--line);border-radius:14px;background:var(--panel);padding:24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px 0;font-family:var(--mono);font-size:13px;line-height:1.5">
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">Makine darbe<br><span style="color:var(--dim)">[GERİLİM]</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">R akım<br><span style="color:var(--dim)">sınırlama</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--accent);border-radius:10px;padding:12px 14px;background:var(--card)">Optokuplör<br><span style="color:var(--dim)">[MODEL]</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">Pull-up<br><span style="color:var(--dim)">3,3 V</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">MCU GPIO<br><span style="color:var(--dim)">kesme</span></span>
</div>
<figcaption>Şekil 1 — Sinyal yolu: makine tarafı solda, MCU tarafı sağda; optokuplör iki tarafı ayırıyor. [Gerçek şema görüntüsüyle değiştir]</figcaption>
</figure>

Devrenin iki yarısında üç değer belirleyici:

- **Giriş direnci:** LED akımını sınırlar. Değeri, makinenin darbe gerilimi (V<sub>in</sub>), LED’in ileri yön gerilimi (V<sub>F</sub>) ve hedef LED akımından (I<sub>F</sub>) gelir: R = (V<sub>in</sub> − V<sub>F</sub>) / I<sub>F</sub>.
- **CTR payı:** Optokuplörün akım aktarım oranı (CTR), çıkış transistörünün ne kadar akım çekebileceğini belirler. CTR sıcaklıkla ve LED yaşlandıkça düşer; bu yüzden devre, veri sayfasındaki en kötü durum CTR’siyle bile çıkışı sıfıra çekebilecek şekilde payla tasarlanır.
- **Pull-up direnci:** Küçük değer kenarları hızlandırır ama daha çok akım harcar; büyük değer gürültüye karşı hattı daha hassas bırakır.

[Bu cihazdaki gerçek değerler: darbe gerilimi, LED akımı, seçilen direnç değerleri, optokuplör modeli ve CTR payı; bu modeli neden seçtiğin — 1 paragraf.]

## Yazılım: kesme ve zaman tabanlı debounce

Optokuplör çıkışı aktif-düşük: darbe geldiğinde LED yanar, transistör iletime geçer ve hat sıfıra çekilir. Bu yüzden kesmeyi **düşen kenarda** alıyoruz.

Sekmeleri elemenin klasik yolu, kesme geldikten sonra birkaç milisaniye beklemek ya da kesmeyi bir süre kapatmaktır. İkisi de ISR’yi uzatır veya ek bir zamanlayıcı ister. Burada daha basit bir yol kullanıyoruz: her kenarda zaman damgası alıp, **son kabul edilen kenardan bu yana yeterli süre geçmediyse** kenarı yok sayıyoruz. ISR birkaç mikrosaniyede biter, hiçbir şey beklemez.

```c
#define PULSE_GPIO   GPIO_NUM_4
#define DEBOUNCE_US  2000   // makinenin hızına göre ayarla

static volatile uint32_t pulse_count;
static volatile int64_t  last_edge_us;

static void IRAM_ATTR pulse_isr(void *arg)
{
    int64_t now = esp_timer_get_time();
    if (now - last_edge_us >= DEBOUNCE_US) {
        pulse_count++;
        last_edge_us = now;
    }
}

void pulse_init(void)
{
    gpio_config_t io = {
        .pin_bit_mask = 1ULL << PULSE_GPIO,
        .mode         = GPIO_MODE_INPUT,
        .pull_up_en   = GPIO_PULLUP_ENABLE,
        .intr_type    = GPIO_INTR_NEGEDGE,   // aktif-düşük çıkış
    };
    gpio_config(&io);
    gpio_install_isr_service(0);
    gpio_isr_handler_add(PULSE_GPIO, pulse_isr, NULL);
}
```

Koddaki birkaç tercih:

- `esp_timer_get_time()` mikrosaniye çözünürlüklü, açılıştan beri artan 64 bit bir sayaç döndürür; taşma pratikte söz konusu değil.
- `pulse_count` ve `last_edge_us` hem ISR’de hem görevlerde görüldüğü için `volatile`. Sayacı okuyan görev, okuyup sıfırlamayı tek adımda yapacaksa bunu kısa bir kritik bölge içinde yapmalı; aksi halde iki işlem arasına giren bir darbe kaybolur.
- ISR yalnızca sayar. Ekrana yazma, ağa gönderme gibi işler görev tarafında, sayacın periyodik okunmasıyla yapılır.

### Debounce süresini seçmek

`DEBOUNCE_US` iki sınır arasında kalmalı:

- **Alt sınır:** Kontağın sekme süresi. Bundan kısa seçilirse sekmeler ayrı darbe olarak sayılır.
- **Üst sınır:** İki gerçek darbe arasındaki en kısa süre. Makinenin en yüksek hızı dakikada n tur ve her turda bir darbe varsa bu süre 60 / n saniyedir. Bundan uzun seçilirse gerçek darbeler kaçırılır.

[Bu makinenin en yüksek dikiş hızı, ölçtüğün sekme süresi ve 2000 µs’yi neden seçtiğin — 1 paragraf.]

## Sahadaki gürültü

Masada temiz görünen sinyal, makinenin üzerinde başka bir şeye dönüşebilir. Şekil 2 bu farkı temsili olarak gösteriyor: üstte optokuplör çıkışındaki ham sinyal ve her düşen kenarın ardından gelen sekmeler, altta debounce sonrası sayılan darbeler.

<figure>
<div class="scope">
<svg viewBox="0 0 720 200" role="img" aria-label="Ham optokuplör çıkışında sekmeler ve debounce sonrası temiz darbeler" style="width:100%;height:auto">
<g><text x="8" y="20">OPTO_OUT (ham)</text><text x="8" y="122">SAYILAN</text></g>
<path class="draw ch1" pathLength="1000" d="M8 40 H120 V86 H124 V44 H128 V86 H132 V50 H136 V86 H260 V40 H264 V82 H268 V40 H400 V86 H404 V46 H408 V86 H540 V40 H544 V80 H548 V40 H712" fill="none" stroke-width="2"/>
<path class="draw ch2" pathLength="1000" style="animation-delay:.4s" d="M8 140 H120 V186 H260 V140 H400 V186 H540 V140 H712" fill="none" stroke-width="2"/>
</svg>
</div>
<figcaption>Şekil 2 — Temsili mantık analizörü görüntüsü, ölçüm değil. [Kendi yakaladığın görüntüyle değiştir]</figcaption>
</figure>

[Sahada karşılaştığın gürültü: motor kalkışında sahte darbeler, kablo uzunluğu, ekranlama; bunu nasıl ölçtüğün (osiloskop / lojik analizör) ve nasıl çözdüğün — 2 paragraf.]

## Başka yollar

Yazılımda debounce tek seçenek değil. Aynı soruna yaklaşmanın iki yaygın yolu daha var:

| Yöntem | Artısı | Dikkat edilecek |
|---|---|---|
| **Donanım sayacı (PCNT)** | ESP32-S3’ün darbe sayıcı birimi kenarları CPU’ya kesme göndermeden sayar; dahili glitch filtresi çok kısa sıçramaları eler. | Glitch filtresi mikrosaniye mertebesindeki darbeler içindir; milisaniyelik kontak sekmesini tek başına elemez. |
| **RC filtre + Schmitt tetikleyici** | Gürültüyü daha MCU’ya ulaşmadan bastırır; yazılım sade kalır. | Filtre zaman sabiti, en yüksek darbe hızında kenarları yuvarlamayacak kadar kısa olmalı. |

[Bu cihazda bunlardan birini neden kullanmadığın ya da bir sonraki revizyonda kullanıp kullanmayacağın — 1–2 cümle.]

## Sonuç

Güvenilir darbe sayımı tek bir hileyle değil, katmanlarla gelir: izolasyon arızayı ve toprak sorunlarını sınırlar, devre değerleri sinyalin her koşulda eşiği aşmasını sağlar, zaman tabanlı debounce da sekmeleri ISR’yi uzatmadan eler.

[20 makinelik pilotta ne gözlemlendi: kaçırılan ya da fazladan sayılan darbe oranı, bunu neyle karşılaştırarak ölçtüğün ve bir sonraki revizyonda neyi değiştirirdin — 1 paragraf.]

## Kaynaklar

<ul class="refs">
<li><a href="https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/gpio.html">ESP-IDF — GPIO ve GPIO kesmeleri (ESP32-S3)</a></li>
<li><a href="https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/system/esp_timer.html">ESP-IDF — esp_timer (yüksek çözünürlüklü zamanlayıcı)</a></li>
<li><a href="https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/pcnt.html">ESP-IDF — Pulse Counter (PCNT)</a></li>
<li>[Kullandığın optokuplörün veri sayfası bağlantısı]</li>
</ul>
