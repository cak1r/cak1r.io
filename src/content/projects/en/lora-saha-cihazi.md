---
title: 'From a fatigue sensor to a bridge node over LoRa'
eyebrow: '// project · FatigPro · TÜBİTAK 2247-C STAR · 2023'
lead: 'A system that reads fatigue-sensor data, collects it at a bridge node over LoRa and forwards it to the root node. I designed the data-acquisition board and took part in prototyping and testing.'
lang: en
meta:
  role: 'Data-acquisition board design, prototyping and tests'
  hardware: 'Heltec CubeCell HTCC-AM02 (PSoC + LoRa, 868 MHz), supercapacitor, coin cell'
  software: '[SOFTWARE: firmware language / framework]'
  scale: '[SCALE: number of nodes tested, range]'
hero: '/img/projeler/lora-hero.webp'
heroAlt: 'Render of the LoRa board inside its 3D-printed enclosure with the lid open'
architecture:
  - { layer: 'FIELD', title: 'Fatigue sensor', sub: 'Measurement' }
  - { layer: 'HARDWARE', title: 'LoRa TX Mini', sub: 'Acquisition board' }
  - { layer: 'RADIO', title: 'LoRa', sub: '868 MHz' }
  - { layer: 'NETWORK', title: 'Bridge node', sub: 'Collection' }
  - { layer: 'CENTRE', title: 'Root node', sub: 'Forwarding' }
gallery:
  - { src: '/img/projeler/lora-sema.webp', alt: 'Schematic with a Heltec HTCC-AM02 module, resistors, capacitors, 4- and 6-pin headers and a CR2450 battery holder', caption: 'Schematic: Heltec HTCC-AM02 module, headers and a CR2450 cell.' }
  - { src: '/img/projeler/lora-pcb-v1.webp', alt: 'PCB layout of the first board with dimension lines showing 29.585 mm and 44.475 mm', caption: 'PCB layout of the first board: 29.6 × 44.5 mm.' }
  - { src: '/img/projeler/lora-ilk-kart.webp', alt: 'First board in an open enclosure with a coin cell, supercapacitor and CubeCell 868 MHz module, with an antenna cable', caption: 'The first board in its enclosure: coin cell, supercapacitor and CubeCell module.' }
  - { src: '/img/projeler/lora-pcb-v2-render.webp', alt: '3D render of the LoRa TX Mini v2 board: CubeCell module, supercapacitor, pin headers', caption: 'LoRa TX Mini v2: 3D view of the board.' }
  - { src: '/img/projeler/lora-bos-pcb.webp', alt: 'Hand holding a bare blue LoRa TX Mini v2 printed circuit board before assembly', caption: 'The bare v2 board back from fabrication.' }
  - { src: '/img/projeler/lora-prototip.webp', alt: 'Assembled LoRa TX Mini v2 board: CubeCell module, supercapacitor and external antenna', caption: 'The assembled v2 board.' }
  - { src: '/img/projeler/lora-alici-testi.webp', alt: 'CubeCell dev board whose screen shows a received packet with RSSI -37', caption: 'Receiver-side test: received packet on screen, RSSI -37.' }
todo:
  - 'Which language / framework was the firmware written in?'
  - 'How many nodes and what range were tested? Was battery life measured?'
  - 'How does the sensor interface (SDATA line) work?'
next: { title: 'Desktop Info Panel', href: '/en/projects/masaustu-bilgi-paneli/' }
---

## What I did

- Designed the data-acquisition board that reads the fatigue sensor, as part of TÜBİTAK 2247-C STAR.
- The board is built around a Heltec CubeCell (PSoC + LoRa) module, powered by a coin cell and a supercapacitor.
- Data is collected at a bridge node over LoRa and forwarded from there to the root node.
- After the first board the design moved to the “LoRa TX Mini v2”; I took part in prototyping and testing.
