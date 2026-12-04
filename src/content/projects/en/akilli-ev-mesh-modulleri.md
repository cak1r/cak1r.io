---
title: 'A smart home mesh with a single way out'
eyebrow: '// project · Merkotech · 2024–2025'
lead: 'Relay, thermometer and magnetic-contact modules on a Wi-Fi mesh network: schematic, PCB, enclosure and firmware. Only the bridge module reaches the internet; the system is integrated with Home Assistant.'
lang: en
meta:
  role: 'Schematic, PCB, enclosure and firmware'
  hardware: 'ESP32-based modules, PCBs designed in Altium Designer, 3D-printed enclosure'
  software: 'ESP32 firmware, Wi-Fi mesh, MQTT, Home Assistant'
  scale: '[SCALE: number of modules built / installed]'
hero: '/img/projeler/role-hero.webp'
heroAlt: 'Rows of assembled relay boards on a workbench, with one module fitted in its enclosure beside them'
architecture:
  - { layer: 'FIELD', title: 'Relay · thermometer · contact', sub: 'Edge modules' }
  - { layer: 'NETWORK', title: 'Wi-Fi mesh', sub: 'Between modules' }
  - { layer: 'BRIDGE', title: 'Bridge module', sub: 'The only node online' }
  - { layer: 'LINK', title: 'MQTT', sub: 'Messaging layer' }
  - { layer: 'HOME', title: 'Home Assistant', sub: 'Automation and UI' }
gallery:
  - { src: '/img/projeler/role-prototip-panosu.webp', alt: 'First prototype built on an acrylic plate with an ESP32 dev board, wiring and components', caption: 'First prototype: the circuit built around an ESP32 dev board on an acrylic plate.' }
  - { src: '/img/projeler/role-muhafaza.webp', alt: 'Module board fitted in a blue 3D-printed enclosure with a green terminal-block connector', caption: 'The board in its 3D-printed enclosure; wiring goes through the terminal block.' }
  - { src: '/img/projeler/role-uretim.webp', alt: 'Many assembled relay boards laid out in rows on a workbench', caption: 'Assembled relay boards.' }
todo:
  - 'How many modules were built / how many homes use them?'
  - 'Which mesh stack (ESP-WIFI-MESH, ESP-NOW, …)?'
  - 'A challenge and how it was solved (e.g. what happens when the bridge drops?)'
next: { title: 'LoRa Field Device', href: '/en/projects/lora-saha-cihazi/' }
---

## What I did

- Built the schematics, PCBs, enclosures and firmware of relay, thermometer and magnetic-contact modules running on a Wi-Fi mesh network for smart homes.
- In the mesh architecture only the bridge module reaches the internet; the other modules talk inside the network.
- Integrated the system with Home Assistant over MQTT.
