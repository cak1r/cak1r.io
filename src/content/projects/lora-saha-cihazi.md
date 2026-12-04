---
title: 'Yorulma sensöründen LoRa ile köprü düğüme'
eyebrow: '// proje · FatigPro · TÜBİTAK 2247-C STAR · 2023'
lead: 'Yorulma sensörü verisini okuyup LoRa ile köprü düğümde toplayan, oradan kök düğüme ileten sistem. Sensör verisini toplayan kartı tasarladım; prototip ve testlerde yer aldım.'
lang: tr
meta:
  role: 'Veri toplama kartının tasarımı, prototip ve testler'
  hardware: 'Heltec CubeCell HTCC-AM02 (PSoC + LoRa, 868 MHz), süperkapasitör, düğme pil'
  software: '[YAZILIM: firmware dili / çatısı]'
  scale: '[ÖLÇEK: kaç düğümle test edildi, menzil]'
hero: '/img/projeler/lora-hero.webp'
heroAlt: 'LoRa kartının 3B baskı muhafaza içindeki render görüntüsü, kapağı açık'
architecture:
  - { layer: 'SAHA', title: 'Yorulma sensörü', sub: 'Ölçüm' }
  - { layer: 'DONANIM', title: 'LoRa TX Mini', sub: 'Veri toplama kartı' }
  - { layer: 'RADYO', title: 'LoRa', sub: '868 MHz' }
  - { layer: 'AĞ', title: 'Köprü düğüm', sub: 'Toplama' }
  - { layer: 'MERKEZ', title: 'Kök düğüm', sub: 'İletim' }
gallery:
  - { src: '/img/projeler/lora-sema.webp', alt: 'Heltec HTCC-AM02 modülü, dirençler, kapasitörler, 4 ve 6 pinli konnektörler ve CR2450 pil yuvası içeren devre şeması', caption: 'Şema: Heltec HTCC-AM02 modülü, konnektörler ve CR2450 pil.' }
  - { src: '/img/projeler/lora-pcb-v1.webp', alt: 'İlk kartın PCB yerleşimi; ölçü çizgileri 29,585 mm ve 44,475 mm gösteriyor', caption: 'İlk kartın PCB yerleşimi: 29,6 × 44,5 mm.' }
  - { src: '/img/projeler/lora-ilk-kart.webp', alt: 'Açık muhafaza içinde düğme pil, süperkapasitör ve CubeCell 868 MHz modülü bulunan ilk kart, anten kablosuyla', caption: 'İlk kart muhafazasında: düğme pil, süperkapasitör ve CubeCell modülü.' }
  - { src: '/img/projeler/lora-pcb-v2-render.webp', alt: 'LoRa TX Mini v2 kartının 3B render görüntüsü: CubeCell modülü, süperkapasitör, pin başlıkları', caption: 'LoRa TX Mini v2: kartın 3B görünümü.' }
  - { src: '/img/projeler/lora-bos-pcb.webp', alt: 'Elde tutulan, bileşenleri henüz dizilmemiş mavi LoRa TX Mini v2 baskı devre kartı', caption: 'Üretimden gelen boş v2 kartı.' }
  - { src: '/img/projeler/lora-prototip.webp', alt: 'Bileşenleri dizilmiş LoRa TX Mini v2 kartı: CubeCell modülü, süperkapasitör ve harici anten', caption: 'Montajı tamamlanan v2 kartı.' }
  - { src: '/img/projeler/lora-alici-testi.webp', alt: 'Ekranında alınan paketin RSSI -37 değeriyle gösterildiği CubeCell geliştirme kartı', caption: 'Alıcı tarafında test: ekranda alınan paket ve RSSI -37.' }
todo:
  - 'Firmware hangi dilde / çatıda yazıldı?'
  - 'Kaç düğümle, hangi menzilde test edildi? Pil ömrü ölçüldü mü?'
  - 'Sensör arayüzü (SDATA hattı) nasıl çalışıyor?'
next: { title: 'Masaüstü Bilgi Paneli', href: '/projeler/masaustu-bilgi-paneli/' }
---

## Ne yaptım

- TÜBİTAK 2247-C STAR kapsamında yorulma sensörü verisini okuyan veri toplama kartını tasarladım.
- Kart, Heltec CubeCell (PSoC + LoRa) modülü üzerine kurulu; enerji tarafında düğme pil ve süperkapasitör var.
- Veri LoRa ile köprü düğümde toplanıyor, oradan kök düğüme iletiliyor.
- İlk kartın ardından “LoRa TX Mini v2” kartına geçildi; prototip ve testlerde yer aldım.
