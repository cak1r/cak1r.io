---
title: 'From a sewing machine’s pulse to a live efficiency report'
eyebrow: '// case study · Dinamik Teknoloji · 2025–2026'
lead: 'An ESP32-S3-based device that attaches to industrial sewing machines, counts their pulse signal in real time and shows operator efficiency live on a 7" screen, backed by an API and SQL reporting.'
lang: en
meta:
  role: 'Firmware, LVGL interface and API integration'
  hardware: 'ESP32-S3-based 7" touchscreen module, optocoupler isolation'
  software: 'C++, FreeRTOS, ESP-IDF, LVGL, MQTT/HTTP, SQL'
  scale: 'Pilot on 20 machines → 1000-machine target'
# hero: '/media/sayac.webm'   # uncomment once a video or image is in public/media/ (keep in sync with the Turkish page)
architecture:
  - { layer: 'FIELD', title: 'Sewing machine', sub: 'Pulse output' }
  - { layer: 'HARDWARE', title: 'Optocoupler', sub: 'Galvanic isolation' }
  - { layer: 'FIRMWARE', title: 'ESP32-S3', sub: 'Real-time counting' }
  - { layer: 'INTERFACE', title: '7" LVGL screen', sub: 'Login · operation · Efficiency %' }
  - { layer: 'LINK', title: 'API', sub: 'MQTT / HTTP' }
  - { layer: 'DATA', title: 'SQL', sub: 'Storage and analysis' }
  - { layer: 'WEB', title: 'Live report', sub: 'Monitoring and reporting' }
pcb: false
results:
  - { value: '20', label: 'machines in the pilot installation' }
  - { value: '1000', label: 'machines: the scale the architecture was designed for' }
next: { title: 'Other projects', href: '/en/#projeler' }
---

## What I did

- I counted the pulse signals coming from the machines in real time on an ESP32-S3-based display module; the signal reaches the MCU isolated through an optocoupler.
- Using parameters delivered over the API, I analyzed user efficiency, production count and error rate.
- I visualized the results with LVGL on a 7-inch LCD; operators log in, select their operation and can follow their efficiency live.
