---
title: 'CAN, Ethernet and RS485 in one gateway'
eyebrow: '// personal project · in progress'
lead: 'A project that combines FDCAN, Ethernet (lwIP) and RS485/Modbus RTU in a single FreeRTOS gateway. The protocol layer is being built in simulation on Linux before the board arrives.'
lang: en
meta:
  role: 'Architecture and firmware'
  hardware: 'NUCLEO-H743ZI2, SN65HVD230 CAN transceiver, 120 Ω termination'
  software: 'FreeRTOS, STM32 HAL, lwIP, Modbus RTU; SocketCAN · vcan · socat'
  scale: 'On the bench, in progress'
architecture:
  - { layer: 'PHASE 0', title: 'Linux simulation', sub: 'SocketCAN/vcan, FreeRTOS POSIX, socat' }
  - { layer: 'CAN', title: 'FDCAN', sub: 'SN65HVD230 + 120 Ω' }
  - { layer: 'SERIAL', title: 'RS485', sub: 'Modbus RTU' }
  - { layer: 'NETWORK', title: 'Ethernet', sub: 'lwIP' }
  - { layer: 'CORE', title: 'STM32H743', sub: 'FreeRTOS' }
todo:
  - 'Bench photo: NUCLEO + CAN bus'
  - 'Which messages are bridged, first measurements'
next: { title: 'Nystagmus Trainer', href: '/en/projects/nistagmus-egitim-modeli/' }
---

## Plan

- **Phase 0 · no hardware:** SocketCAN/vcan, the FreeRTOS POSIX simulator, BSD sockets and Modbus RTU over socat; nailing the protocol layer before the board arrives.
- **Phase 1 · multi-protocol gateway:** FDCAN + Ethernet (lwIP) + RS485 in one FreeRTOS application; a real CAN bus with SN65HVD230 transceivers and 120 Ω termination.
- **Phase 2 · flagship:** the next step on the roadmap, a mini flight control computer.

Why the NUCLEO-H743ZI2: FDCAN (CAN-FD) and Ethernet on one board.
