// Tek yerden düzenlenen site ayarları.
// [KÖŞELİ PARANTEZ] içindeki değerleri doldurmadan yayına alma.
export const SITE = {
  name: 'Yusuf Çakırca',
  url: 'https://yusufcakirca.com',
  email: 'yusufcakircadev@gmail.com', // boş bırakılırsa e-posta butonu gizlenir
  cvUrl: '/cv.pdf', // public/cv.pdf olarak ekle
  github: 'cak1r',
  linkedin: 'https://www.linkedin.com/in/yusuf-%C3%A7ak%C4%B1rca-0ab8a9195/',
  // Ev laboratuvarı paneli: ESP32'nin Cloudflare Tunnel arkasındaki JSON adresi.
  // Beklenen biçim: { "uptime_s": 12345, "temp_c": 23.4, "ts": 1733040000 }
  // Boş bırakılırsa panel "yakında" durumunda görünür, sahte veri göstermez.
  labEndpoint: '',
  // GitHub bölümünde gösterilmeyecek repolar
  hiddenRepos: ['cak1r.io', 'git', 'git-github.com-user-repo'],
} as const;
