/* =============================================================================
 *  PORTFOLYO VERİ DOSYASI — TÜM İÇERİK BURADA
 * -----------------------------------------------------------------------------
 *  Sitedeki tüm yazılar, projeler, fotoğraflar, Game Jam detayları, linkler ve
 *  yetenek seviyeleri bu TEK dosyadan okunur. Kod bileşenlerine dokunmadan
 *  sadece buradaki değerleri değiştirerek siteyi güncelleyebilirsin.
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
    label: 'Instagram (Fotoğraf)',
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
 *  Yeni proje eklemek için bir nesneyi listenin içine ekle:
 *  { id, title, year, status, description, tags: [], github, demo, image }
 * -------------------------------------------------------------------------- */
export const projects = [];

/* -----------------------------------------------------------------------------
 *  5) FOTOĞRAFÇILIK — "03 // FOTOĞRAFÇILIK" bölümü
 *  Fotoğraflarını public/photos/ klasörüne at ve aşağıya satır olarak ekle.
 *  `category` değeri, `categories` listesindeki isimlerden biri olmalı.
 * -------------------------------------------------------------------------- */
export const photography = {
  // Bölüm başındaki kısa tanıtım metni
  intro:
    'Astrophotography, sokak, sürreal ve manzara fotoğrafçılığı. Çekimden sonra Lightroom ile renk düzenlemesi, Photoshop ile rötuş ve kompozit çalışmaları yapıyorum.',
  // Fotoğraf Instagram hesabı (bölüm başında beyaz link olarak gösterilir)
  instagramHandle: '@burakk.raf',
  instagramUrl: 'https://www.instagram.com/burakk.raf?avpt=aGtsMnNkYnBqMWZ2',
  // Filtre butonları ("Tümü" otomatik eklenir, buraya yazma)
  categories: ['Astrophotography', 'Street', 'Surreal', 'Landscape'],
  // Galeri listesi (kendi fotoğraflarını public/photos/ içine ekleyip buradan güncelle)
  photos: [
    { src: '/photos/photo-01.svg', title: 'Gece Gökyüzü', category: 'Astrophotography', location: 'İstanbul', meta: '24mm · f/1.8 · 15s · ISO 1600' },
    { src: '/photos/photo-05.svg', title: 'Yağmurlu Cadde', category: 'Street', location: 'Beyoğlu', meta: '35mm · f/2.8 · 1/80s · ISO 800' },
    { src: '/photos/photo-02.svg', title: 'Rüya Katmanı', category: 'Surreal', location: 'Stüdyo', meta: '50mm · f/2 · 1/200s · ISO 200' },
    { src: '/photos/photo-04.svg', title: 'Sis ve Orman', category: 'Landscape', location: 'Belgrad Ormanı', meta: '50mm · f/4 · 1/125s · ISO 400' },
    { src: '/photos/photo-03.svg', title: 'Şehir Hattı', category: 'Street', location: 'Karaköy', meta: '24mm · f/8 · 1/250s · ISO 100' },
    { src: '/photos/photo-06.svg', title: 'Işık Kırılması', category: 'Surreal', location: 'Moda', meta: '50mm · f/1.8 · 1/500s · ISO 100' },
    { src: '/photos/photo-07.svg', title: 'Samanyolu İzleri', category: 'Astrophotography', location: 'Şile', meta: '16mm · f/2.8 · 20s · ISO 3200' },
    { src: '/photos/photo-08.svg', title: 'Altın Saat', category: 'Landscape', location: 'Çamlıca', meta: '70mm · f/5.6 · 1/320s · ISO 100' },
  ],
};

/* -----------------------------------------------------------------------------
 *  6) İLK GAME JAM OYUNUM — "04 // İLK GAME JAM OYUNUM" bölümü
 *  Görselleri public/gamejam/ klasörüne koy.
 * -------------------------------------------------------------------------- */
export const gameJam = {
  // Oyunun adı
  title: 'Yankı',
  // Tek satırlık slogan
  tagline: 'Karanlıkta yalnızca ses dalgalarıyla yolunu bulduğun bir kaçış oyunu.',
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
  // Oyna / İndir / Kaynak kod linkleri ('' bırakırsan buton pasif görünür)
  playUrl: 'https://l3thus.itch.io/yanki',
  downloadUrl: '',
  sourceUrl: '',
};

/* -----------------------------------------------------------------------------
 *  7) LOUNGE — "01 // LOUNGE (PROFİL & HOBİLER)" bölümü
 * -------------------------------------------------------------------------- */
export const lounge = {
  // Hakkımda paragrafı
  about:
    'Haydarpaşa MTAL Bilişim çıkışlıyım ve şu an Haliç Üniversitesi\'nde Bilgisayar Programcılığı okuyorum. Kod yazarken de fotoğraf çekerken de temiz bir kompozisyon ve iyi bir deneyim peşindeyim. C# ve Unity ile oyun/yazılım geliştirme, Lightroom ve Photoshop ile görsel üretim üzerine kendimi geliştiriyorum.',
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
      subtitle: 'Kart manipülasyon sanatı',
      description:
        'İskambil kartlarıyla akıcı kesmeler, spin ve fan hareketleri. Sabır, el-göz koordinasyonu ve tekrar disiplini gerektiren bir hobi.',
      tags: ['Cuts', 'Spins', 'Fans', 'Flourish'],
    },
    {
      id: 'cs-esports',
      icon: 'Crosshair',
      title: 'CS Espor',
      subtitle: 'Counter-Strike rekabetçi sahnesi',
      description:
        'Major turnuvaları, takım stratejileri ve maç analizlerini yakından takip ediyorum. Özellikle temsilcilerimizin maçlarını kaçırmam.',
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
    tagline: 'Profil & hobiler',
    summary:
      'Hakkımda kısa özet, eğitim geçmişim ve ekran dışındaki ilgi alanlarım: Cardistry ve CS Espor.',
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
    tagline: 'Diller & seviye durumu',
    summary:
      'Kullandığım yazılım dilleri, mevcut seviye dağılımım ve yakında eklenecek projelerim.',
    stats: [
      { label: 'C#', value: 68 },
      { label: 'HTML', value: 47 },
      { label: 'CSS', value: 33 },
    ],
    highlights: ['C#, HTML, CSS, SQL, JavaScript', 'Yeni projeler yakında'],
  },
  {
    id: 'photography',
    code: '03',
    title: 'Fotoğrafçılık',
    icon: 'Camera',
    accent: 'rose',
    tagline: 'Kadrajdaki hikayeler',
    summary:
      'Astrophotography, street, surreal ve landscape çekimlerim, mini retro kamera ve düzenleme seviyelerim.',
    stats: [
      { label: 'Adobe Lightroom', value: 73 },
      { label: 'Adobe Photoshop', value: 48 },
      { label: 'Kompozisyon', value: 75 },
    ],
    highlights: ['Astrophotography · Street · Surreal · Landscape', '@burakk.raf'],
  },
  {
    id: 'gamejam',
    code: '04',
    title: 'İlk Game Jam Oyunum',
    icon: 'Gamepad2',
    accent: 'gold',
    tagline: 'Yankı — Quest Jam 2026',
    badge: 'ÖNE ÇIKAN',
    summary:
      'Quest Jam 2026\'da "Etki" temasıyla 48 saatte 2 kişi geliştirdiğimiz, ses dalgalı sonar mekaniğine sahip kaçış oyunu.',
    stats: [
      { label: 'Takım Çalışması', value: 85 },
      { label: 'Hızlı Prototipleme', value: 75 },
      { label: 'Unity / C#', value: 68 },
    ],
    highlights: ['Quest Jam 2026 · 48 Saat · Unity', 'itch.io üzerinde oynanabilir'],
  },
];

/* -----------------------------------------------------------------------------
 *  9) ASCII BAYKUŞ MASKOTU — Lobideki sevilebilir / beslenebilir küçük dost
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
    { id: 'kadikoy', label: 'Gece Gökyüzü', src: '/photos/photo-01.svg' },
    { id: 'karakoy', label: 'Şehir Hattı', src: '/photos/photo-03.svg' },
    { id: 'halic', label: 'Samanyolu İzleri', src: '/photos/photo-07.svg' },
  ],
};
