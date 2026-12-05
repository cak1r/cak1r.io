---
code: AN-001
title: 'Reading industrial pulses through an optocoupler: interrupts, debounce and noise'
description: 'Counting a sewing machine’s pulse output is one line of code on paper. On the factory floor you deal with ground offsets, motor noise and contact bounce. From galvanic isolation to time-based debounce, the steps to a count you can trust.'
date: 2026-12-01
lang: en
translation: optokuplor-darbe-okuma
tags: [hardware, ISR, ESP-IDF, industrial]
draft: true # [SET TO false ONCE THE GAPS ARE FILLED]
---

Counting the pulse a sewing machine gives on every revolution looks simple on paper: one GPIO, one interrupt, one counter. On the bench it is. Take the same code to a factory, though, and the machine and the microcontroller sit on different voltages and grounds, motors dump noise onto the line, and mechanical contacts bounce several times per pulse. The counter either misses pulses or counts ones that never happened, and the efficiency report is only as good as that number.

This article covers how I made pulse reading reliable in the [textile performance tracking device](/en/projects/tekstil-performans-takip/): why the signal is isolated, how the circuit is built, how bounce is rejected in software, and what I ran into in the field.

<div class="tldr">
<span class="k">// in short</span>
<ul>
<li>The machine’s pulse output reaches the MCU through an <strong>optocoupler</strong>, not directly; there is no galvanic connection between the two sides.</li>
<li>The optocoupler output is active-low, so the interrupt fires on the <strong>falling edge</strong>.</li>
<li>Bounce is rejected with a <strong>time-based debounce</strong> that checks how long it has been since the last accepted edge. Nothing waits inside the ISR.</li>
<li>The debounce window is longer than the bounce time but shorter than the shortest gap between two real pulses.</li>
</ul>
</div>

## The problem: counting is easy, counting correctly is not

Pulse counting fails in two directions, and both show up directly in the report:

- **Missed pulses:** If the signal is too weak to cross the threshold, or the software misses an edge, production looks lower than it is.
- **Extra pulses:** Contact bounce, transients when a motor starts, or noise coupled into the cable turn one pulse into several.

The two errors come from different places: one from the electrical interface, the other from timing. So the fix has two layers as well: first a clean and safe signal in hardware, then the right interpretation of that signal in software.

## Why galvanic isolation?

Wiring the machine’s pulse output straight to an MCU pin means tying the two systems’ grounds together. On a factory floor that brings three risks:

1. **Ground potential difference:** If the machine and the device are not grounded at the same point, a voltage appears between the two grounds and current flows through the signal line.
2. **Transients:** Motor and relay switching puts short but high voltage spikes on the line.
3. **Wiring mistakes:** A single miswired cable can bring a voltage to the pin that the MCU cannot survive.

An optocoupler carries the signal as light: an LED on the input side, a phototransistor on the output side, and no electrical connection between them. Whatever happens on the machine side, the MCU side only sees “light / no light”. A fault stays on one board instead of spreading across the line.

## The circuit: signal path

<figure>
<div style="border:1px solid var(--line);border-radius:14px;background:var(--panel);padding:24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px 0;font-family:var(--mono);font-size:13px;line-height:1.5">
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">Machine pulse<br><span style="color:var(--dim)">[VOLTAGE]</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">R current<br><span style="color:var(--dim)">limiting</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--accent);border-radius:10px;padding:12px 14px;background:var(--card)">Optocoupler<br><span style="color:var(--dim)">[MODEL]</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">Pull-up<br><span style="color:var(--dim)">3.3 V</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">MCU GPIO<br><span style="color:var(--dim)">interrupt</span></span>
</div>
<figcaption>Figure 1 — Signal path: machine side on the left, MCU side on the right, with the optocoupler separating them. [Replace with the real schematic]</figcaption>
</figure>

Three values on the two halves of the circuit decide how well it works:

- **Input resistor:** Limits the LED current. Its value follows from the machine’s pulse voltage (V<sub>in</sub>), the LED forward voltage (V<sub>F</sub>) and the target LED current (I<sub>F</sub>): R = (V<sub>in</sub> − V<sub>F</sub>) / I<sub>F</sub>.
- **CTR margin:** The optocoupler’s current transfer ratio (CTR) sets how much current the output transistor can sink. CTR drops with temperature and as the LED ages, so the circuit is designed with margin: even the worst-case CTR from the datasheet must still pull the output low.
- **Pull-up resistor:** A small value gives faster edges but draws more current; a large value leaves the line more sensitive to noise.

[The real values in this device: pulse voltage, LED current, chosen resistor values, optocoupler model and CTR margin; why you picked this part — 1 paragraph.]

## Software: interrupt and time-based debounce

The optocoupler output is active-low: when a pulse arrives the LED lights, the transistor turns on and pulls the line to zero. That is why the interrupt is taken on the **falling edge**.

The classic way to reject bounce is to wait a few milliseconds after the interrupt, or to disable the interrupt for a while. Both make the ISR longer or need an extra timer. Here the approach is simpler: take a timestamp on every edge and ignore the edge if **not enough time has passed since the last accepted one**. The ISR finishes in a few microseconds and never waits.

```c
#define PULSE_GPIO   GPIO_NUM_4
#define DEBOUNCE_US  2000   // tune to the machine's speed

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
- `pulse_count` and `last_edge_us` are `volatile` because both the ISR and tasks see them. A task that reads and resets the counter in one step should do it inside a short critical section; otherwise a pulse that lands between the two operations is lost.
- The ISR only counts. Drawing to the screen or sending data over the network happens in tasks that read the counter periodically.

### Choosing the debounce window

`DEBOUNCE_US` has to sit between two limits:

- **Lower limit:** The contact’s bounce time. Anything shorter and the bounces are counted as separate pulses.
- **Upper limit:** The shortest gap between two real pulses. If the machine’s top speed is n revolutions per minute with one pulse per revolution, that gap is 60 / n seconds. Anything longer and real pulses are missed.

[This machine’s top stitch speed, the bounce time you measured, and why you picked 2000 µs — 1 paragraph.]

## Noise in the field

A signal that looks clean on the bench can turn into something else on the machine. Figure 2 shows the difference schematically: on top, the raw signal at the optocoupler output with bounce after each falling edge; below, the pulses counted after debounce.

<figure>
<div class="scope">
<svg viewBox="0 0 720 200" role="img" aria-label="Bounce on the raw optocoupler output and clean pulses after debounce" style="width:100%;height:auto">
<g><text x="8" y="20">OPTO_OUT (raw)</text><text x="8" y="122">COUNTED</text></g>
<path class="draw ch1" pathLength="1000" d="M8 40 H120 V86 H124 V44 H128 V86 H132 V50 H136 V86 H260 V40 H264 V82 H268 V40 H400 V86 H404 V46 H408 V86 H540 V40 H544 V80 H548 V40 H712" fill="none" stroke-width="2"/>
<path class="draw ch2" pathLength="1000" style="animation-delay:.4s" d="M8 140 H120 V186 H260 V140 H400 V186 H540 V140 H712" fill="none" stroke-width="2"/>
</svg>
</div>
<figcaption>Figure 2 — Illustrative logic analyzer view, not a measurement. [Replace with your own capture]</figcaption>
</figure>

[The noise you ran into in the field: false pulses on motor start, cable length, shielding; how you measured it (scope / logic analyzer) and how you fixed it — 2 paragraphs.]

## Other approaches

Software debounce is not the only option. Two other common ways to tackle the same problem:

| Method | Upside | Watch out for |
|---|---|---|
| **Hardware counter (PCNT)** | The ESP32-S3 pulse counter unit counts edges without interrupting the CPU; its built-in glitch filter rejects very short spikes. | The glitch filter is meant for microsecond-scale pulses; on its own it does not reject millisecond contact bounce. |
| **RC filter + Schmitt trigger** | Suppresses noise before it reaches the MCU, so the software stays simple. | The filter time constant must be short enough not to round off edges at the highest pulse rate. |

[Why you did not use one of these in this device, or whether you would in the next revision — 1–2 sentences.]

## Conclusion

Reliable pulse counting does not come from a single trick but from layers: isolation contains faults and ground problems, the circuit values make sure the signal crosses the threshold under all conditions, and time-based debounce rejects bounce without making the ISR longer.

[What the 20-machine pilot showed: the rate of missed or extra pulses, what you compared against to measure it, and what you would change in the next revision — 1 paragraph.]

## References

<ul class="refs">
<li><a href="https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/gpio.html">ESP-IDF — GPIO and GPIO interrupts (ESP32-S3)</a></li>
<li><a href="https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/system/esp_timer.html">ESP-IDF — esp_timer (high-resolution timer)</a></li>
<li><a href="https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/pcnt.html">ESP-IDF — Pulse Counter (PCNT)</a></li>
<li>[Link to your optocoupler’s datasheet]</li>
</ul>
