/* =============================================================================
 *  PORTFOLYO VERİ DOSYASI — TÜM İÇERİK BURADA
 * -----------------------------------------------------------------------------
 *  Sitedeki tüm yazılar, projeler, fotoğraflar, oyunlar, linkler ve yetenek
 *  seviyeleri bu TEK dosyadan okunur. Kod bileşenlerine dokunmadan sadece
 *  buradaki değerleri değiştirerek siteyi güncelleyebilirsin.
 *
 *  GÖRSEL / DOSYA YOLLARI HAKKINDA:
 *  - `public/` klasörüne koyduğun her dosya sitede kök dizinden erişilir.
 *    Örnek: public/photos/istanbul.jpg  →  "/photos/istanbul.jpg"
 *  - Bir görsel bulunamazsa site otomatik olarak şık bir yer tutucu gösterir,
 *    yani dosyayı eklemeden önce de yol yazabilirsin; site bozulmaz.
 *
 *  İKONLAR:
 *  - `icon` alanlarına src/utils/icons.js içinde tanımlı piksel ikon anahtarlarını
 *    yaz (örn. "Camera", "Gamepad2", "Code2"). Yeni bir pixelarticons ikonu
 *    eklemek istersen src/utils/icons.js dosyasına ekleyebilirsin.
 *
 *  SEVİYELER:
 *  - `level` alanları 0–100 arası sayıdır ve barların doluluk oranını belirler.
 *  - `label` alanı barın yanında yazan metindir (örn. "Orta Düzey").
 * ========================================================================== */

/* -----------------------------------------------------------------------------
 *  1) PROFİL — Üst HUD ve Lounge bölümünde görünen temel bilgiler
 * -------------------------------------------------------------------------- */
export const profile = {
  // Ad Soyad — HUD'un sol üstünde görünür
  name: 'Burak Yücel',
  // Yaş — HUD'da adının yanında parantez içinde görünür
  age: 19,
  // Doğum günü — Lounge bölümündeki bilgi listesinde görünür
  birthDate: '30.12.2007',
  // HUD'da adının altındaki kısa satır
  headline: 'Haliç Üni · Bilgisayar Programcılığı',
  // Lounge ve iletişim modalında kullanılan unvan
  role: 'Yazılım Geliştirici & Fotoğrafçı',
  // Oyuncu etiketi / takma ad
  gamertag: 'l3thus',
  // Şehir / konum
  location: 'İstanbul, Türkiye',
  // Durum rozeti yazısı
  status: 'ONLINE',
  // Müsaitlik notu
  availability: 'Staj ve junior pozisyonlara açığım',
  // CV PDF yolu — dosyayı public/cv/ klasörüne bu isimle koy
  cvUrl: '/cv/Burak_Yucel_CV.pdf',
  // Profil fotoğrafı yolu (örn. "/photos/profil.jpg"). Boş bırakırsan baş harfler gösterilir.
  avatar: '',
};

/* -----------------------------------------------------------------------------
 *  2) İLETİŞİM & SOSYAL MEDYA — [İLETİŞİM] modalında ve ilgili bölümlerde listelenir
 * -------------------------------------------------------------------------- */
export const contact = {
  // E-posta adresin — "mailto:" bağlantısı otomatik oluşturulur
  email: 'burakyucll5@gmail.com',
  // Telefon (numara yerine bilgi notu da yazılabilir)
  phone: 'Mail atarsanız oradan paylaşabilirim',
  // Modalın üst kısmında görünen kısa mesaj
  message:
    'Staj, proje iş birliği veya fotoğraf çekimi için bana e-posta üzerinden ulaşabilirsin.',
};

// Sosyal bağlantılar — `url` alanını boş bırakırsan o satır gizlenir.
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
 *  3) YETENEKLER — Seviye barları
 * -------------------------------------------------------------------------- */
export const skills = {
  // Yazılım dilleri — Yazılım bölümünde ve Inspector'da bar olarak görünür
  software: [
    { name: 'C#', level: 68, label: 'İyi' },
    { name: 'HTML', level: 47, label: 'Orta Düzey' },
    { name: 'CSS', level: 33, label: 'Temel–Orta' },
    { name: 'SQL', level: 21, label: 'Temel' },
    { name: 'JavaScript', level: 14, label: 'Başlangıç' },
  ],
  // Fotoğraf / yaratıcı araçlar — Fotoğrafçılık bölümünde görünür
  creative: [
    { name: 'Adobe Lightroom', level: 73, label: 'İyi' },
    { name: 'Adobe Photoshop', level: 48, label: 'Orta Düzey' },
  ],
  // Ek araç rozetleri (boş bırakılırsa gizlenir)
  badges: [],
};

/* -----------------------------------------------------------------------------
 *  4) YAZILIM PROJELERİ — "02 // YAZILIM & PROJELER" bölümü
 *  Yeni proje eklemek için bir nesneyi kopyalayıp listenin sonuna yapıştır.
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
 *  5) FOTOĞRAFÇILIK — "03 // FOTOĞRAFÇILIK" bölümü
 *  Fotoğraflarını public/photos/ klasörüne at ve aşağıya satır olarak ekle.
 *  `category` değeri, `categories` listesindeki isimlerden biri olmalı.
 * -------------------------------------------------------------------------- */
export const photography = {
  // Bölüm başındaki kısa tanıtım metni
  intro:
    'Fotoğraf çekmek en keyif aldığım uğraşlardan biri; özellikle gece gökyüzü ve astrofoto çekmeyi çok seviyorum. Bunun yanında sokak, sürreal ve manzara kareleri de çekiyorum. Düzenleme için Lightroom, rötuş için de Photoshop kullanıyorum.',
  // Fotoğraf Instagram hesabı (bölüm başında beyaz link olarak gösterilir)
  instagramHandle: '@burakk.raf',
  instagramUrl: 'https://www.instagram.com/burakk.raf?avpt=aGtsMnNkYnBqMWZ2',
  // Filtre butonları ("Tümü" otomatik eklenir, buraya yazma)
  categories: ['Astrophotography', 'Street', 'Surreal', 'Landscape'],
  // Galeri listesi (geçici önizlemeler — @burakk.raf fotoğrafların hazır olunca public/photos/ içine atıp güncelle)
  photos: [
    { src: '/photos/preview-astro.jpg', title: 'Gece Gökyüzü', category: 'Astrophotography', location: 'İstanbul', meta: '24mm · f/1.8 · 15s · ISO 1600' },
    { src: '/photos/preview-street.jpg', title: 'Yağmurlu Sokak', category: 'Street', location: 'Beyoğlu', meta: '35mm · f/2.0 · 1/80s · ISO 800' },
    { src: '/photos/preview-surreal.jpg', title: 'Ayna Kapı', category: 'Surreal', location: 'Konsept', meta: '50mm · f/2.2 · 1/200s · ISO 200' },
    { src: '/photos/preview-landscape.jpg', title: 'Alacakaranlık Tepeler', category: 'Landscape', location: 'İstanbul', meta: '70mm · f/5.6 · 1/160s · ISO 100' },
  ],
};

/* -----------------------------------------------------------------------------
 *  6) OYUNLARIM — "04 // OYUNLARIM" bölümü
 *  Yeni oyun eklemek için bir nesneyi kopyalayıp listenin sonuna yapıştır.
 *  Görselleri public/gamejam/ (veya public/games/) klasörüne koy.
 * -------------------------------------------------------------------------- */
export const games = [
  {
    id: 'yanki',
    // Oyun başlığının yanında yıldızla görünen rozet (istemezsen '' bırak)
    badge: 'İlk Oyun',
    // Oyunun adı
    title: 'Yankı',
    // Tek satırlık slogan
    tagline: 'Karanlıkta sadece ses dalgalarıyla yolunu bulduğun bir kaçış oyunu.',
    // Etkinlik adı
    jamName: 'Quest Jam',
    // Jam teması
    theme: 'Etki',
    // Tarih
    date: '2026',
    // Süre
    duration: '48 Saat',
    // Ekipteki rolün
    role: 'Developer',
    // Ekip büyüklüğü
    team: '2 Kişi',
    // Tür
    genre: 'Escape',
    // Oyun motoru
    engine: 'Unity',
    // Kullanılan diğer araçlar
    tools: ['Unity', 'C#'],
    // Kapak görseli
    cover: '/gamejam/cover.svg',
    // Ekran görüntüleri (istediğin kadar ekleyebilirsin)
    screenshots: [
      { src: '/gamejam/screenshot-01.svg', caption: 'Ana menü' },
      { src: '/gamejam/screenshot-02.svg', caption: 'Sonar mekaniği' },
      { src: '/gamejam/screenshot-03.svg', caption: 'Kaçış bölümü' },
    ],
    // Geliştirme hikayesi — her eleman ayrı bir paragraf olur
    story: [
      'Tasarımcımız olmadan katıldığımız Quest Jam\'de, "Etki" temasını yalnızca anlatmak yerine fiziksel olarak hissettirecek bir mekanik kurmak istedik.',
      'Yarasaların ekolokasyonundan ilham alarak, oyuncunun çıkardığı ses dalgalarıyla karanlıkta önünü görmesini sağlayan bir sonar mekaniği geliştirdik. Gönderilen her ses dalgası çevredeki duvar ve engelleri kısa süreliğine görünür kılarak çıkışa giden yolu aydınlatıyor.',
      'İki kişilik geliştirici ekibi olarak 48 saat içinde Unity ile sıfırdan prototipleyip oynanabilir bir kaçış deneyimine dönüştürdük.',
    ],
    // Öne çıkan özellikler / mekanikler
    features: [
      'Yarasalardan ilham alan ses dalgalı sonar görüş mekaniği',
      '"Etki" temasını fiziksel olarak hissettiren karanlık kaçış atmosferi',
      'Tasarımcısız 2 kişilik ekiple 48 saatte Unity ile geliştirildi',
    ],
    // Oyna / İndir / GitHub linkleri ('' bırakırsan buton pasif görünür)
    playUrl: 'https://l3thus.itch.io/yanki',
    downloadUrl:
      'https://l3thus.itch.io/yanki/download/eyJpZCI6NTY4MDc3OSwiZXhwaXJlcyI6MTc5ODE1NzQ3MH0%3D.oq5UaR6UCe%2F1K9jW9w6LPe%2F7K2I%3D',
    sourceUrl: 'https://github.com/yigitefebay88/Gamejamproject',
  },
];

// Eski tekli export uyumluluğu
export const gameJam = games[0];

/* -----------------------------------------------------------------------------
 *  7) LOUNGE — "01 // LOUNGE (PROFİL & HOBİLER)" bölümü
 * -------------------------------------------------------------------------- */
export const lounge = {
  // Hakkımda paragrafı
  about:
    'Haydarpaşa MTAL Bilişim çıkışlıyım, şu an Haliç Üniversitesi\'nde Bilgisayar Programcılığı okuyorum. Yazılım tarafında C# ve Unity ile uğraşıyorum, boş zamanlarımda da fotoğraf çekip Lightroom ve Photoshop\'ta düzenliyorum.',
  // Eğitim bilgisi (en yeniden eskiye)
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
  // Hobi kartları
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
  // Karakter kartındaki "equipped" (kuşanılan araç/ilgi) satırları
  equipped: [
    { slot: 'YAZILIM', item: 'C#, HTML, CSS, SQL, JS' },
    { slot: 'DÜZENLEME', item: 'Lightroom & Photoshop' },
    { slot: 'EL BECERİSİ', item: 'Cardistry destesi' },
    { slot: 'CS ESPOR', item: 'forzaEF · forzAurora · futWIN' },
  ],
  // Karakter kartındaki kısa bilgi satırları
  quickFacts: [
    { label: 'Doğum Günü', value: '30.12.2007' },
    { label: 'Sınıf', value: 'Developer / Photographer' },
    { label: 'Ana Araçlar', value: 'C# · Unity · Lightroom' },
    { label: 'Diller', value: 'Türkçe (Ana dil), İngilizce (B2)' },
    { label: 'Hedef', value: 'Şu an belli değil' },
  ],
};

/* -----------------------------------------------------------------------------
 *  8) LOBİ MODLARI — Sol taraftaki 4 kart ve sağdaki Inspector paneli
 *  `id` alanlarını DEĞİŞTİRME (bölümleri eşleştirmek için kullanılır).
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
    stats: [
      { label: 'Merak', value: 90 },
      { label: 'Disiplin', value: 78 },
      { label: 'Takım Ruhu', value: 85 },
    ],
    highlights: ['Haliç Üni · Haydarpaşa MTAL', 'Cardistry · forzaEF / forzAurora / futWIN'],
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
    stats: [
      { label: 'C#', value: 68 },
      { label: 'HTML', value: 47 },
      { label: 'CSS', value: 33 },
    ],
    highlights: ['C#, HTML, CSS, SQL, JavaScript', 'GitHub repoları eklendi'],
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
    stats: [
      { label: 'Adobe Lightroom', value: 73 },
      { label: 'Adobe Photoshop', value: 48 },
      { label: 'Kompozisyon', value: 75 },
    ],
    highlights: ['Gece gökyüzü · Sokak · Sürreal · Manzara', '@burakk.raf'],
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
    stats: [
      { label: 'Takım Çalışması', value: 85 },
      { label: 'Hızlı Prototipleme', value: 75 },
      { label: 'Unity / C#', value: 68 },
    ],
    highlights: ['Yankı · Quest Jam 2026 · Unity', 'itch.io üzerinde oynanabilir'],
  },
];

/* -----------------------------------------------------------------------------
 *  9) ASCII BAYKUŞ MASKOTU — Lobideki yaşayan, sevilebilir / beslenebilir dost
 * -------------------------------------------------------------------------- */
export const owlCompanion = {
  // Baykuşun adı
  name: 'Voxel',
  // İsim altındaki kısa etiket
  subtitle: 'Lobi Baykuşu',
  // Sevildiğinde sırayla gösterilen kısa replikler
  petMessages: [
    'Huu~ sevildim!',
    'Kanatlarım gıdıklandı!',
    'Kod yazarken eşlik ediyorum.',
    'Bir daha sev, huu!',
    'Gece kuşu modu aktif.',
  ],
  // Beslendiğinde gösterilen kısa replikler
  feedMessages: [
    'Kıtır kıtır! *nom*',
    'Çok lezzetliymiş!',
    'Enerjim yenilendi!',
    'Leziz piksel kurabiye!',
  ],
  // Acıktığında görünen mesaj
  hungryMessage: 'Karnım gurulduyor... biraz yem?',
  // İlgi / sevgi düştüğünde görünen mesaj
  lonelyMessage: 'Beni unuttun mu? Biraz sev huu...',
  // Sevgi %100 iken sevildiğinde görünen mesaj
  lovedMessage: 'Kalbim pır pır! Çok mutluyum huu~',
  // Tokluk %100 iken beslemeye çalışılınca görünen mesaj
  fullMessage: 'Çok tokum! Biraz sevsen yeter huu~',
  // Uzun süre etkileşim olmazsa görünen uyku mesajı
  sleepMessage: 'zZz... gece vardiyası...',
  // Konami kodu aktifken görünen kutlama mesajı
  partyMessage: 'HUU HUU! +30 CAN!',
};

/* -----------------------------------------------------------------------------
 *  10) MİNİ RETRO KAMERA — Fotoğrafçılık sekmesindeki etkileşimli şipşak kamera
 * -------------------------------------------------------------------------- */
export const miniCameraConfig = {
  // Kamera filtre listesi (id alanlarını değiştirme; filtre efekti buna göre uygulanır)
  filters: [
    { id: 'purple', label: 'Mor Retro' },
    { id: 'gameboy', label: 'Game Boy' },
    { id: 'bw', label: 'Siyah-Beyaz' },
    { id: 'warm', label: 'Sıcak Film' },
  ],
  // Web kamerası kapalıyken stüdyo vizöründe gezilebilecek sahneler
  studioScenes: [
    { id: 'istanbul', label: 'İstanbul Gece', src: '/bg-istanbul.png' },
    { id: 'astro', label: 'Gece Gökyüzü', src: '/photos/preview-astro.jpg' },
    { id: 'street', label: 'Yağmurlu Sokak', src: '/photos/preview-street.jpg' },
    { id: 'landscape', label: 'Alacakaranlık', src: '/photos/preview-landscape.jpg' },
  ],
};
