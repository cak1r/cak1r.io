---
code: AN-001
title: 'Optokuplörle endüstriyel darbe okuma: kesme, debounce ve gürültü'
description: 'Dikiş makinesinin iplik kesme bıçağı her çalıştığında bir sinyal verir. Bunu saymak kâğıt üzerinde tek satır kod; sahada ise markaya göre değişen gerilimler, toprak farkı ve sekmeyle uğraşmak gerekiyor. PC817 ile izolasyondan zaman tabanlı debounce’a, güvenilir sayımın adımları.'
date: 2026-12-01
updated: 2026-12-05
lang: tr
translation: optocoupler-pulse-reading
tags: [donanım, ISR, ESP-IDF, endüstriyel]
---

Endüstriyel bir dikiş makinesinde bir dikiş dizisi bittiğinde otomatik iplik kesme bıçağı çalışır ve makine bunu bir sinyalle belli eder. Bu sinyali saymak, makinede kaç parça işlendiğini doğrudan verir. Kâğıt üzerinde basit bir iş: bir GPIO, bir kesme, bir sayaç. Ama sahada her marka bu sinyali farklı bir gerilimle verir, makine ile mikrodenetleyici farklı topraklarda çalışır ve kenarlar temiz gelmez. Sayaç ya kesim kaçırır ya da olmayan kesimleri sayar; verim raporu da ancak bu sayı kadar doğrudur.

Bu yazı, [tekstil performans takip cihazında](/projeler/tekstil-performans-takip/) bıçak sinyalini nasıl güvenilir saydığımı anlatıyor: sinyali neden izole ettiğimi, tek bir devrenin farklı markalarda nasıl çalıştığını, yazılım tarafında sekmeleri nasıl elediğimi ve osiloskop olmadan bu işin nerede zorlaştığını.

<div class="tldr">
<span class="k">// kısaca</span>
<ul>
<li>Makinenin bıçak sinyali MCU’ya doğrudan değil, <strong>PC817 optokuplör</strong> üzerinden bağlanıyor; iki taraf arasında galvanik bağ yok.</li>
<li>Giriş tarafında <strong>1 kΩ seri direnç</strong> ve hatta paralel <strong>10 kΩ</strong> var. Aynı devre 3,3 V, 5 V ve 12 V sinyal veren makinelerde değişiklik yapmadan çalıştı.</li>
<li>Optokuplör çıkışı aktif-düşük; <strong>düşen kenarda kesme</strong> alınıyor ve sekmeler <strong>zaman tabanlı debounce</strong> ile eleniyor. ISR içinde bekleme yok.</li>
</ul>
</div>

## Sorun: saymak kolay, doğru saymak zor

Sayımda hatalar iki yönde olur ve ikisi de rapora doğrudan yansır:

- **Kaçırılan kesim:** Sinyal eşiği aşacak kadar güçlü değilse ya da yazılım bir kenarı gözden kaçırırsa üretim olduğundan az görünür.
- **Fazladan sayılan kesim:** Kenardaki sekmeler ya da kabloya binen gürültü tek bir kesimi birkaç kesime çevirir.

Bu iki hatanın kaynağı farklıdır: biri elektriksel arayüz, diğeri zamanlama. Bu yüzden çözüm de iki katmanlı: önce donanımda temiz ve güvenli bir sinyal, sonra yazılımda o sinyali doğru yorumlamak.

## Neden galvanik izolasyon?

Bu projede optokuplörün ilk nedeni çok pratikti: **makineler markaya göre farklı gerilimlerde sinyal veriyor.** Sahada 3,3 V, 5 V ve 12 V veren makineler vardı. 3,3 V ile çalışan bir MCU pinini 12 V’luk bir sinyale doğrudan bağlamak mümkün değil. Optokuplör, her marka için ayrı bir seviye dönüştürücüye gerek bırakmadı.

Üstüne fabrika ortamının bilinen riskleri ekleniyor:

1. **Toprak potansiyel farkı:** Makine ile cihaz aynı noktadan topraklanmamışsa iki toprak arasında gerilim farkı oluşur ve sinyal hattı üzerinden akım akar.
2. **Geçici gerilimler:** Motor ve bobin anahtarlaması hatta kısa ama yüksek gerilim sıçramaları bindirir.
3. **Kablolama hatası:** Yanlış bağlanan tek bir kablo, MCU’nun kaldıramayacağı bir gerilimi pinine taşıyabilir.

Optokuplör sinyali ışıkla taşır: giriş tarafında bir LED, çıkış tarafında bir fototransistör vardır ve aralarında elektriksel bağ yoktur. Makine tarafında hangi gerilim olursa olsun, MCU tarafı yalnızca “ışık var / yok” bilgisini görür. Bir arıza tek bir kartla sınırlı kalır, bütün hatta yayılmaz.

## Devre: sinyal yolu

<figure>
<div style="border:1px solid var(--line);border-radius:14px;background:var(--panel);padding:24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px 0;font-family:var(--mono);font-size:13px;line-height:1.5">
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">Bıçak sinyali<br><span style="color:var(--dim)">3,3 / 5 / 12 V</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">10 kΩ<br><span style="color:var(--dim)">V–GND paralel</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">1 kΩ<br><span style="color:var(--dim)">LED seri</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--accent);border-radius:10px;padding:12px 14px;background:var(--card)">PC817<br><span style="color:var(--dim)">optokuplör</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">Pull-up<br><span style="color:var(--dim)">3,3 V</span></span>
<span class="flow" style="width:32px;height:2px;display:block"></span>
<span style="border:1px solid var(--line-2);border-radius:10px;padding:12px 14px;background:var(--card)">ESP32-S3 GPIO<br><span style="color:var(--dim)">kesme</span></span>
</div>
<figcaption>Şekil 1 — Sinyal yolu: makine tarafı solda, MCU tarafı sağda; PC817 iki tarafı ayırıyor.</figcaption>
</figure>

Makine tarafında iki direnç var:

- **1 kΩ seri direnç**, PC817’nin LED’inden geçen akımı sınırlar. Akım I<sub>F</sub> = (V<sub>in</sub> − V<sub>F</sub>) / R ile bulunur.
- **10 kΩ paralel direnç**, sinyal hattı ile makine toprağı arasında. Hatta tanımlı bir yük oluşturur: sinyal kesildiğinde hatta kalan kaçak ya da indüklenen gerilim LED’i yarı iletimde tutmak yerine bu direnç üzerinden boşalır. LED kolu ile paralel olduğu için LED akımını değiştirmez.

Tek bir 1 kΩ direncin üç farklı gerilimde neden yettiğini kâğıt üzerinde görmek kolay. PC817 veri sayfasındaki tipik V<sub>F</sub> ≈ 1,2 V ile (bunlar ölçüm değil, hesap):

| Sinyal gerilimi | LED akımı (yaklaşık) |
|---|---|
| 3,3 V | ≈ 2,1 mA |
| 5 V | ≈ 3,8 mA |
| 12 V | ≈ 10,8 mA |

En yüksek değer bile PC817’nin 50 mA’lik mutlak sınırının çok altında. En düşük değerde ise asıl soru, çıkış transistörünün hattı sıfıra çekebilecek kadar akım geçirip geçiremeyeceği. Buna akım aktarım oranı (CTR) karar verir. Çıkış tarafı yalnızca bir pull-up direncine karşı çalıştığı için gereken akım onlarca mikroamper mertebesinde; 2 mA’lik LED akımı, CTR’nin düşük kaldığı durumda bile buna rahatça yetiyor. Sahada da aynı devre üç gerilimde değişiklik yapmadan çalıştı.

## Yazılım: kesme ve zaman tabanlı debounce

Optokuplör çıkışı aktif-düşük: sinyal geldiğinde LED yanar, transistör iletime geçer ve hat sıfıra çekilir. Bu yüzden kesmeyi **düşen kenarda** alıyoruz.

Sekmeleri elemenin klasik yolu, kesme geldikten sonra birkaç milisaniye beklemek ya da kesmeyi bir süre kapatmaktır. İkisi de ISR’yi uzatır veya ek bir zamanlayıcı ister. Burada daha basit bir yol kullanıyoruz: her kenarda zaman damgası alıp, **son kabul edilen kenardan bu yana yeterli süre geçmediyse** kenarı yok sayıyoruz. ISR birkaç mikrosaniyede biter, hiçbir şey beklemez.

```c
#define PULSE_GPIO   GPIO_NUM_4
#define DEBOUNCE_US  2000   // sekmeden uzun, iki kesim arasından çok kısa

static volatile uint32_t pulse_count;
static volatile int64_t  last_edge_us;

static void IRAM_ATTR pulse_isr(void *arg)
{
    int64_t now = esp_timer_get_time();
    if (now - last_edge_us >= DEBOUNCE_US) {
        pulse_count++;
        last_edge_us = now;
    }
}

void pulse_init(void)
{
    gpio_config_t io = {
        .pin_bit_mask = 1ULL << PULSE_GPIO,
        .mode         = GPIO_MODE_INPUT,
        .pull_up_en   = GPIO_PULLUP_ENABLE,
        .intr_type    = GPIO_INTR_NEGEDGE,   // aktif-düşük çıkış
    };
    gpio_config(&io);
    gpio_install_isr_service(0);
    gpio_isr_handler_add(PULSE_GPIO, pulse_isr, NULL);
}
```

Koddaki birkaç tercih:

- `esp_timer_get_time()` mikrosaniye çözünürlüklü, açılıştan beri artan 64 bit bir sayaç döndürür; taşma pratikte söz konusu değil.
- `pulse_count` ve `last_edge_us` hem ISR’de hem görevlerde görüldüğü için `volatile`. Sayacı okuyan görev, okuyup sıfırlamayı tek adımda yapacaksa bunu kısa bir kritik bölge içinde yapmalı; aksi halde iki işlem arasına giren bir kesim kaybolur.
- ISR yalnızca sayar. Ekrana yazma, ağa gönderme gibi işler görev tarafında, sayacın periyodik okunmasıyla yapılır.

### Debounce süresini seçmek

`DEBOUNCE_US` iki sınır arasında kalmalı:

- **Alt sınır:** Kenardaki sekmenin süresi. Bundan kısa seçilirse sekmeler ayrı kesim olarak sayılır.
- **Üst sınır:** İki gerçek kesim arasındaki en kısa süre. Bundan uzun seçilirse gerçek kesimler kaçırılır.

Bıçak sinyali saymanın burada işe yarayan bir tarafı var: bıçak her dikişte değil, **bir dikiş dizisi bittiğinde** çalışır. Bu yüzden makinenin dikiş hızını bilmek gerekmedi; iki kesim arasında her zaman bir dikiş dizisi var ve bu süre debounce penceresinden çok uzun. Üst sınır rahat olduğu için pencereyi sekmelere karşı cömert tutmak mümkün.

Şekil 2 bu fikri temsili olarak gösteriyor: üstte optokuplör çıkışındaki ham sinyal ve her düşen kenarın ardından gelen sekmeler, altta debounce sonrası sayılan kesimler.

<figure>
<div class="scope">
<svg viewBox="0 0 720 200" role="img" aria-label="Ham optokuplör çıkışında sekmeler ve debounce sonrası temiz darbeler" style="width:100%;height:auto">
<g><text x="8" y="20">OPTO_OUT (ham)</text><text x="8" y="122">SAYILAN</text></g>
<path class="draw ch1" pathLength="1000" d="M8 40 H120 V86 H124 V44 H128 V86 H132 V50 H136 V86 H260 V40 H264 V82 H268 V40 H400 V86 H404 V46 H408 V86 H540 V40 H544 V80 H548 V40 H712" fill="none" stroke-width="2"/>
<path class="draw ch2" pathLength="1000" style="animation-delay:.4s" d="M8 140 H120 V186 H260 V140 H400 V186 H540 V140 H712" fill="none" stroke-width="2"/>
</svg>
</div>
<figcaption>Şekil 2 — Temsili mantık analizörü görüntüsü, ölçüm değil.</figcaption>
</figure>

## Osiloskop olmadan ölçmek

Bu projede osiloskobum yoktu; makinedeki bıçak sinyalini multimetreyle, yaklaşık olarak ölçtüm. Multimetre bir işin yarısını iyi yapar: sinyalin hangi gerilim seviyesinde geldiğini gösterir. 3,3 V, 5 V ve 12 V farkını ve dolayısıyla izolasyon ihtiyacını bu ölçümler ortaya koydu.

Diğer yarısını ise göremez. Multimetre ekranı saniyede birkaç kez tazelenir ve bir ortalama gösterir; milisaniyelik bir darbeyi ya da onun ardındaki sekmeleri yakalayamaz. Bu yüzden debounce penceresi ölçülmüş bir sekme süresine değil, yukarıdaki mantığa dayanıyor: kesimler arası süre çok uzun olduğu için pencereyi geniş tutmanın bir bedeli yok. Sekmenin gerçek şeklini görmek isteyen için ucuz bir USB lojik analizör bile multimetrenin göremediğini gösterir.

## Başka yollar

Yazılımda debounce tek seçenek değil. Aynı soruna yaklaşmanın iki yaygın yolu daha var:

| Yöntem | Artısı | Dikkat edilecek |
|---|---|---|
| **Donanım sayacı (PCNT)** | ESP32-S3’ün darbe sayıcı birimi kenarları CPU’ya kesme göndermeden sayar; dahili glitch filtresi çok kısa sıçramaları eler. | Glitch filtresi mikrosaniye mertebesindeki darbeler içindir; milisaniyelik sekmeyi tek başına elemez. |
| **RC filtre + Schmitt tetikleyici** | Gürültüyü daha MCU’ya ulaşmadan bastırır; yazılım sade kalır. | Filtre zaman sabiti, kenarları sayımı bozacak kadar yuvarlamamalı. |

Bıçak sinyalinde olduğu gibi kenarlar seyrek geldiğinde kesme ve zaman tabanlı debounce yeterince basit ve hafif; CPU yükü ihmal edilebilir düzeyde kalıyor.

## Sonuç

Güvenilir sayım tek bir hileyle değil, katmanlarla gelir. PC817 ile izolasyon hem toprak sorunlarını sınırladı hem de markaya göre değişen 3,3–12 V sinyalleri tek bir devreyle okumayı sağladı. 1 kΩ seri direnç bu aralığın tamamında LED’i güvenli bir akımda sürdü, 10 kΩ paralel direnç hattı tanımlı tuttu. Yazılımda zaman tabanlı debounce, sekmeleri ISR’yi uzatmadan eledi. Bu devre ve yazılım, cihazın 20 makinelik pilot kurulumunda kullanıldı.

## Kaynaklar

<ul class="refs">
<li><a href="https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/gpio.html">ESP-IDF — GPIO ve GPIO kesmeleri (ESP32-S3)</a></li>
<li><a href="https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/system/esp_timer.html">ESP-IDF — esp_timer (yüksek çözünürlüklü zamanlayıcı)</a></li>
<li><a href="https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/pcnt.html">ESP-IDF — Pulse Counter (PCNT)</a></li>
<li>Sharp PC817 serisi optokuplör veri sayfası</li>
</ul>
