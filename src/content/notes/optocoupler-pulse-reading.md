---
code: AN-001
title: 'Reading industrial pulses through an optocoupler: interrupts, debounce and noise'
description: 'A sewing machine signals every time its thread-trimming knife fires. Counting that is one line of code on paper; in the field you deal with voltages that change from brand to brand, ground offsets and bounce. From isolation with a PC817 to time-based debounce, the steps to a count you can trust.'
date: 2026-12-01
updated: 2026-12-05
lang: en
translation: optokuplor-darbe-okuma
tags: [hardware, ISR, ESP-IDF, industrial]
---

On an industrial sewing machine, the automatic thread-trimming knife fires when a seam is finished, and the machine announces it with a signal. Counting that signal tells you directly how many pieces the machine has processed. On paper it is a simple job: one GPIO, one interrupt, one counter. In the field, though, every brand gives that signal at a different voltage, the machine and the microcontroller sit on different grounds, and the edges are not clean. The counter either misses cuts or counts ones that never happened, and the efficiency report is only as good as that number.

This article covers how I counted the knife signal reliably in the [textile performance tracking device](/en/projects/tekstil-performans-takip/): why the signal is isolated, how one circuit works across brands, how bounce is rejected in software, and where the job gets harder without an oscilloscope.

<div class="tldr">
<span class="k">// in short</span>
<ul>
<li>The machine’s knife signal reaches the MCU through a <strong>PC817 optocoupler</strong>, not directly; there is no galvanic connection between the two sides.</li>
<li>The input side has a <strong>1 kΩ series resistor</strong> and a <strong>10 kΩ</strong> resistor across the line. The same circuit worked unchanged on machines that signal at 3.3 V, 5 V and 12 V.</li>
<li>The optocoupler output is active-low; the interrupt fires on the <strong>falling edge</strong> and bounce is rejected with a <strong>time-based debounce</strong>. Nothing waits inside the ISR.</li>
</ul>
</div>

## The problem: counting is easy, counting correctly is not

Counting fails in two directions, and both show up directly in the report:

- **Missed cuts:** If the signal is too weak to cross the threshold, or the software misses an edge, production looks lower than it is.
- **Extra cuts:** Bounce on the edge, or noise coupled into the cable, turns one cut into several.

The two errors come from different places: one from the electrical interface, the other from timing. So the fix has two layers as well: first a clean and safe signal in hardware, then the right interpretation of that signal in software.

## Why galvanic isolation?

In this project the first reason for the optocoupler was very practical: **machines signal at different voltages depending on the brand.** In the field there were machines giving 3.3 V, 5 V and 12 V. You cannot wire a 3.3 V MCU pin straight to a 12 V signal. The optocoupler removed the need for a separate level shifter per brand.

On top of that come the usual risks of a factory floor:

1. **Ground potential difference:** If the machine and the device are not grounded at the same point, a voltage appears between the two grounds and current flows through the signal line.
2. **Transients:** Motor and coil switching puts short but high voltage spikes on the line.
3. **Wiring mistakes:** A single miswired cable can bring a voltage to the pin that the MCU cannot survive.

An optocoupler carries the signal as light: an LED on the input side, a phototransistor on the output side, and no electrical connection between them. Whatever voltage the machine side uses, the MCU side only sees “light / no light”. A fault stays on one board instead of spreading across the line.

## The circuit: signal path

<figure>
<div style="border:1px solid var(--line);border-radius:14px;background:var(--panel);padding:24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px 0;font-family:var(--mono);font-size:13px;line-height:1.5">
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">Knife signal<br><span style="color:var(--dim)">3.3 / 5 / 12 V</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">10 kΩ<br><span style="color:var(--dim)">across V–GND</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">1 kΩ<br><span style="color:var(--dim)">LED series</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--accent);border-radius:10px;padding:12px 14px;background:var(--card)">PC817<br><span style="color:var(--dim)">optocoupler</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">Pull-up<br><span style="color:var(--dim)">3.3 V</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">ESP32-S3 GPIO<br><span style="color:var(--dim)">interrupt</span></span>
</div>
<figcaption>Figure 1 — Signal path: machine side on the left, MCU side on the right, with the PC817 separating them.</figcaption>
</figure>

There are two resistors on the machine side:

- **The 1 kΩ series resistor** limits the current through the PC817’s LED. The current follows from I<sub>F</sub> = (V<sub>in</sub> − V<sub>F</sub>) / R.
- **The 10 kΩ resistor** sits between the signal line and machine ground. It gives the line a defined load: when the signal goes away, any leakage or induced voltage left on the line drains through it instead of holding the LED half on. Because it is in parallel with the LED branch, it does not change the LED current.

Why a single 1 kΩ resistor is enough at three different voltages is easy to see on paper. With the typical V<sub>F</sub> ≈ 1.2 V from the PC817 datasheet (these are calculations, not measurements):

| Signal voltage | LED current (approx.) |
|---|---|
| 3.3 V | ≈ 2.1 mA |
| 5 V | ≈ 3.8 mA |
| 12 V | ≈ 10.8 mA |

Even the highest value is far below the PC817’s 50 mA absolute maximum. At the lowest value the real question is whether the output transistor can pass enough current to pull the line low. The current transfer ratio (CTR) decides that. Because the output side only works against a pull-up resistor, the current it needs is in the tens of microamps; a 2 mA LED current covers that comfortably even when CTR is on the low side. In the field, the same circuit worked unchanged at all three voltages.

## Software: interrupt and time-based debounce

The optocoupler output is active-low: when the signal arrives the LED lights, the transistor turns on and pulls the line to zero. That is why the interrupt is taken on the **falling edge**.

The classic way to reject bounce is to wait a few milliseconds after the interrupt, or to disable the interrupt for a while. Both make the ISR longer or need an extra timer. Here the approach is simpler: take a timestamp on every edge and ignore the edge if **not enough time has passed since the last accepted one**. The ISR finishes in a few microseconds and never waits.

```c
#define PULSE_GPIO   GPIO_NUM_4
#define DEBOUNCE_US  2000   // longer than bounce, far shorter than the gap between cuts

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
        .intr_type    = GPIO_INTR_NEGEDGE,   // active-low output
    };
    gpio_config(&io);
    gpio_install_isr_service(0);
    gpio_isr_handler_add(PULSE_GPIO, pulse_isr, NULL);
}
```

A few choices in the code:

- `esp_timer_get_time()` returns a 64-bit microsecond counter that has been running since boot; overflow is not a practical concern.
- `pulse_count` and `last_edge_us` are `volatile` because both the ISR and tasks see them. A task that reads and resets the counter in one step should do it inside a short critical section; otherwise a cut that lands between the two operations is lost.
- The ISR only counts. Drawing to the screen or sending data over the network happens in tasks that read the counter periodically.

### Choosing the debounce window

`DEBOUNCE_US` has to sit between two limits:

- **Lower limit:** How long the edge bounces. Anything shorter and the bounces are counted as separate cuts.
- **Upper limit:** The shortest gap between two real cuts. Anything longer and real cuts are missed.

Counting the knife signal has one helpful property here: the knife does not fire on every stitch, only **when a seam is finished**. So there was no need to know the machine’s stitch speed; there is always a whole seam between two cuts, and that is far longer than the debounce window. With such a relaxed upper limit, the window can be generous against bounce.

Figure 2 shows the idea schematically: on top, the raw signal at the optocoupler output with bounce after each falling edge; below, the cuts counted after debounce.

<figure>
<div class="scope">
<svg viewBox="0 0 720 200" role="img" aria-label="Bounce on the raw optocoupler output and clean pulses after debounce" style="width:100%;height:auto">
<g><text x="8" y="20">OPTO_OUT (raw)</text><text x="8" y="122">COUNTED</text></g>
<path class="draw ch1" pathLength="1000" d="M8 40 H120 V86 H124 V44 H128 V86 H132 V50 H136 V86 H260 V40 H264 V82 H268 V40 H400 V86 H404 V46 H408 V86 H540 V40 H544 V80 H548 V40 H712" fill="none" stroke-width="2"/>
<path class="draw ch2" pathLength="1000" style="animation-delay:.4s" d="M8 140 H120 V186 H260 V140 H400 V186 H540 V140 H712" fill="none" stroke-width="2"/>
</svg>
</div>
<figcaption>Figure 2 — Illustrative logic analyzer view, not a measurement.</figcaption>
</figure>

## Measuring without an oscilloscope

I did not have an oscilloscope for this project; I measured the knife signal on the machine with a multimeter, roughly. A multimeter does half the job well: it shows the voltage level the signal arrives at. Those measurements are what revealed the 3.3 V, 5 V and 12 V differences, and with them the need for isolation.

It cannot see the other half. A multimeter display refreshes a few times per second and shows an average; it cannot catch a millisecond pulse, let alone the bounce behind it. That is why the debounce window rests on the reasoning above rather than on a measured bounce time: the gap between cuts is so long that a wide window costs nothing. If you want to see the actual shape of the bounce, even a cheap USB logic analyzer shows what a multimeter cannot.

## Other approaches

Software debounce is not the only option. Two other common ways to tackle the same problem:

| Method | Upside | Watch out for |
|---|---|---|
| **Hardware counter (PCNT)** | The ESP32-S3 pulse counter unit counts edges without interrupting the CPU; its built-in glitch filter rejects very short spikes. | The glitch filter is meant for microsecond-scale pulses; on its own it does not reject millisecond bounce. |
| **RC filter + Schmitt trigger** | Suppresses noise before it reaches the MCU, so the software stays simple. | The filter time constant must not round off edges enough to disturb the count. |

When edges are as sparse as the knife signal’s, an interrupt with time-based debounce is simple and light enough; the CPU load stays negligible.

## Conclusion

Reliable counting does not come from a single trick but from layers. Isolation with a PC817 contained ground problems and made it possible to read 3.3–12 V signals from different brands with a single circuit. The 1 kΩ series resistor drove the LED at a safe current across that whole range, and the 10 kΩ resistor kept the line defined. In software, time-based debounce rejected bounce without making the ISR longer. This circuit and code were used in the device’s 20-machine pilot installation.

## References

<ul class="refs">
<li><a href="https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/gpio.html">ESP-IDF — GPIO and GPIO interrupts (ESP32-S3)</a></li>
<li><a href="https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/system/esp_timer.html">ESP-IDF — esp_timer (high-resolution timer)</a></li>
<li><a href="https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/pcnt.html">ESP-IDF — Pulse Counter (PCNT)</a></li>
<li>Sharp PC817 series optocoupler datasheet</li>
</ul>
