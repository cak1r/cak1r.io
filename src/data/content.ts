// Sitedeki içerik verisi. Metinleri buradan düzenle; [KÖŞELİ PARANTEZ] olanlar doldurulacak.
type L = { tr: string; en: string };
export type Cat = 'hw' | 'fw' | 'sys';

export interface Project {
  id: string;
  title: L;
  org: L;
  cats: Cat[];
  metric: L;
  desc: L;
  tags: L[] | string[];
  media: L; // public/ altındaki görsel yolu ya da yer tutucu metni
  image?: string; // örn. '/img/sayac.webp' — verilirse yer tutucu yerine gösterilir (800 px genişlik, WebP)
  imageAlt?: L; // görselin TR/EN alternatif metni
  detail?: string; // src/content/projects altındaki proje sayfası id'si
  repo?: string;
  anchor?: string;
  wip?: boolean;
}

export const projects: Project[] = [
  {
    id: 'sayac', detail: 'tekstil-performans-takip', cats: ['fw', 'sys'],
    image: '/img/sayac.webp',
    imageAlt: { tr: 'Dikiş makinesine takılı 7 inç dokunmatik ekran: üretim adedi ve kırmızı zemin üzerinde %78 verim', en: '7-inch touchscreen mounted on a sewing machine showing the piece count and 78% efficiency on a red background' },
    title: { tr: 'Tekstil Performans Takip Sistemi', en: 'Textile Performance Tracking System' },
    org: { tr: 'Dinamik Teknoloji', en: 'Dinamik Teknoloji' },
    metric: { tr: '20 makinede pilot', en: 'Piloted on 20 machines' },
    media: { tr: '[VİDEO: makinede çalışan cihaz]', en: '[VIDEO: device running on a machine]' },
    desc: {
      tr: 'Endüstriyel dikiş makinelerinden darbe sinyalini optokuplör izolasyonuyla okuyup operatör verimini canlı gösteren dokunmatik cihaz ve web raporlama altyapısı.',
      en: 'A touchscreen device that reads the pulse signal from industrial sewing machines through optocoupler isolation and shows operator efficiency live, plus the web reporting backend.',
    },
    tags: [{ tr: 'ESP32-S3', en: 'ESP32-S3' }, { tr: 'FreeRTOS', en: 'FreeRTOS' }, { tr: 'LVGL', en: 'LVGL' }, { tr: 'Kesme tabanlı ölçüm', en: 'Interrupt-based sensing' }, { tr: 'MQTT · HTTP', en: 'MQTT · HTTP' }, { tr: 'SQL', en: 'SQL' }],
  },
  {
    id: 'role', detail: 'akilli-ev-mesh-modulleri', cats: ['hw', 'fw'],
    image: '/img/role.webp',
    imageAlt: { tr: 'Mavi 3B baskı muhafazaya yerleştirilmiş modül kartı ve yeşil klemens konnektörü', en: 'Module board fitted in a blue 3D-printed enclosure with a green terminal-block connector' },
    title: { tr: 'Wi-Fi Mesh Akıllı Ev Modülleri', en: 'Wi-Fi Mesh Smart Home Modules' },
    org: { tr: 'Merkotech', en: 'Merkotech' },
    metric: { tr: 'Uçtan uca', en: 'End to end' },
    media: { tr: '[FOTO: PCB üst görünüm]', en: '[PHOTO: PCB top view]' },
    desc: { tr: 'Röle, termometre ve manyetik kontak modülleri: şema, PCB, muhafaza ve firmware. Yalnızca köprü modül internete çıkıyor; Home Assistant ile entegre.', en: 'Relay, thermometer and magnetic-contact modules: schematic, PCB, enclosure and firmware. Only the bridge module reaches the internet; integrated with Home Assistant.' },
    tags: [{ tr: 'ESP32', en: 'ESP32' }, { tr: 'Wi-Fi mesh', en: 'Wi-Fi mesh' }, { tr: 'MQTT', en: 'MQTT' }, { tr: 'Home Assistant', en: 'Home Assistant' }, { tr: 'Altium', en: 'Altium' }],
  },
  {
    id: 'lora', detail: 'lora-saha-cihazi', cats: ['hw'],
    image: '/img/lora.webp',
    imageAlt: { tr: 'LoRa TX Mini v2 kartı: CubeCell PSoC + LoRa modülü, süperkapasitör ve harici anten', en: 'LoRa TX Mini v2 board: CubeCell PSoC + LoRa module, supercapacitor and external antenna' },
    title: { tr: 'LoRa Tabanlı Saha Cihazı', en: 'LoRa Field Device' },
    org: { tr: 'FatigPro · TÜBİTAK 2247-C STAR', en: 'FatigPro · TÜBİTAK 2247-C STAR' },
    metric: { tr: 'TÜBİTAK', en: 'TÜBİTAK' },
    media: { tr: '[FOTO: LoRa kartı + kutu]', en: '[PHOTO: LoRa board + enclosure]' },
    desc: { tr: 'Yorulma sensörü verisini okuyup LoRa ile köprü düğümde toplayan, oradan kök düğüme ileten sistem; veri toplama kartını tasarladım.', en: 'A system that reads fatigue-sensor data and collects it at a bridge node over LoRa before forwarding it to the root node; I designed the acquisition board.' },
    tags: [{ tr: 'LoRa', en: 'LoRa' }, { tr: 'CubeCell (PSoC + LoRa)', en: 'CubeCell (PSoC + LoRa)' }, { tr: 'PCB', en: 'PCB' }, { tr: 'Altium', en: 'Altium' }],
  },
  {
    id: 'panel', detail: 'masaustu-bilgi-paneli', cats: ['fw', 'sys'], repo: 'https://github.com/cak1r/desk-panel',
    title: { tr: 'Masaüstü Bilgi Paneli', en: 'Desktop Info Panel' },
    org: { tr: 'Kişisel proje · açık kaynak', en: 'Personal project · open source' },
    metric: { tr: 'Açık kaynak', en: 'Open source' },
    media: { tr: '[GIF: ekran geçişleri]', en: '[GIF: screen transitions]' },
    desc: { tr: 'ESP32-S3 ve 7" dokunmatik ekranda LVGL v9 arayüzü; TinyUSB ile sürücüsüz HID makro ve medya kontrolü, MQTT ile PC’den canlı durum.', en: 'An LVGL v9 UI on an ESP32-S3 with a 7" touchscreen; driverless HID macros and media control via TinyUSB, live PC status over MQTT.' },
    tags: [{ tr: 'ESP32-S3', en: 'ESP32-S3' }, { tr: 'LVGL v9', en: 'LVGL v9' }, { tr: 'TinyUSB HID', en: 'TinyUSB HID' }, { tr: 'MQTT', en: 'MQTT' }, { tr: 'Python', en: 'Python' }],
  },
  {
    id: 'gateway', detail: 'stm32-gateway', cats: ['fw', 'sys'], wip: true,
    title: { tr: 'STM32H743 Çok Protokollü Gateway', en: 'STM32H743 Multi-Protocol Gateway' },
    org: { tr: 'Kişisel proje · devam ediyor', en: 'Personal project · in progress' },
    metric: { tr: 'Tezgahta', en: 'On the bench' },
    media: { tr: '[FOTO: NUCLEO + CAN hattı]', en: '[PHOTO: NUCLEO + CAN bus]' },
    desc: { tr: 'FDCAN, Ethernet (lwIP) ve RS485/Modbus RTU’yu tek bir FreeRTOS ağ geçidinde birleştiren proje.', en: 'A project that combines FDCAN, Ethernet (lwIP) and RS485/Modbus RTU in a single FreeRTOS gateway.' },
    tags: [{ tr: 'STM32H7', en: 'STM32H7' }, { tr: 'FDCAN', en: 'FDCAN' }, { tr: 'lwIP', en: 'lwIP' }, { tr: 'Modbus RTU', en: 'Modbus RTU' }, { tr: 'FreeRTOS', en: 'FreeRTOS' }],
  },
  {
    id: 'nistagmus', detail: 'nistagmus-egitim-modeli', cats: ['hw', 'fw'],
    title: { tr: 'Nistagmus Eğitim Modeli', en: 'Nystagmus Trainer' },
    org: { tr: 'Lisans projesi', en: 'Undergraduate project' },
    metric: { tr: 'Tıp eğitimi', en: 'Medical training' },
    media: { tr: '[FOTO: model]', en: '[PHOTO: model]' },
    desc: { tr: 'Vertigo alanında uzmanlaşan hekimlerin eğitimi için 3B fiziksel model; nistagmus hareketleri mikro servolarla canlandırılıyor, ESP32 tabanlı sistem doğru manevrayı belirlemeye yardım ediyor.', en: 'A 3D physical model for training vertigo specialists; nystagmus movements are simulated with micro servos and an ESP32-based system helps choose the right maneuver.' },
    tags: [{ tr: 'ESP32', en: 'ESP32' }, { tr: 'Mikro servo', en: 'Micro servo' }, { tr: 'Fusion 360', en: 'Fusion 360' }, { tr: '3B modelleme', en: '3D modeling' }],
  },
  {
    id: 'metre', detail: 'akilli-serit-metre', cats: ['hw', 'fw'],
    title: { tr: 'Akıllı Şerit Metre', en: 'Smart Measuring Tape' },
    org: { tr: 'Kişisel proje', en: 'Personal project' },
    metric: { tr: '', en: '' },
    media: { tr: '[FOTO: prototip]', en: '[PHOTO: prototype]' },
    desc: { tr: 'Enkoder seçimi ve çok turlu ölçüm mimarisiyle dijital mezura prototipi.', en: 'A digital tape measure prototype built around encoder selection and a multi-turn measurement architecture.' },
    tags: [{ tr: 'Enkoder', en: 'Encoder' }, { tr: 'Çok turlu sayım', en: 'Multi-turn counting' }, { tr: 'Düşük güç', en: 'Low power' }],
  },
];

export const experience = [
  {
    hash: 'a1f3c2e', head: true, dates: '2025.08 – 2026.03',
    role: { tr: 'Gömülü Yazılım Mühendisi', en: 'Embedded Software Engineer' }, org: 'Dinamik Teknoloji',
    desc: { tr: 'ESP32-S3 tabanlı 7" ekran modülünde makinelerden gelen darbe sinyallerinin gerçek zamanlı sayımı; API üzerinden verimlilik, üretim adedi ve hata oranı analizi, LVGL arayüzü. 20 makinede pilot.', en: 'Real-time counting of machine pulse signals on an ESP32-S3-based 7" display module; productivity, output and error-rate analysis over an API, LVGL UI. Piloted on 20 machines.' },
  },
  {
    hash: '7b2e9d1', dates: '2024.01 – 2025.08',
    role: { tr: 'Gömülü Yazılım Mühendisi', en: 'Embedded Software Engineer' }, org: 'Merkotech',
    desc: { tr: 'Akıllı ev için Wi-Fi mesh ağında çalışan röle, termometre ve manyetik kontak modüllerinin PCB’si ve gömülü yazılımı; yalnızca köprü modülün internete çıktığı mesh mimarisi ve Home Assistant entegrasyonu.', en: 'PCBs and firmware for relay, thermometer and magnetic-contact modules on a Wi-Fi mesh network for smart homes; a mesh architecture where only the bridge module reaches the internet, plus Home Assistant integration.' },
  },
  {
    hash: '3c8a0f4', dates: '2023.02 – 2023.08',
    role: { tr: 'Stajyer Araştırmacı', en: 'Intern Researcher' }, org: 'FatigPro · TÜBİTAK 2247-C STAR',
    desc: { tr: 'TÜBİTAK 2247-C projesinde yorulma sensörü verisinin okunması, LoRa ile köprü düğümde toplanıp kök düğüme iletilmesi; sensör verisi toplayan kartın tasarımı, prototip ve testler.', en: 'TÜBİTAK 2247-C project: reading fatigue-sensor data, collecting it at a bridge node over LoRa and forwarding it to the root node; designed the data-acquisition board, supported prototyping and tests.' },
  },
  {
    hash: '0000001', tag: { tr: 'askerlik-tamamlandı', en: 'military-service-done' }, dates: '2020 – 2024',
    role: { tr: 'Bilgisayar Mühendisliği', en: 'Computer Engineering' }, org: 'İstanbul Sabahattin Zaim Üniversitesi',
  },
];

// [etiket, dolu mu (aktif) yoksa tezgahta mı]
export const pinsLeft: [string, boolean][] = [['UART', true], ['SPI', true], ['I²C', true], ['CAN', true], ['RS485', true], ['LoRa', true], ['CAN-FD', false], ['Ethernet · lwIP', false]];
export const pinsRight: [L | string, boolean][] = [['ESP32 · ESP-IDF', true], ['FreeRTOS', true], [{ tr: 'Bare-metal sürücü', en: 'Bare-metal drivers' }, true], ['LVGL', true], ['MQTT · BLE · Wi-Fi', true], ['Altium Designer', true], ['Python · Flask', true], ['STM32H7 · Modbus', false]];

export const ticker = ['C', 'C++', 'ESP-IDF', 'FreeRTOS', 'STM32 HAL', 'LVGL', 'UART', 'SPI', 'I²C', 'CAN', 'RS485', 'MQTT', 'BLE', 'LoRa', 'Altium Designer', 'Python'];

export const roadmap = [
  { phase: { tr: 'FAZ 0 · donanımsız', en: 'PHASE 0 · no hardware' }, active: true,
    title: { tr: 'Linux’ta simülasyon', en: 'Simulation on Linux' },
    desc: { tr: 'SocketCAN/vcan, FreeRTOS POSIX simülatörü, BSD soketleri ve socat ile Modbus RTU — kart gelmeden protokol katmanını oturtmak.', en: 'SocketCAN/vcan, the FreeRTOS POSIX simulator, BSD sockets and Modbus RTU over socat — nailing the protocol layer before the board arrives.' } },
  { phase: { tr: 'FAZ 1 · 5 hafta', en: 'PHASE 1 · 5 weeks' },
    title: { tr: 'Çok protokollü gateway', en: 'Multi-protocol gateway' },
    desc: { tr: 'FDCAN + Ethernet (lwIP) + RS485 tek FreeRTOS uygulamasında; SN65HVD230 transceiver ve 120Ω sonlandırmalı gerçek bir CAN hattı.', en: 'FDCAN + Ethernet (lwIP) + RS485 in one FreeRTOS application; a real CAN bus with SN65HVD230 transceivers and 120Ω termination.' } },
  { phase: { tr: 'FAZ 2 · amiral proje', en: 'PHASE 2 · flagship' },
    title: { tr: 'Mini uçuş kontrol bilgisayarı', en: 'Mini flight control computer' },
    desc: { tr: 'Çift MCU birincil/yedek mimari, IMU+GPS EKF füzyonu, CAN-FD aktüatör ağı ve heartbeat/fail-safe, yer istasyonuna Ethernet telemetri. MISRA-C disiplini, birim test, CI, gereksinim izlenebilirliği.', en: 'Dual-MCU primary/backup architecture, IMU+GPS EKF fusion, a CAN-FD actuator network with heartbeat/fail-safe, Ethernet telemetry to a ground station. MISRA-C discipline, unit tests, CI, requirements traceability.' } },
];

export type UseCat = 'board' | 'periph' | 'meas' | 'bench' | 'sw';
export const uses: { ref: string; name: string; cat: UseCat; why: L }[] = [
  { ref: 'U1', name: 'NUCLEO-H743ZI2', cat: 'board', why: { tr: 'FDCAN (CAN-FD) ve Ethernet bir arada; gateway ve uçuş kontrol bilgisayarı projesinin ana kartı.', en: 'FDCAN (CAN-FD) and Ethernet on one board; the main board for the gateway and flight computer project.' } },
  { ref: 'U2', name: 'Waveshare ESP32-S3-Touch-LCD-7', cat: 'board', why: { tr: '800×480 RGB panel; masaüstü bilgi panelinde LVGL v9 ve özel RGB sürücüsüyle.', en: '800×480 RGB panel; runs the desk panel with LVGL v9 and a custom RGB driver.' } },
  { ref: 'U4', name: 'SN65HVD230', cat: 'periph', why: { tr: '3,3 V CAN transceiver; STM32 ile doğrudan uyumlu.', en: '3.3 V CAN transceiver; talks directly to the STM32.' } },
  { ref: 'R1', name: '120 Ω', cat: 'periph', why: { tr: 'CAN hattının iki ucunda yansımayı önleyen sonlandırma.', en: 'Termination at both ends of the CAN bus to stop reflections.' } },
  { ref: 'SW1', name: 'Altium Designer', cat: 'sw', why: { tr: 'Şema ve PCB yerleşimi; akıllı röle ve LoRa kartları burada çizildi.', en: 'Schematics and PCB layout; the smart relay and LoRa boards were drawn here.' } },
  { ref: 'SW2', name: 'ESP-IDF + FreeRTOS', cat: 'sw', why: { tr: 'ESP32 tarafının çatısı; görev, kuyruk ve sürücü katmanı.', en: 'The ESP32 framework; tasks, queues and the driver layer.' } },
  { ref: 'SW3', name: 'LVGL v9', cat: 'sw', why: { tr: 'Dokunmatik gömülü arayüzler için.', en: 'For embedded touch UIs.' } },
  { ref: 'SW4', name: 'SocketCAN · vcan · socat', cat: 'sw', why: { tr: 'Kart gelmeden CAN ve Modbus RTU geliştirmek için (Faz 0).', en: 'Developing CAN and Modbus RTU before the board arrives (Phase 0).' } },
  { ref: 'SW5', name: 'Python · Flask', cat: 'sw', why: { tr: 'PC yardımcı servisleri, API ve test araçları.', en: 'PC companion services, APIs and test tools.' } },
  { ref: 'SW6', name: 'Claude Code', cat: 'sw', why: { tr: 'Firmware projelerinde CLAUDE.md ile kalıcı bağlamlı yardımcı.', en: 'A coding assistant with persistent context via CLAUDE.md in firmware projects.' } },
];

export const pick = <T extends L | string>(v: T, lang: 'tr' | 'en'): string => (typeof v === 'string' ? v : v[lang]);
