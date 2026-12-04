---
title: 'A digital tape measure built on an encoder'
eyebrow: '// personal project'
lead: 'A digital tape measure prototype built around encoder selection and a multi-turn measurement architecture.'
lang: en
meta:
  role: 'Design and prototype'
  hardware: '[HARDWARE: MCU, encoder model, display]'
  software: '[SOFTWARE]'
  scale: 'Prototype'
architecture:
  - { layer: 'MECHANICS', title: 'Tape', sub: 'Rotating reel' }
  - { layer: 'SENSOR', title: 'Encoder', sub: 'Angle measurement' }
  - { layer: 'FIRMWARE', title: 'Multi-turn counting', sub: 'Turns + angle → length' }
  - { layer: 'POWER', title: 'Low power', sub: 'Design priority' }
todo:
  - 'Prototype photo'
  - 'Which encoder was chosen and why? Measurement accuracy?'
next: { title: 'Textile Performance Tracking System', href: '/en/projects/tekstil-performans-takip/' }
---

## What I did

- Designed a digital tape measure prototype that measures the tape length with an encoder.
- Worked out the encoder selection and a multi-turn architecture that accounts for the reel turning more than once.
- Low power consumption was a priority in the design.
