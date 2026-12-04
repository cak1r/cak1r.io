# yusufcakirca.com

Kişisel site ve portföy — Astro ile statik, GitHub Pages'te yayında.

```bash
npm install
npm run dev      # http://localhost:4321 — taslak notlar da görünür
npm run build    # dist/ klasörüne üretim çıktısı
```

## Yayına alma (bir kerelik)

1. GitHub → **Settings → Pages → Build and deployment → Source: GitHub Actions** seç.
2. `main`'e her push'ta `.github/workflows/deploy.yml` siteyi derleyip yayınlar. Ayrıca her pazartesi GitHub repo listesi güncellensin diye kendiliğinden yeniden derlenir.
3. Alan adı `public/CNAME` içinde (`yusufcakirca.com`).

## Nerede ne var

| Dosya | İçerik |
| --- | --- |
| `src/config.ts` | E-posta, CV yolu, GitHub/LinkedIn, ev laboratuvarı adresi |
| `src/data/content.ts` | Projeler, deneyim, pinout, yol haritası, tezgah (BOM) — TR/EN |
| `src/i18n/ui.ts` | Arayüz metinleri — TR/EN |
| `src/content/notes/*.md` | Tezgah notları (blog). `draft: true` olanlar yalnızca `npm run dev`'de görünür |
| `src/content/projects/*.md` | Proje vaka çalışması sayfaları (`/projeler/<dosya-adı>/`) |
| `src/scripts/signal.ts` | Osiloskoptaki UART / I²C / CAN kodlayıcı (CRC-15 dahil) |
| `public/` | CV, görseller, videolar — olduğu gibi kopyalanır |

## Yayından önce doldurulacaklar

- [x] `src/config.ts` → `email`
- [x] `public/cv.pdf` → CV dosyası
- [x] `src/data/content.ts` → deneyim tarihleri ve üniversite (CV'den)
- [ ] Tezgahım'a ölçüm aletlerin (osiloskop, lojik analizör, lehim istasyonu…) — `uses` listesine satır ekle
- [x] Proje görselleri → `public/img/` (sayaç, röle, LoRa); diğer kartlar hâlâ yer tutucu
- [x] `tekstil-performans-takip.md` → `hero: '/media/sayac.mp4'` (tam video, sessiz, operatör adı bulanık, oynatıcı kontrollü)
- [ ] Vaka çalışmasına problem ve öğrendiklerin bölümleri
- [x] Her projenin TR/EN detay sayfası (`src/content/projects/*.md`, İngilizcesi `en/` altında). Bilinmeyenler `[KÖŞELİ PARANTEZ]` ve `todo:` listesinde; yalnızca `astro dev`te görünür, yayına çıkmaz
- [ ] Detay sayfalarındaki `todo:` maddelerini doldur (panel, gateway, nistagmus, metre fotoğrafları dahil)
- [ ] `src/content/notes/optokuplor-darbe-okuma.md` → köşeli parantezli paragraflar, sonra `draft: false`
- [ ] PCB görüntüleyici (`src/components/PcbViewer.astro`) şu an temsili çizimle kapalı (`pcb: false`); gerçek Gerber/SVG katmanları eklenince açılacak

## Ev laboratuvarı paneli

`src/config.ts` içindeki `labEndpoint`, evdeki ESP32'nin Cloudflare Tunnel arkasındaki JSON adresine ayarlanınca panel canlı veri gösterir. Beklenen biçim:

```json
{ "uptime_s": 273600, "temp_c": 23.4, "ts": 1733040000 }
```

Uç noktanın `Access-Control-Allow-Origin: https://yusufcakirca.com` başlığını göndermesi gerekir. Adres boşken panel "yakında" durumunda kalır ve sahte veri göstermez.

## Kısayollar

- <kbd>`</kbd> seri konsolu açar/kapatır, <kbd>Esc</kbd> kapatır. Komutlar: `help`, `whoami`, `projects`, `skills`, `cv`, `contact`, `github`, `lang`, `clear`, `exit`.
