---
title: 'Enkoderle ölçen dijital bir mezura'
eyebrow: '// kişisel proje'
lead: 'Enkoder seçimi ve çok turlu ölçüm mimarisiyle dijital mezura prototipi.'
lang: tr
meta:
  role: 'Tasarım ve prototip'
  hardware: '[DONANIM: MCU, enkoder modeli, ekran]'
  software: '[YAZILIM]'
  scale: 'Prototip'
architecture:
  - { layer: 'MEKANİK', title: 'Şerit', sub: 'Dönen makara' }
  - { layer: 'SENSÖR', title: 'Enkoder', sub: 'Açı ölçümü' }
  - { layer: 'FIRMWARE', title: 'Çok turlu sayım', sub: 'Tur + açı → uzunluk' }
  - { layer: 'GÜÇ', title: 'Düşük güç', sub: 'Tasarım önceliği' }
todo:
  - 'Prototip fotoğrafı'
  - 'Hangi enkoder seçildi ve neden? Ölçüm hassasiyeti?'
next: { title: 'Tekstil Performans Takip Sistemi', href: '/projeler/tekstil-performans-takip/' }
---

## Ne yaptım

- Şerit metrenin uzunluğunu enkoderle ölçen bir dijital mezura prototipi tasarladım.
- Enkoder seçimini ve makaranın birden fazla tur atmasını hesaba katan çok turlu ölçüm mimarisini kurguladım.
- Tasarımda düşük güç tüketimi öncelikliydi.
