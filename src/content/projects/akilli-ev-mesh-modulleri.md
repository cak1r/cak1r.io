---
title: 'Akıllı evde tek kapıdan internete çıkan mesh'
eyebrow: '// proje · Merkotech · 2024–2025'
lead: 'Wi-Fi mesh ağında çalışan röle, termometre ve manyetik kontak modülleri: şema, PCB, muhafaza ve firmware. Yalnızca köprü modül internete çıkıyor; sistem Home Assistant ile entegre.'
lang: tr
meta:
  role: 'Şema, PCB, muhafaza ve gömülü yazılım'
  hardware: 'ESP32 tabanlı modüller, Altium Designer ile tasarlanan PCB’ler, 3B baskı muhafaza'
  software: 'ESP32 firmware, Wi-Fi mesh, MQTT, Home Assistant'
  scale: '[ÖLÇEK: üretilen / sahaya kurulan modül sayısı]'
hero: '/img/projeler/role-hero.webp'
heroAlt: 'Tezgah üzerinde sıra sıra dizilmiş, montajı tamamlanmış röle kartları ve yanında muhafazaya yerleştirilmiş bir modül'
architecture:
  - { layer: 'SAHA', title: 'Röle · termometre · kontak', sub: 'Uç modüller' }
  - { layer: 'AĞ', title: 'Wi-Fi mesh', sub: 'Modüller arası' }
  - { layer: 'KÖPRÜ', title: 'Köprü modül', sub: 'İnternete çıkan tek düğüm' }
  - { layer: 'BAĞLANTI', title: 'MQTT', sub: 'Mesaj katmanı' }
  - { layer: 'EV', title: 'Home Assistant', sub: 'Otomasyon ve arayüz' }
gallery:
  - { src: '/img/projeler/role-prototip-panosu.webp', alt: 'Akrilik plaka üzerinde ESP32 geliştirme kartı, kablolar ve bileşenlerle kurulmuş ilk prototip', caption: 'İlk prototip: akrilik plaka üzerinde ESP32 geliştirme kartıyla kurulan devre.' }
  - { src: '/img/projeler/role-muhafaza.webp', alt: 'Mavi 3B baskı muhafazaya yerleştirilmiş modül kartı ve yeşil klemens konnektörü', caption: 'Kart, 3B baskı muhafazasında; bağlantılar klemens konnektörden.' }
  - { src: '/img/projeler/role-uretim.webp', alt: 'Tezgah üzerinde sıra sıra dizilmiş, montajı tamamlanmış çok sayıda röle kartı', caption: 'Montajı tamamlanmış röle kartları.' }
todo:
  - 'Kaç modül üretildi / kaç evde kullanıldı?'
  - 'Mesh tarafında hangi yığın kullanıldı (ESP-WIFI-MESH, ESP-NOW, …)?'
  - 'Karşılaşılan zorluk ve çözüm (ör. köprü düğüm kopunca ne oluyor?)'
next: { title: 'LoRa Tabanlı Saha Cihazı', href: '/projeler/lora-saha-cihazi/' }
---

## Ne yaptım

- Akıllı ev için Wi-Fi mesh ağında çalışan röle, termometre ve manyetik kontak modüllerinin şemasını, PCB’sini, muhafazasını ve gömülü yazılımını geliştirdim.
- Mesh mimarisinde yalnızca köprü modül internete çıkıyor; diğer modüller ağ içinden haberleşiyor.
- Sistemi MQTT üzerinden Home Assistant ile entegre ettim.
