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
  image?: string; // örn. '/img/sayac.jpg' — verilirse yer tutucu yerine gösterilir
  detail?: string; // src/content/projects altındaki proje sayfası id'si
  repo?: string;
  anchor?: string;
  wip?: boolean;
}

export const projects: Project[] = [
  {
    id: 'sayac', detail: 'tekstil-performans-takip', cats: ['fw', 'sys'],
    title: { tr: 'Tekstil Performans Takip Sistemi', en: 'Textile Performance Tracking System' },
    org: { tr: 'Dinamik Teknoloji', en: 'Dinamik Teknoloji' },
    metric: { tr: '20 makinede pilot', en: 'Piloted on 20 machines' },
    media: { tr: '[VİDEO: makinede çalışan cihaz]', en: '[VIDEO: device running on a machine]' },
    desc: {
      tr: 'Endüstriyel dikiş makinelerinden darbe sinyalini optokuplör izolasyonuyla okuyup operatör verimini canlı gösteren dokunmatik cihaz ve web raporlama altyapısı.',
      en: 'A touchscreen device that reads the pulse signal from industrial sewing machines through optocoupler isolation and shows operator efficiency live, plus the web reporting backend.',
    },
    tags: [{ tr: 'Kesme tabanlı ölçüm', en: 'Interrupt-based sensing' }, { tr: 'Optokuplör', en: 'Optocoupler' }, { tr: '7" dokunmatik', en: '7" touchscreen' }, { tr: 'Flask API', en: 'Flask API' }, { tr: 'SQL Server', en: 'SQL Server' }],
  },
  {
    id: 'role', cats: ['hw', 'fw'], anchor: '#projeler',
    title: { tr: 'ESP Tabanlı Akıllı Röle', en: 'ESP-Based Smart Relay' },
    org: { tr: 'Merkotech', en: 'Merkotech' },
    metric: { tr: 'Uçtan uca', en: 'End to end' },
    media: { tr: '[FOTO: PCB üst görünüm]', en: '[PHOTO: PCB top view]' },
    desc: { tr: 'Şema, PCB yerleşimi, muhafaza ve firmware’i tek başıma geliştirdiğim akıllı röle ürünü.', en: 'A smart relay product where I built the schematic, PCB layout, enclosure and firmware on my own.' },
    tags: [{ tr: 'ESP32', en: 'ESP32' }, { tr: 'ESP-IDF', en: 'ESP-IDF' }, { tr: 'Altium', en: 'Altium' }, { tr: 'Muhafaza', en: 'Enclosure' }],
  },
  {
    id: 'lora', cats: ['hw'], anchor: '#projeler',
    title: { tr: 'LoRa Tabanlı Saha Cihazı', en: 'LoRa Field Device' },
    org: { tr: 'FatigPro · TÜBİTAK 2247-C STAR', en: 'FatigPro · TÜBİTAK 2247-C STAR' },
    metric: { tr: 'TÜBİTAK', en: 'TÜBİTAK' },
    media: { tr: '[FOTO: LoRa kartı + kutu]', en: '[PHOTO: LoRa board + enclosure]' },
    desc: { tr: 'Stajyer araştırmacı olarak LoRa cihazının şemasını, PCB yerleşimini ve muhafazasını baştan sona tasarladım.', en: 'As an intern researcher I designed the LoRa device’s schematic, PCB layout and enclosure from scratch.' },
    tags: [{ tr: 'LoRa', en: 'LoRa' }, { tr: 'Şema', en: 'Schematic' }, { tr: 'PCB', en: 'PCB' }, { tr: 'Muhafaza', en: 'Enclosure' }],
  },
  {
    id: 'panel', cats: ['fw', 'sys'], repo: 'https://github.com/cak1r/desk-panel',
    title: { tr: 'Masaüstü Bilgi Paneli', en: 'Desktop Info Panel' },
    org: { tr: 'Kişisel proje · açık kaynak', en: 'Personal project · open source' },
    metric: { tr: 'GitHub ↗', en: 'GitHub ↗' },
    media: { tr: '[GIF: ekran geçişleri]', en: '[GIF: screen transitions]' },
    desc: { tr: 'ESP32-S3 ve 7" dokunmatik ekranda LVGL v9 arayüzü; TinyUSB ile sürücüsüz HID makro ve medya kontrolü, MQTT ile PC’den canlı durum.', en: 'An LVGL v9 UI on an ESP32-S3 with a 7" touchscreen; driverless HID macros and media control via TinyUSB, live PC status over MQTT.' },
    tags: [{ tr: 'ESP32-S3', en: 'ESP32-S3' }, { tr: 'LVGL v9', en: 'LVGL v9' }, { tr: 'TinyUSB HID', en: 'TinyUSB HID' }, { tr: 'MQTT', en: 'MQTT' }, { tr: 'Python', en: 'Python' }],
  },
  {
    id: 'gateway', cats: ['fw', 'sys'], anchor: '#tezgah', wip: true,
    title: { tr: 'STM32H743 Çok Protokollü Gateway', en: 'STM32H743 Multi-Protocol Gateway' },
    org: { tr: 'Kişisel proje · devam ediyor', en: 'Personal project · in progress' },
    metric: { tr: 'Tezgahta', en: 'On the bench' },
    media: { tr: '[FOTO: NUCLEO + CAN hattı]', en: '[PHOTO: NUCLEO + CAN bus]' },
    desc: { tr: 'FDCAN, Ethernet (lwIP) ve RS485/Modbus RTU’yu tek bir FreeRTOS ağ geçidinde birleştiren proje.', en: 'A project that combines FDCAN, Ethernet (lwIP) and RS485/Modbus RTU in a single FreeRTOS gateway.' },
    tags: [{ tr: 'STM32H7', en: 'STM32H7' }, { tr: 'FDCAN', en: 'FDCAN' }, { tr: 'lwIP', en: 'lwIP' }, { tr: 'Modbus RTU', en: 'Modbus RTU' }, { tr: 'FreeRTOS', en: 'FreeRTOS' }],
  },
  {
    id: 'metre', cats: ['hw', 'fw'], anchor: '#projeler',
    title: { tr: 'Akıllı Şerit Metre', en: 'Smart Measuring Tape' },
    org: { tr: 'Kişisel proje', en: 'Personal project' },
    metric: { tr: '[DURUM]', en: '[STATUS]' },
    media: { tr: '[FOTO: prototip]', en: '[PHOTO: prototype]' },
    desc: { tr: 'Enkoder seçimi ve çok turlu ölçüm mimarisiyle dijital mezura prototipi.', en: 'A digital tape measure prototype built around encoder selection and a multi-turn measurement architecture.' },
    tags: [{ tr: 'Enkoder', en: 'Encoder' }, { tr: 'Çok turlu sayım', en: 'Multi-turn counting' }, { tr: 'Düşük güç', en: 'Low power' }],
  },
];

export const experience = [
  {
    hash: 'a1f3c2e', head: true, dates: '[TARİH] – [TARİH]',
    role: { tr: 'Gömülü Yazılım Mühendisi', en: 'Embedded Software Engineer' }, org: 'Dinamik Teknoloji',
    desc: { tr: 'Tekstil performans takip sistemi: optokuplör izolasyonlu darbe okuma, 7" dokunmatik operatör arayüzü, Flask API ve SQL Server; 20 makinede pilot.', en: 'Textile performance tracking system: optocoupler-isolated pulse sensing, a 7" touchscreen operator UI, Flask API and SQL Server; piloted on 20 machines.' },
  },
  {
    hash: '7b2e9d1', dates: '[TARİH] – [TARİH]',
    role: { tr: 'Gömülü Yazılım Mühendisi', en: 'Embedded Software Engineer' }, org: 'Merkotech',
    desc: { tr: 'ESP tabanlı akıllı röle: şema, PCB yerleşimi, muhafaza ve firmware’in tamamı.', en: 'ESP-based smart relay: schematic, PCB layout, enclosure and all of the firmware.' },
  },
  {
    hash: '3c8a0f4', dates: '[TARİH] – [TARİH]',
    role: { tr: 'Stajyer Araştırmacı', en: 'Intern Researcher' }, org: 'FatigPro · TÜBİTAK 2247-C STAR',
    desc: { tr: 'LoRa tabanlı cihazın şeması, PCB yerleşimi ve muhafaza tasarımı baştan sona.', en: 'LoRa device: schematic, PCB layout and enclosure design from scratch.' },
  },
  {
    hash: '0000001', tag: { tr: 'askerlik-tamamlandı', en: 'military-service-done' }, dates: '[YIL]',
    role: { tr: 'Bilgisayar Mühendisliği', en: 'Computer Engineering' }, org: '[ÜNİVERSİTE]',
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
  { ref: 'U3', name: '[DİĞER KART]', cat: 'board', why: { tr: '[neden]', en: '[why]' } },
  { ref: 'U4', name: 'SN65HVD230', cat: 'periph', why: { tr: '3,3 V CAN transceiver; STM32 ile doğrudan uyumlu.', en: '3.3 V CAN transceiver; talks directly to the STM32.' } },
  { ref: 'R1', name: '120 Ω', cat: 'periph', why: { tr: 'CAN hattının iki ucunda yansımayı önleyen sonlandırma.', en: 'Termination at both ends of the CAN bus to stop reflections.' } },
  { ref: 'U5', name: '[RS485 DÖNÜŞTÜRÜCÜ]', cat: 'periph', why: { tr: 'Modbus RTU testleri için.', en: 'For Modbus RTU testing.' } },
  { ref: 'TP1', name: '[OSİLOSKOP]', cat: 'meas', why: { tr: '[neden]', en: '[why]' } },
  { ref: 'TP2', name: '[LOJİK ANALİZÖR]', cat: 'meas', why: { tr: 'UART, I²C ve CAN çerçevelerini çözmek için.', en: 'For decoding UART, I²C and CAN frames.' } },
  { ref: 'TP3', name: '[MULTİMETRE]', cat: 'meas', why: { tr: '[neden]', en: '[why]' } },
  { ref: 'PS1', name: '[LABORATUVAR GÜÇ KAYNAĞI]', cat: 'meas', why: { tr: '[neden]', en: '[why]' } },
  { ref: 'T1', name: '[LEHİM İSTASYONU]', cat: 'bench', why: { tr: '[neden]', en: '[why]' } },
  { ref: 'SW1', name: 'Altium Designer', cat: 'sw', why: { tr: 'Şema ve PCB yerleşimi; akıllı röle ve LoRa kartları burada çizildi.', en: 'Schematics and PCB layout; the smart relay and LoRa boards were drawn here.' } },
  { ref: 'SW2', name: 'ESP-IDF + FreeRTOS', cat: 'sw', why: { tr: 'ESP32 tarafının çatısı; görev, kuyruk ve sürücü katmanı.', en: 'The ESP32 framework; tasks, queues and the driver layer.' } },
  { ref: 'SW3', name: 'LVGL v9', cat: 'sw', why: { tr: 'Dokunmatik gömülü arayüzler için.', en: 'For embedded touch UIs.' } },
  { ref: 'SW4', name: 'SocketCAN · vcan · socat', cat: 'sw', why: { tr: 'Kart gelmeden CAN ve Modbus RTU geliştirmek için (Faz 0).', en: 'Developing CAN and Modbus RTU before the board arrives (Phase 0).' } },
  { ref: 'SW5', name: 'Python · Flask', cat: 'sw', why: { tr: 'PC yardımcı servisleri, API ve test araçları.', en: 'PC companion services, APIs and test tools.' } },
  { ref: 'SW6', name: 'Claude Code', cat: 'sw', why: { tr: 'Firmware projelerinde CLAUDE.md ile kalıcı bağlamlı yardımcı.', en: 'A coding assistant with persistent context via CLAUDE.md in firmware projects.' } },
  { ref: 'SW7', name: '[EDİTÖR / IDE]', cat: 'sw', why: { tr: '[neden]', en: '[why]' } },
];

export const pick = <T extends L | string>(v: T, lang: 'tr' | 'en'): string => (typeof v === 'string' ? v : v[lang]);
