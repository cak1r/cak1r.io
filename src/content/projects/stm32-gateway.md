---
title: 'CAN, Ethernet ve RS485 tek bir ağ geçidinde'
eyebrow: '// kişisel proje · devam ediyor'
lead: 'FDCAN, Ethernet (lwIP) ve RS485/Modbus RTU’yu tek bir FreeRTOS ağ geçidinde birleştiren proje. Kart gelmeden protokol katmanı Linux’ta simülasyonla kuruluyor.'
lang: tr
meta:
  role: 'Mimari ve firmware'
  hardware: 'NUCLEO-H743ZI2, SN65HVD230 CAN transceiver, 120 Ω sonlandırma'
  software: 'FreeRTOS, STM32 HAL, lwIP, Modbus RTU; SocketCAN · vcan · socat'
  scale: 'Tezgahta, devam ediyor'
architecture:
  - { layer: 'FAZ 0', title: 'Linux simülasyonu', sub: 'SocketCAN/vcan, FreeRTOS POSIX, socat' }
  - { layer: 'CAN', title: 'FDCAN', sub: 'SN65HVD230 + 120 Ω' }
  - { layer: 'SERİ', title: 'RS485', sub: 'Modbus RTU' }
  - { layer: 'AĞ', title: 'Ethernet', sub: 'lwIP' }
  - { layer: 'ÇEKİRDEK', title: 'STM32H743', sub: 'FreeRTOS' }
todo:
  - 'Tezgah fotoğrafı: NUCLEO + CAN hattı'
  - 'Hangi mesajlar köprüleniyor, ilk ölçümler'
next: { title: 'Nistagmus Eğitim Modeli', href: '/projeler/nistagmus-egitim-modeli/' }
---

## Plan

- **Faz 0 · donanımsız:** SocketCAN/vcan, FreeRTOS POSIX simülatörü, BSD soketleri ve socat ile Modbus RTU; kart gelmeden protokol katmanını oturtmak.
- **Faz 1 · çok protokollü gateway:** FDCAN + Ethernet (lwIP) + RS485 tek FreeRTOS uygulamasında; SN65HVD230 transceiver ve 120 Ω sonlandırmalı gerçek bir CAN hattı.
- **Faz 2 · amiral proje:** Yol haritasındaki sonraki adım, mini uçuş kontrol bilgisayarı.

Neden NUCLEO-H743ZI2: FDCAN (CAN-FD) ve Ethernet aynı kartta.
