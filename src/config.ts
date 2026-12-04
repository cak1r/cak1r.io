// Tek yerden düzenlenen site ayarları.
// [KÖŞELİ PARANTEZ] içindeki değerleri doldurmadan yayına alma.
export const SITE = {
  name: 'Yusuf Çakırca',
  url: 'https://yusufcakirca.com',
  email: 'yusufcakircadev@gmail.com', // boş bırakılırsa e-posta butonu gizlenir
  cvUrl: '/cv.pdf', // public/cv.pdf olarak ekle
  github: 'cak1r',
  linkedin: 'https://www.linkedin.com/in/yusufcakirca',
  // Ev laboratuvarı paneli: ESP32'nin Cloudflare Tunnel arkasındaki JSON adresi.
  // Beklenen biçim: { "uptime_s": 12345, "temp_c": 23.4, "ts": 1733040000 }
  // Boş bırakılırsa panel "yakında" durumunda görünür, sahte veri göstermez.
  labEndpoint: '',
  // GitHub bölümünde gösterilmeyecek repolar (büyük/küçük harf duyarsız)
  // finalmobil, MobilApp, gps_now: eski okul projeleri
  hiddenRepos: ['cak1r.io', 'git', 'git-github.com-user-repo', 'finalmobil', 'MobilApp', 'gps_now'],
} as const;
