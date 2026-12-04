---
title: 'Dikiş makinesinin darbesinden canlı verim raporuna'
eyebrow: '// vaka çalışması · Dinamik Teknoloji · 2025–2026'
lead: 'Endüstriyel dikiş makinelerine takılan, darbe sinyalini gerçek zamanlı sayan ve operatör verimini 7" ekranda anlık gösteren ESP32-S3 tabanlı cihaz; arkasında API ve SQL ile raporlama.'
lang: tr
meta:
  role: 'Firmware, LVGL arayüzü ve API entegrasyonu'
  hardware: 'ESP32-S3 tabanlı 7" dokunmatik ekran modülü, optokuplör izolasyonu'
  software: 'C++, FreeRTOS, ESP-IDF, LVGL, MQTT/HTTP, SQL'
  scale: '20 makinede pilot → 1000 makine hedefi'
hero: '/media/sayac.mp4'
heroPoster: '/media/sayac-poster.webp'
heroAlt: 'Sahadan video: dikiş makinesine takılı 7 inç ekranda verim göstergesi, operatör girişi, operasyon seçimi ve makinede dikiş. Ses yok; operatör adı bulanıklaştırıldı.'
architecture:
  - { layer: 'SAHA', title: 'Dikiş makinesi', sub: 'Darbe çıkışı' }
  - { layer: 'DONANIM', title: 'Optokuplör', sub: 'Galvanik izolasyon' }
  - { layer: 'FIRMWARE', title: 'ESP32-S3', sub: 'Gerçek zamanlı sayım' }
  - { layer: 'ARAYÜZ', title: '7" LVGL ekran', sub: 'Giriş · operasyon · Verim %' }
  - { layer: 'BAĞLANTI', title: 'API', sub: 'MQTT / HTTP' }
  - { layer: 'VERİ', title: 'SQL', sub: 'Kayıt ve analiz' }
  - { layer: 'WEB', title: 'Canlı rapor', sub: 'İzleme ve raporlama' }
pcb: false
results:
  - { value: '20', label: 'makinede pilot kurulum' }
  - { value: '1000', label: 'makinelik ölçek hedefi için tasarlanan mimari' }
next: { title: 'Wi-Fi Mesh Akıllı Ev Modülleri', href: '/projeler/akilli-ev-mesh-modulleri/' }
---

## Ne yaptım

- Makinelerden gelen darbe sinyallerini ESP32-S3 tabanlı ekran modülünde gerçek zamanlı saydım; sinyal MCU'ya optokuplör üzerinden izole edilerek bağlanıyor.
- API üzerinden gelen parametrelerle kullanıcı verimliliği, üretim adedi ve hata oranını analiz ettim.
- Sonuçları 7 inç LCD üzerinde LVGL ile görselleştirdim; operatör giriş yapıp operasyonunu seçiyor ve verimini anlık izleyebiliyor.
