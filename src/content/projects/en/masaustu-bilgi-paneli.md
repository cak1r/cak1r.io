---
title: 'A touchscreen control panel for the desk'
eyebrow: '// personal project · open source'
lead: 'An LVGL UI on an ESP32-S3 with a 7" touchscreen; driverless HID macros and media control via TinyUSB, live PC status over MQTT.'
lang: en
meta:
  role: 'Design and development (solo)'
  hardware: 'Waveshare ESP32-S3-Touch-LCD-7, 800×480 RGB panel'
  software: 'ESP-IDF, LVGL, TinyUSB HID, MQTT, Python'
  scale: 'Open source'
repo: 'https://github.com/cak1r/desk-panel'
architecture:
  - { layer: 'PC', title: 'Python service', sub: 'Status data' }
  - { layer: 'LINK', title: 'MQTT', sub: 'Live status' }
  - { layer: 'FIRMWARE', title: 'ESP32-S3', sub: 'ESP-IDF' }
  - { layer: 'UI', title: '7" LVGL screen', sub: 'Touch' }
  - { layer: 'USB', title: 'TinyUSB HID', sub: 'Macro and media keys' }
todo:
  - 'Screenshot / GIF of screen transitions'
  - 'Which screens exist, which data comes from the PC?'
next: { title: 'STM32H743 Multi-Protocol Gateway', href: '/en/projects/stm32-gateway/' }
---

## What I did

- Built a desk panel UI with LVGL on the Waveshare ESP32-S3 7" touchscreen board.
- With TinyUSB the board enumerates as a driverless HID device; macros and media control go through it.
- A Python service on the PC pushes live status to the panel over MQTT.
- The full source is on GitHub.
