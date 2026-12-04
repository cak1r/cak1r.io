---
title: 'Masaüstünde dokunmatik bir kontrol paneli'
eyebrow: '// kişisel proje · açık kaynak'
lead: 'ESP32-S3 ve 7" dokunmatik ekranda LVGL arayüzü; TinyUSB ile sürücüsüz HID makro ve medya kontrolü, MQTT ile PC’den canlı durum.'
lang: tr
meta:
  role: 'Tasarım ve geliştirme (tek kişi)'
  hardware: 'Waveshare ESP32-S3-Touch-LCD-7, 800×480 RGB panel'
  software: 'ESP-IDF, LVGL, TinyUSB HID, MQTT, Python'
  scale: 'Açık kaynak'
repo: 'https://github.com/cak1r/desk-panel'
architecture:
  - { layer: 'PC', title: 'Python servisi', sub: 'Durum verisi' }
  - { layer: 'BAĞLANTI', title: 'MQTT', sub: 'Canlı durum' }
  - { layer: 'FIRMWARE', title: 'ESP32-S3', sub: 'ESP-IDF' }
  - { layer: 'ARAYÜZ', title: '7" LVGL ekran', sub: 'Dokunmatik' }
  - { layer: 'USB', title: 'TinyUSB HID', sub: 'Makro ve medya tuşları' }
todo:
  - 'Ekran görüntüsü / GIF: ekran geçişleri'
  - 'Hangi ekranlar var, PC’den hangi veriler geliyor?'
next: { title: 'STM32H743 Çok Protokollü Gateway', href: '/projeler/stm32-gateway/' }
---

## Ne yaptım

- Waveshare ESP32-S3 7" dokunmatik ekran kartında LVGL ile bir masaüstü paneli arayüzü geliştirdim.
- TinyUSB ile kart, bilgisayara sürücü gerektirmeyen bir HID cihazı olarak bağlanıyor; makro ve medya kontrolü bu yoldan gidiyor.
- PC tarafındaki Python servisi, canlı durumu MQTT üzerinden panele gönderiyor.
- Kodun tamamı GitHub’da açık.
