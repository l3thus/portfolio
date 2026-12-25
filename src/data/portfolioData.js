/* =============================================================================
 *  PORTFOLYO VERİ DOSYASI — TÜM İÇERİK BURADA
 * -----------------------------------------------------------------------------
 *  Sitedeki tüm yazılar, projeler, fotoğraflar, oyunlar, linkler ve yetenek
 *  seviyeleri bu TEK dosyadan okunur. Kod bileşenlerine dokunmadan sadece
 *  buradaki değerleri değiştirerek siteyi güncelleyebilirsin.
 *
 *  GÖRSEL / DOSYA YOLLARI:
 *  - `public/` klasöründeki dosyalar kök dizinden erişilir.
 *    Örnek: public/photos/istanbul.jpg  →  "/photos/istanbul.jpg"
 *  - Görsel bulunamazsa otomatik yer tutucu gösterilir; site bozulmaz.
 *
 *  İKONLAR:
 *  - `icon` alanlarına `src/utils/icons.js` içinde tanımlı piksel ikon adlarını
 *    yaz (örn. "Camera", "Gamepad2", "Code2").
 * ========================================================================== */

/* -----------------------------------------------------------------------------
 *  1) PROFİL — Üst HUD ve Lounge bölümündeki temel bilgiler
 * -------------------------------------------------------------------------- */
export const profile = {
  name: 'Burak Yücel',
  age: 19,
  birthDate: '30.12.2007',
  headline: 'Haliç Üni · Bilgisayar Programcılığı',
  role: 'Yazılım Geliştirici & Fotoğrafçı',
  location: 'İstanbul, Türkiye',
  status: 'ONLINE',
  availability: 'Staj ve junior pozisyonlara açığım',
  cvUrl: '/cv/Burak_Yucel_CV.pdf', // PDF dosyasını public/cv/ içine koy
  avatar: '', // Profil fotoğrafı yolu (boşsa baş harfler gösterilir)
};

/* -----------------------------------------------------------------------------
 *  2) İLETİŞİM & SOSYAL MEDYA — [İletişim] modalı ve Lounge bağlantıları
 * -------------------------------------------------------------------------- */
export const contact = {
  email: 'burakyucll5@gmail.com',
  phone: 'Mail atarsanız oradan paylaşabilirim',
  message:
    'Staj, proje iş birliği veya fotoğraf çekimi için bana e-posta üzerinden ulaşabilirsin.',
};

// `url` boş bırakılırsa ilgili satır gizlenir.
export const socials = [
  { id: 'github', label: 'GitHub', handle: '@l3thus', url: 'https://github.com/l3thus', icon: 'Github' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Burak Yücel',
    url: 'https://www.linkedin.com/in/burak-y%C3%BCcel-7892b92b1/',
    icon: 'Linkedin',
  },
  {
    id: 'instagram-main',
    label: 'Instagram',
    handle: '@burakycxl',
    url: 'https://www.instagram.com/burakycxl?knvt=bTJmZ2dkd2o3MXg1',
    icon: 'Instagram',
  },
  {
    id: 'instagram-photo',
    label: 'Fotoğraf IG',
    handle: '@burakk.raf',
    url: 'https://www.instagram.com/burakk.raf?avpt=aGtsMnNkYnBqMWZ2',
    icon: 'Camera',
  },
  { id: 'itch', label: 'itch.io', handle: 'l3thus.itch.io', url: 'https://l3thus.itch.io/', icon: 'Gamepad2' },
];

/* -----------------------------------------------------------------------------
 *  3) YETENEKLER — Seviye barları (level: 0–100)
 * -------------------------------------------------------------------------- */
export const skills = {
  software: [
    { name: 'C#', level: 68, label: 'İyi' },
    { name: 'HTML', level: 47, label: 'Orta Düzey' },
    { name: 'CSS', level: 33, label: 'Temel–Orta' },
    { name: 'SQL', level: 21, label: 'Temel' },
    { name: 'JavaScript', level: 14, label: 'Başlangıç' },
  ],
  creative: [
    { name: 'Adobe Lightroom', level: 73, label: 'İyi' },
    { name: 'Adobe Photoshop', level: 48, label: 'Orta Düzey' },
  ],
  badges: [], // İstersen ek araç rozetleri ekleyebilirsin
};

/* -----------------------------------------------------------------------------
 *  4) YAZILIM PROJELERİ — "02 // Yazılım & Projeler" bölümü
 * -------------------------------------------------------------------------- */
export const projects = [
  {
    id: 'portfolio',
    title: 'burak-yucel.com.tr',
    year: '2026',
    status: 'YAYINDA',
    description:
      'Retro oyun konsolu havasında kişisel portfolyo ve CV sitesi. Klavye kontrolü, ASCII baykuş Voxel, mini retro kamera, 8-bit müzik ve gizli başarımlar içeriyor.',
    tags: ['JavaScript', 'HTML', 'CSS', 'Vite'],
    github: 'https://github.com/l3thus/portfolio',
    demo: 'https://burak-yucel.com.tr',
    image: '/bg-istanbul.png',
  },
  {
    id: 'yanki-gamejam',
    title: 'Yankı — Quest Jam',
    year: '2026',
    status: 'TAMAMLANDI',
    description:
      'Quest Jam 2026 için 2 kişilik ekiple 48 saatte geliştirdiğimiz kaçış oyunu. Yarasalardan ilham alan ses dalgalı sonar mekaniğiyle karanlıkta yol bulmaya dayanıyor.',
    tags: ['C#', 'Unity', 'Game Jam'],
    github: 'https://github.com/yigitefebay88/Gamejamproject',
    demo: 'https://l3thus.itch.io/yanki',
    image: '/gamejam/cover.svg',
  },
  {
    id: 'codex',
    title: 'Codex',
    year: '2026',
    status: 'GELİŞTİRİLİYOR',
    description:
      'Yeni şeyler öğrenirken tuttuğum küçük kod denemeleri, pratikler ve kişisel çalışma notları için açtığım GitHub deposu.',
    tags: ['Kod Denemeleri', 'Pratik'],
    github: 'https://github.com/l3thus/codex',
    demo: '',
    image: '',
  },
];

/* -----------------------------------------------------------------------------
 *  5) FOTOĞRAFÇILIK — "03 // Fotoğrafçılık" bölümü
 *  Fotoğraflarını public/photos/ klasörüne koyup listeyi güncelle.
 * -------------------------------------------------------------------------- */
export const photography = {
  intro:
    'Fotoğraf çekmek en keyif aldığım uğraşlardan biri; özellikle gece gökyüzü ve astrofoto çekmeyi çok seviyorum. Bunun yanında sokak, sürreal ve manzara kareleri de çekiyorum. Düzenleme için Lightroom, rötuş için de Photoshop kullanıyorum.',
  instagramHandle: '@burakk.raf',
  instagramUrl: 'https://www.instagram.com/burakk.raf?avpt=aGtsMnNkYnBqMWZ2',
  categories: ['Astrophotography', 'Street', 'Surreal', 'Landscape'],
  photos: [
    { src: '/photos/preview-astro.jpg', title: 'Gece Gökyüzü', category: 'Astrophotography', location: 'İstanbul', meta: '24mm · f/1.8 · 15s · ISO 1600' },
    { src: '/photos/preview-street.jpg', title: 'Yağmurlu Sokak', category: 'Street', location: 'Beyoğlu', meta: '35mm · f/2.0 · 1/80s · ISO 800' },
    { src: '/photos/preview-surreal.jpg', title: 'Ayna Kapı', category: 'Surreal', location: 'Konsept', meta: '50mm · f/2.2 · 1/200s · ISO 200' },
    { src: '/photos/preview-landscape.jpg', title: 'Alacakaranlık Tepeler', category: 'Landscape', location: 'İstanbul', meta: '70mm · f/5.6 · 1/160s · ISO 100' },
  ],
};

/* -----------------------------------------------------------------------------
 *  6) OYUNLARIM — "04 // Oyunlarım" bölümü
 *  Yeni oyun eklemek için bir nesneyi listenin sonuna ekle.
 * -------------------------------------------------------------------------- */
export const games = [
  {
    id: 'yanki',
    badge: 'İlk Oyun',
    title: 'Yankı',
    tagline: 'Karanlıkta sadece ses dalgalarıyla yolunu bulduğun bir kaçış oyunu.',
    jamName: 'Quest Jam',
    theme: 'Etki',
    date: '2026',
    duration: '48 Saat',
    role: 'Developer',
    team: '2 Kişi',
    genre: 'Escape',
    engine: 'Unity',
    tools: ['Unity', 'C#'],
    cover: '/gamejam/cover.svg',
    screenshots: [
      { src: '/gamejam/screenshot-01.svg', caption: 'Ana menü' },
      { src: '/gamejam/screenshot-02.svg', caption: 'Sonar mekaniği' },
      { src: '/gamejam/screenshot-03.svg', caption: 'Kaçış bölümü' },
    ],
    story: [
      'Tasarımcımız olmadan katıldığımız Quest Jam\'de, "Etki" temasını yalnızca anlatmak yerine fiziksel olarak hissettirecek bir mekanik kurmak istedik.',
      'Yarasaların ekolokasyonundan ilham alarak, oyuncunun çıkardığı ses dalgalarıyla karanlıkta önünü görmesini sağlayan bir sonar mekaniği geliştirdik. Gönderilen her ses dalgası çevredeki duvar ve engelleri kısa süreliğine görünür kılarak çıkışa giden yolu aydınlatıyor.',
      'İki kişilik geliştirici ekibi olarak 48 saat içinde Unity ile sıfırdan prototipleyip oynanabilir bir kaçış deneyimine dönüştürdük.',
    ],
    features: [
      'Yarasalardan ilham alan ses dalgalı sonar görüş mekaniği',
      '"Etki" temasını fiziksel olarak hissettiren karanlık kaçış atmosferi',
      'Tasarımcısız 2 kişilik ekiple 48 saatte Unity ile geliştirildi',
    ],
    playUrl: 'https://l3thus.itch.io/yanki',
    downloadUrl:
      'https://l3thus.itch.io/yanki/download/eyJpZCI6NTY4MDc3OSwiZXhwaXJlcyI6MTc5ODE1NzQ3MH0%3D.oq5UaR6UCe%2F1K9jW9w6LPe%2F7K2I%3D',
    sourceUrl: 'https://github.com/yigitefebay88/Gamejamproject',
  },
];

/* -----------------------------------------------------------------------------
 *  7) LOUNGE — "01 // Lounge" bölümü
 * -------------------------------------------------------------------------- */
export const lounge = {
  about:
    'Haydarpaşa MTAL Bilişim çıkışlıyım, şu an Haliç Üniversitesi\'nde Bilgisayar Programcılığı okuyorum. Yazılım tarafında C# ve Unity ile uğraşıyorum, boş zamanlarımda da fotoğraf çekip Lightroom ve Photoshop\'ta düzenliyorum.',
  education: [
    {
      school: 'Haliç Üniversitesi',
      department: 'Bilgisayar Programcılığı (Ön Lisans)',
      period: '2026 — Devam ediyor',
      note: 'Programlama, veritabanı ve yazılım geliştirme temelleri',
    },
    {
      school: 'Haydarpaşa MTAL',
      department: 'Bilişim Teknolojileri',
      period: '2021 — 2025',
      note: 'Yazılım temelleri, C#, web teknolojileri ve veritabanı eğitimi',
    },
  ],
  hobbies: [
    {
      id: 'cardistry',
      icon: 'Spade',
      title: 'Cardistry',
      subtitle: 'Temel seviye',
      description:
        'Boş zamanlarımda iskambil destesiyle uğraşmayı seviyorum. Şimdilik temel kesme ve fan hareketlerini pratik ediyorum, kafa dağıtmak için keyifli bir hobi.',
      tags: ['Temel Hareketler', 'Pratik'],
    },
    {
      id: 'cs-esports',
      icon: 'Crosshair',
      title: 'CS Espor',
      subtitle: 'Counter-Strike',
      description:
        'Turnuvaları ve maçları yakından takip ediyorum. Özellikle temsilcilerimizin maçlarını pek kaçırmam.',
      tags: ['forzaEF', 'forzAurora', 'futWIN'],
    },
  ],
  equipped: [
    { slot: 'YAZILIM', item: 'C#, HTML, CSS, SQL, JS' },
    { slot: 'DÜZENLEME', item: 'Lightroom & Photoshop' },
    { slot: 'EL BECERİSİ', item: 'Cardistry destesi' },
    { slot: 'CS ESPOR', item: 'forzaEF · forzAurora · futWIN' },
  ],
  quickFacts: [
    { label: 'Doğum Günü', value: profile.birthDate },
    { label: 'Sınıf', value: 'Developer / Photographer' },
    { label: 'Ana Araçlar', value: 'C# · Unity · Lightroom' },
    { label: 'Diller', value: 'Türkçe (Ana dil), İngilizce (B2)' },
    { label: 'Hedef', value: 'Şu an belli değil' },
  ],
};

/* -----------------------------------------------------------------------------
 *  8) LOBİ MODLARI — Sol sütundaki 4 kart ve sağdaki önizleme başlığı
 *  `id` alanlarını değiştirme (bölüm eşleştirmesi için kullanılır).
 * -------------------------------------------------------------------------- */
export const modes = [
  {
    id: 'lounge',
    code: '01',
    title: 'Lounge',
    icon: 'Sofa',
    accent: 'mint',
    tagline: 'Kısaca ben, okul ve hobiler',
    summary:
      'Kendimden, okulumdan ve boş zamanlarımda ilgilendiğim hobilerden bahsettiğim kısım.',
  },
  {
    id: 'software',
    code: '02',
    title: 'Yazılım & Projeler',
    icon: 'Code2',
    accent: 'ice',
    tagline: 'Bildiğim diller & GitHub projelerim',
    summary:
      'Şimdiye kadar öğrendiğim yazılım dilleri ve GitHub\'da paylaştığım projelerim.',
  },
  {
    id: 'photography',
    code: '03',
    title: 'Fotoğrafçılık',
    icon: 'Camera',
    accent: 'rose',
    tagline: 'Çektiğim fotoğraflar & mini kamera',
    summary:
      'Özellikle astrofoto çekmeyi seviyorum; yanında sokak, sürreal ve manzara karelerim de var. İçeride mini kamerayı da deneyebilirsin.',
  },
  {
    id: 'gamejam',
    code: '04',
    title: 'Oyunlarım',
    icon: 'Gamepad2',
    accent: 'gold',
    tagline: 'Geliştirdiğim oyunlar',
    summary:
      'Game jam\'lerde ve kendi başıma yaptığım oyunlar. İlk oyunum Yankı\'yı buradan inceleyip oynayabilirsin.',
  },
];

/* -----------------------------------------------------------------------------
 *  9) ASCII BAYKUŞ MASKOTU — Lobideki yaşayan dost (Voxel)
 * -------------------------------------------------------------------------- */
export const owlCompanion = {
  name: 'Voxel',
  subtitle: 'Lobi Baykuşu',
  petMessages: [
    'Huu~ sevildim!',
    'Kanatlarım gıdıklandı!',
    'Kod yazarken eşlik ediyorum.',
    'Bir daha sev, huu!',
    'Gece kuşu modu aktif.',
  ],
  feedMessages: [
    'Kıtır kıtır! *nom*',
    'Çok lezzetliymiş!',
    'Enerjim yenilendi!',
    'Leziz piksel kurabiye!',
  ],
  hungryMessage: 'Karnım gurulduyor... biraz yem?',
  lonelyMessage: 'Beni unuttun mu? Biraz sev huu...',
  lovedMessage: 'Kalbim pır pır! Çok mutluyum huu~',
  fullMessage: 'Çok tokum! Biraz sevsen yeter huu~',
  sleepMessage: 'zZz... gece vardiyası...',
  partyMessage: 'HUU HUU! +30 CAN!',
};

/* -----------------------------------------------------------------------------
 *  10) MİNİ RETRO KAMERA — Fotoğrafçılık sekmesindeki şipşak kamera
 * -------------------------------------------------------------------------- */
export const miniCameraConfig = {
  filters: [
    { id: 'purple', label: 'Mor Retro' },
    { id: 'gameboy', label: 'Game Boy' },
    { id: 'bw', label: 'Siyah-Beyaz' },
    { id: 'warm', label: 'Sıcak Film' },
  ],
  studioScenes: [
    { id: 'istanbul', label: 'İstanbul Gece', src: '/bg-istanbul.png' },
    { id: 'astro', label: 'Gece Gökyüzü', src: '/photos/preview-astro.jpg' },
    { id: 'street', label: 'Yağmurlu Sokak', src: '/photos/preview-street.jpg' },
    { id: 'landscape', label: 'Alacakaranlık', src: '/photos/preview-landscape.jpg' },
  ],
};
