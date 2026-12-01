---
title: 'Dikiş makinesinin darbesinden canlı verim raporuna'
eyebrow: '// vaka çalışması · Dinamik Teknoloji'
lead: 'Endüstriyel dikiş makinelerine takılan, darbe sinyalini izole edip sayan ve operatör verimini anlık gösteren dokunmatik cihaz; arkasında Flask API ve SQL Server ile web raporlama.'
lang: tr
meta:
  role: '[ROLÜN — ör. firmware + backend]'
  hardware: 'Waveshare 7" dokunmatik LCD, optokuplör izolasyon devresi'
  software: 'Kesme tabanlı darbe sayımı, Python Flask, SQL Server'
  scale: '20 makinede pilot → 1000 makine hedefi'
# hero: '/media/sayac.webm'   # public/media/ altına koyduğunda bu satırı aç
heroPlaceholder: '[VİDEO: makineye monte edilmiş cihaz · 6 sn sessiz döngü]'
architecture:
  - { layer: 'SAHA', title: 'Dikiş makinesi', sub: 'Darbe çıkışı' }
  - { layer: 'DONANIM', title: 'Optokuplör', sub: 'Galvanik izolasyon' }
  - { layer: 'FIRMWARE', title: 'Kesme (ISR)', sub: 'Darbe sayımı' }
  - { layer: 'ARAYÜZ', title: '7" dokunmatik', sub: 'Giriş · operasyon · Verim %' }
  - { layer: 'BACKEND', title: 'Flask API', sub: 'Veri toplama' }
  - { layer: 'VERİ', title: 'SQL Server', sub: 'Kayıt ve sorgu' }
  - { layer: 'WEB', title: 'Canlı rapor', sub: 'İzleme ve raporlama' }
pcb: true
results:
  - { value: '20', label: 'makinede pilot kurulum' }
  - { value: '1000', label: 'makinelik ölçek hedefi için tasarlanan mimari' }
  - { value: '[METRİK]', label: '[ör. darbe kaçırma oranı, veri gecikmesi]' }
next: { title: 'Diğer projeler', href: '/#projeler' }
---

## Problem

[Bu cihazdan önce verim nasıl ölçülüyordu, ne eksikti? 2–3 cümle.]

## Yaklaşım

Makinenin darbe çıkışı optokuplörle MCU'dan galvanik olarak ayrıldı ve her darbe kesmeyle yakalandı. Operatör ekranda giriş yapıp operasyonunu seçiyor, verim yüzdesini canlı görüyor; veriler API üzerinden web tarafına akıyor.

## Öğrendiklerim

- [Saha gürültüsü ve izolasyonla ilgili ders]
- [20'den 1000 makineye ölçeklemede değişen şey]
- [Operatör geri bildirimiyle arayüzde yapılan değişiklik]
