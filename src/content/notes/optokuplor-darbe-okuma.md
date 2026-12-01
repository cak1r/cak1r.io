---
code: AN-001
title: 'Optokuplörle endüstriyel darbe okuma: kesme, debounce ve gürültü'
description: 'Dikiş makinesinin darbe çıkışını galvanik izolasyonla okuyup kesme ve zaman tabanlı debounce ile güvenilir saymak.'
date: 2026-12-01
lang: tr
tags: [donanım, ISR, ESP-IDF, endüstriyel]
minutes: 8
draft: true # [BOŞLUKLARI DOLDURUNCA false YAP]
toc:
  - { id: neden-izolasyon, label: '01 Neden izolasyon?' }
  - { id: devre, label: '02 Devre' }
  - { id: kesme-ve-debounce, label: '03 Kesme ve debounce' }
  - { id: 'sahadaki-gürültü', label: '04 Sahadaki gürültü' }
  - { id: 'sonuç', label: '05 Sonuç' }
---

Bir dikiş makinesinin her dikiş turunda verdiği darbeyi saymak kâğıt üzerinde basit: bir GPIO, bir kesme, bir sayaç. Sahada ise makine ile mikrodenetleyici farklı gerilim ve topraklarda çalışır, motorlar gürültü üretir ve mekanik kontaklar seker. Bu not, tekstil performans takip cihazında darbe okumayı nasıl güvenilir hale getirdiğimi anlatıyor.

## Neden izolasyon?

Makinenin darbe çıkışını doğrudan MCU pinine bağlamak, iki sistemin toprağını birleştirmek demek. Toprak potansiyel farkları, motor kaynaklı geçici gerilimler ve yanlış kablolama riski tek bir kartı değil, bütün hattı tehlikeye atar. Optokuplör sinyali ışıkla taşır; iki taraf arasında galvanik bağ kalmaz.

## Devre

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
<figcaption>Şekil 1 — Sinyal yolu. [Gerçek şema görüntüsüyle değiştir]</figcaption>
</figure>

[Devre değerleri: LED akımı, direnç seçimi, CTR payı ve neden bu optokuplörü seçtiğin — 1 paragraf.]

## Kesme ve debounce

Optokuplör çıkışı aktif-düşük: darbe geldiğinde transistör iletime geçer ve hat sıfıra çekilir. Düşen kenarda kesme alıp, son kenardan bu yana geçen süreye bakarak sekmeleri eliyoruz.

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

> **Not:** `DEBOUNCE_US` değerini makinenin en yüksek dikiş hızına göre seç: iki gerçek darbe arasındaki en kısa süreden küçük, sekme süresinden büyük olmalı.

## Sahadaki gürültü

<figure>
<div style="border:1px solid var(--line);border-radius:14px;padding:16px 12px;background-color:var(--panel);background-image:linear-gradient(#18202780 1px,transparent 1px),linear-gradient(90deg,#18202780 1px,transparent 1px);background-size:40px 32px">
<svg viewBox="0 0 720 200" role="img" aria-label="Ham optokuplör çıkışında sekmeler ve debounce sonrası temiz darbeler" style="width:100%;height:auto">
<g font-family="JetBrains Mono Variable, monospace" font-size="11" fill="#8B98A5"><text x="8" y="20">OPTO_OUT (ham)</text><text x="8" y="122">SAYILAN</text></g>
<path class="draw" pathLength="1000" d="M8 40 H120 V86 H124 V44 H128 V86 H132 V50 H136 V86 H260 V40 H264 V82 H268 V40 H400 V86 H404 V46 H408 V86 H540 V40 H544 V80 H548 V40 H712" fill="none" stroke="#35D4A4" stroke-width="2"/>
<path class="draw" pathLength="1000" style="animation-delay:.4s" d="M8 140 H120 V186 H260 V140 H400 V186 H540 V140 H712" fill="none" stroke="#F5A524" stroke-width="2"/>
</svg>
</div>
<figcaption>Şekil 2 — Temsili mantık analizörü görüntüsü. [Kendi yakaladığın görüntüyle değiştir]</figcaption>
</figure>

[Sahada karşılaştığın gürültü: motor başlangıcında sahte darbeler, kablo uzunluğu, ekranlama ve bunu nasıl ölçüp çözdüğün — 2 paragraf.]

## Sonuç

[20 makinelik pilotta ne gözlemlendi, kaçırılan ya da fazladan sayılan darbe oranı ve bir sonraki revizyonda neyi değiştirirdin.]
