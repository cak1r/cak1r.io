---
title: 'From a sewing machine pulse to a live efficiency report'
eyebrow: '// case study · Dinamik Teknoloji · 2025–2026'
lead: 'An ESP32-S3-based device mounted on industrial sewing machines that counts the pulse signal in real time and shows operator efficiency live on a 7" screen, backed by an API and SQL reporting.'
lang: en
meta:
  role: 'Firmware, LVGL UI and API integration'
  hardware: 'ESP32-S3-based 7" touchscreen module, optocoupler isolation'
  software: 'C++, FreeRTOS, ESP-IDF, LVGL, MQTT/HTTP, SQL'
  scale: 'Piloted on 20 machines → designed for 1000'
hero: '/media/sayac.mp4'
heroPoster: '/media/sayac-poster.webp'
heroAlt: 'Field video: the 7-inch screen on a sewing machine showing the efficiency view, operator login, operation selection and sewing. No sound; the operator name is blurred.'
architecture:
  - { layer: 'FIELD', title: 'Sewing machine', sub: 'Pulse output' }
  - { layer: 'HARDWARE', title: 'Optocoupler', sub: 'Galvanic isolation' }
  - { layer: 'FIRMWARE', title: 'ESP32-S3', sub: 'Real-time counting' }
  - { layer: 'UI', title: '7" LVGL screen', sub: 'Login · operation · Efficiency %' }
  - { layer: 'LINK', title: 'API', sub: 'MQTT / HTTP' }
  - { layer: 'DATA', title: 'SQL', sub: 'Storage and analysis' }
  - { layer: 'WEB', title: 'Live report', sub: 'Monitoring and reporting' }
pcb: false
results:
  - { value: '20', label: 'machines in the pilot' }
  - { value: '1000', label: 'machines the architecture was designed to scale to' }
next: { title: 'Wi-Fi Mesh Smart Home Modules', href: '/en/projects/akilli-ev-mesh-modulleri/' }
---

## What I did

- Counted the pulse signals coming from the machines in real time on an ESP32-S3-based display module; the signal reaches the MCU through optocoupler isolation.
- Analysed operator efficiency, output count and error rate using parameters delivered over the API.
- Visualised the results with LVGL on a 7-inch LCD; the operator logs in, picks the operation and sees their efficiency live.
