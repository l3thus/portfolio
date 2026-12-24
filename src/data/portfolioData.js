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
  // Ad Soyad — HUD'un sol üstünde büyük harflerle görünür
  name: 'Burak Yücel',
  // HUD'da adının altındaki kısa satır
  headline: 'Bilgisayar Programcılığı @ Haliç Üni',
  // Lounge ve iletişim modalında kullanılan unvan
  role: 'Yazılım Geliştirici & Fotoğrafçı',
  // Oyuncu etiketi / takma ad (Lounge'daki karakter kartında görünür)
  gamertag: 'l3thus',
  // Şehir / konum
  location: 'İstanbul, Türkiye',
  // Üstteki retro DOS komut satırında görünen yol
  dosPath: 'C:\\BURAK\\ISTANBUL',
  // PLAYER 1 kartındaki kısa anlık ruh hali / odak satırı
  mood: 'yeni projeler & gece çekimleri',
  // Sağ üstte görünen son güncelleme tarihi
  lastSave: '2026',
  // HUD'daki canlı durum rozetinin yazısı (örn. "ONLINE", "AFK", "IN GAME")
  status: 'ONLINE',
  // Durum rozetinin yanında / iletişim modalında görünen müsaitlik notu
  availability: 'Staj ve junior pozisyonlara açığım',
  // CV PDF yolu — dosyayı public/cv/ klasörüne bu isimle koy
  cvUrl: '/cv/Burak_Yucel_CV.pdf',
  // Profil fotoğrafı yolu (örn. "/photos/profil.jpg"). Boş bırakırsan baş harfler gösterilir.
  avatar: '',
};

/* -----------------------------------------------------------------------------
 *  2) İLETİŞİM & SOSYAL MEDYA — [İLETİŞİM] modalında listelenir
 * -------------------------------------------------------------------------- */
export const contact = {
  // E-posta adresin — "mailto:" bağlantısı otomatik oluşturulur
  email: 'burak@example.com', // ← KENDİ E-POSTANI YAZ
  // Telefon (isteğe bağlı). Göstermek istemiyorsan '' bırak.
  phone: '',
  // Modalın üst kısmında görünen kısa mesaj
  message:
    'Staj, proje iş birliği veya fotoğraf çekimi için bana yazabilirsin. Genellikle 24 saat içinde dönüş yaparım.',
};

// Sosyal bağlantılar — `url` alanını boş bırakırsan o satır gizlenir.
export const socials = [
  { id: 'github', label: 'GitHub', handle: '@l3thus', url: 'https://github.com/l3thus', icon: 'Github' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'Burak Yücel', url: 'https://www.linkedin.com/in/kullanici-adin', icon: 'Linkedin' }, // ← LinkedIn linkini düzenle
  { id: 'instagram', label: 'Instagram (Fotoğraf)', handle: '@kullanici_adin', url: 'https://www.instagram.com/kullanici_adin', icon: 'Instagram' }, // ← Instagram linkini düzenle
  { id: 'itch', label: 'itch.io (Oyunlar)', handle: 'l3thus.itch.io', url: '', icon: 'Gamepad2' }, // ← itch.io sayfan varsa ekle
];

/* -----------------------------------------------------------------------------
 *  3) YETENEKLER — Seviye barları ve rozetler
 * -------------------------------------------------------------------------- */
export const skills = {
  // Yazılım teknolojileri — Yazılım bölümünde ve Inspector'da bar olarak görünür
  software: [
    { name: 'JavaScript', level: 70, label: 'Orta Düzey' },
    { name: 'React', level: 60, label: 'Orta Düzey' },
    { name: 'HTML & CSS', level: 80, label: 'İyi' },
    { name: 'C#', level: 55, label: 'Orta Düzey' },
    { name: 'SQL', level: 50, label: 'Temel–Orta' },
    { name: 'Git & GitHub', level: 65, label: 'Orta Düzey' },
  ],
  // Fotoğraf / yaratıcı araçlar — Fotoğrafçılık bölümünde görünür
  creative: [
    { name: 'Adobe Lightroom', level: 60, label: 'Orta Düzey' },
    { name: 'Adobe Photoshop', level: 55, label: 'Orta Düzey' },
  ],
  // Küçük rozet olarak gösterilen ek araçlar / teknolojiler (seviye barı yok)
  badges: ['VS Code', 'Vite', 'Tailwind CSS', 'Figma', 'Unity', 'Node.js'],
};

/* -----------------------------------------------------------------------------
 *  4) YAZILIM PROJELERİ — "01 // YAZILIM & PROJELER" bölümü
 *  Yeni proje eklemek için bir nesneyi kopyalayıp listenin sonuna yapıştır.
 * -------------------------------------------------------------------------- */
export const projects = [
  {
    id: 'portfolio-lobby',
    // Proje adı
    title: 'Game Lobby Portfolio',
    // Yıl veya tarih aralığı
    year: '2026',
    // Durum etiketi: "TAMAMLANDI", "GELİŞTİRİLİYOR", "PROTOTİP" vb.
    status: 'GELİŞTİRİLİYOR',
    // 1–2 cümlelik açıklama
    description:
      'Oyun seçim ekranı konseptinde, klavye ile tamamen kontrol edilebilen etkileşimli kişisel portfolyo ve CV sitesi.',
    // Teknoloji etiketleri
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    // GitHub reposu linki ('' bırakırsan buton gizlenir)
    github: 'https://github.com/l3thus/portfolio',
    // Canlı demo linki ('' bırakırsan buton gizlenir)
    demo: '',
    // Kapak görseli (isteğe bağlı) — örn. "/projects/portfolio.png"
    image: '',
  },
  {
    id: 'proje-2',
    title: 'Proje Adı #2',
    year: '2025',
    status: 'TAMAMLANDI',
    description:
      'Buraya projenin ne işe yaradığını, hangi problemi çözdüğünü ve senin projedeki rolünü kısaca yaz.',
    tags: ['JavaScript', 'REST API', 'CSS'],
    github: 'https://github.com/l3thus',
    demo: '',
    image: '',
  },
  {
    id: 'proje-3',
    title: 'Proje Adı #3',
    year: '2025',
    status: 'PROTOTİP',
    description:
      'Okul projesi, kişisel deneme veya hackathon çalışması olabilir. Kullandığın teknolojileri etiketlere ekle.',
    tags: ['C#', 'SQL', '.NET'],
    github: '',
    demo: '',
    image: '',
  },
];

/* -----------------------------------------------------------------------------
 *  5) FOTOĞRAFÇILIK — "02 // FOTOĞRAFÇILIK" bölümü
 *  Fotoğraflarını public/photos/ klasörüne at ve aşağıya satır olarak ekle.
 *  `category` değeri, `categories` listesindeki isimlerden biri olmalı.
 * -------------------------------------------------------------------------- */
export const photography = {
  // Bölüm başındaki kısa tanıtım metni
  intro:
    'Sokak, portre ve şehir fotoğrafçılığı. Çekimden sonra Lightroom ile renk düzenlemesi, Photoshop ile rötuş ve kompozit çalışmaları yapıyorum.',
  // Filtre butonları ("Tümü" otomatik eklenir, buraya yazma)
  categories: ['Sokak', 'Portre', 'Mimari', 'Doğa'],
  // Galeri listesi
  photos: [
    // src: dosya yolu | title: başlık | category: kategori | location: konum | meta: kamera/ayar bilgisi
    { src: '/photos/photo-01.svg', title: 'Neon Gece', category: 'Sokak', location: 'Kadıköy', meta: '35mm · f/1.8 · 1/60s · ISO 1600' },
    { src: '/photos/photo-02.svg', title: 'Sessiz Portre', category: 'Portre', location: 'Stüdyo', meta: '85mm · f/2 · 1/200s · ISO 200' },
    { src: '/photos/photo-03.svg', title: 'Simetri', category: 'Mimari', location: 'Karaköy', meta: '24mm · f/8 · 1/250s · ISO 100' },
    { src: '/photos/photo-04.svg', title: 'Sis ve Orman', category: 'Doğa', location: 'Belgrad Ormanı', meta: '50mm · f/4 · 1/125s · ISO 400' },
    { src: '/photos/photo-05.svg', title: 'Yağmurlu Cadde', category: 'Sokak', location: 'Beyoğlu', meta: '35mm · f/2.8 · 1/80s · ISO 800' },
    { src: '/photos/photo-06.svg', title: 'Işık Oyunu', category: 'Portre', location: 'Moda', meta: '50mm · f/1.8 · 1/500s · ISO 100' },
    { src: '/photos/photo-07.svg', title: 'Köprü Hatları', category: 'Mimari', location: 'Haliç', meta: '16mm · f/11 · 2s · ISO 100' },
    { src: '/photos/photo-08.svg', title: 'Altın Saat', category: 'Doğa', location: 'Çamlıca', meta: '70mm · f/5.6 · 1/320s · ISO 100' },
  ],
};

/* -----------------------------------------------------------------------------
 *  6) İLK GAME JAM OYUNUM — "03 // İLK GAME JAM OYUNUM" bölümü
 *  Görselleri public/gamejam/ klasörüne koy.
 * -------------------------------------------------------------------------- */
export const gameJam = {
  // Oyunun adı
  title: 'Oyunun Adı',
  // Tek satırlık slogan
  tagline: 'İlk Game Jam\'imde 48 saatte sıfırdan geliştirdiğim oyun.',
  // Etkinlik adı (örn. "Global Game Jam 2025")
  jamName: 'Game Jam Etkinlik Adı',
  // Jam teması
  theme: 'Jam Teması',
  // Tarih
  date: '2025',
  // Süre
  duration: '48 Saat',
  // Ekipteki rolün
  role: 'Oyun Programcısı',
  // Ekip büyüklüğü
  team: '3 Kişi',
  // Tür
  genre: 'Aksiyon / Bulmaca',
  // Oyun motoru
  engine: 'Unity',
  // Kullanılan diğer araçlar
  tools: ['C#', 'Aseprite', 'Photoshop', 'GitHub'],
  // Kapak görseli
  cover: '/gamejam/cover.svg',
  // Ekran görüntüleri (istediğin kadar ekleyebilirsin)
  screenshots: [
    { src: '/gamejam/screenshot-01.svg', caption: 'Ana menü' },
    { src: '/gamejam/screenshot-02.svg', caption: 'Oynanış' },
    { src: '/gamejam/screenshot-03.svg', caption: 'Boss bölümü' },
  ],
  // Geliştirme hikayesi — her eleman ayrı bir paragraf olur
  story: [
    'Buraya jam\'e nasıl katıldığını, temayı duyduğunda aklına gelen ilk fikri ve ekibinle nasıl iş bölümü yaptığınızı yaz.',
    '48 saat boyunca karşılaştığın teknik zorlukları (örn. fizik, yapay zeka, performans) ve bunları nasıl çözdüğünü anlat.',
    'Son olarak bu deneyimden ne öğrendiğini ve bir sonraki jam\'de neyi farklı yapacağını ekle.',
  ],
  // Öne çıkan özellikler / mekanikler
  features: ['Özgün oyun mekaniği #1', 'Elle çizilmiş piksel sanat', 'Dinamik zorluk seviyesi'],
  // Oyna / İndir / Kaynak kod linkleri ('' bırakırsan buton pasif görünür)
  playUrl: '',
  downloadUrl: '',
  sourceUrl: '',
};

/* -----------------------------------------------------------------------------
 *  7) LOUNGE — "04 // LOUNGE (PROFİL & HOBİLER)" bölümü
 * -------------------------------------------------------------------------- */
export const lounge = {
  // Hakkımda paragrafı
  about:
    'Haliç Üniversitesi\'nde Bilgisayar Programcılığı okuyorum. Kod yazarken de fotoğraf çekerken de aynı şeyin peşindeyim: temiz bir kompozisyon ve iyi bir kullanıcı deneyimi. Web teknolojileri ve oyun geliştirme üzerine kendimi geliştiriyor, ilk profesyonel deneyimim için staj fırsatları arıyorum.',
  // Eğitim bilgisi
  education: [
    {
      school: 'Haliç Üniversitesi',
      department: 'Bilgisayar Programcılığı (Ön Lisans)',
      period: '2024 — Devam ediyor', // ← Yıllarını düzenle
      note: 'Web programlama, veritabanı yönetimi, nesne yönelimli programlama',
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
        'Major turnuvaları, takım stratejileri ve maç analizlerini yakından takip ediyorum. Takım oyunu ve hızlı karar verme üzerine çok şey öğretiyor.',
      tags: ['Majors', 'Taktik Analiz', 'Takım Oyunu'],
    },
  ],
  // Karakter kartındaki "equipped" (kuşanılan araç/ilgi) satırları
  equipped: [
    { slot: 'YAZILIM', item: 'React, Vite, C#' },
    { slot: 'DÜZENLEME', item: 'Lightroom & Photoshop' },
    { slot: 'EL BECERİSİ', item: 'Cardistry destesi' },
    { slot: 'İZLİYOR', item: 'CS Espor Major maçları' },
  ],
  // Karakter kartındaki kısa bilgi satırları
  quickFacts: [
    { label: 'Sınıf', value: 'Developer / Photographer' },
    { label: 'Ana Silah', value: 'JavaScript + Lightroom' },
    { label: 'Diller', value: 'Türkçe (Ana dil), İngilizce' }, // ← Dil seviyeni düzenle
    { label: 'Hedef', value: 'Frontend & Oyun Geliştirme' },
  ],
};

/* -----------------------------------------------------------------------------
 *  8) LOBİ MODLARI — Sol taraftaki 4 kart ve sağdaki Inspector paneli
 *  `stats` → Inspector'daki barlar (value: 0–100)
 *  `highlights` → Inspector'daki madde işaretli kısa notlar
 *  `id` alanlarını DEĞİŞTİRME (bölümleri eşleştirmek için kullanılır).
 * -------------------------------------------------------------------------- */
export const modes = [
  {
    id: 'software',
    code: '01',
    title: 'Yazılım & Projeler',
    icon: 'Code2',
    accent: 'ice',
    tagline: 'Kod ile inşa ettiklerim',
    summary:
      'Web ve masaüstü projelerim, kullandığım teknolojiler ve kaynak kod / canlı demo bağlantıları.',
    stats: [
      { label: 'Frontend', value: 72 },
      { label: 'Problem Çözme', value: 75 },
      { label: 'Backend', value: 50 },
    ],
    highlights: ['React + Vite ile modern arayüzler', 'GitHub üzerinde açık kaynak repolar'],
  },
  {
    id: 'photography',
    code: '02',
    title: 'Fotoğrafçılık',
    icon: 'Camera',
    accent: 'rose',
    tagline: 'Kadrajdaki hikayeler',
    summary:
      'Kategori filtreli fotoğraf galerisi, tam ekran inceleme ve düzenleme araçlarındaki yetkinliğim.',
    stats: [
      { label: 'Adobe Lightroom', value: 60 },
      { label: 'Adobe Photoshop', value: 55 },
      { label: 'Kompozisyon', value: 75 },
    ],
    highlights: ['Sokak, portre ve mimari', 'Lightroom & Photoshop — Orta Düzey'],
  },
  {
    id: 'gamejam',
    code: '03',
    title: 'İlk Game Jam Oyunum',
    icon: 'Gamepad2',
    accent: 'gold',
    tagline: 'Featured Quest',
    badge: 'ÖNE ÇIKAN',
    summary:
      'İlk katıldığım Game Jam\'de ekibimle sınırlı sürede geliştirdiğimiz oyunun vitrini, hikayesi ve ekran görüntüleri.',
    stats: [
      { label: 'Takım Çalışması', value: 85 },
      { label: 'Hızlı Prototipleme', value: 70 },
      { label: 'Oyun Programlama', value: 60 },
    ],
    highlights: ['48 saatte sıfırdan oyun', 'Oyna / indir bağlantıları'],
  },
  {
    id: 'lounge',
    code: '04',
    title: 'Lounge',
    icon: 'Sofa',
    accent: 'mint',
    tagline: 'Profil & hobiler',
    summary:
      'Hakkımda kısa özet, eğitim bilgilerim ve ekran dışındaki ilgi alanlarım: Cardistry ve CS Espor.',
    stats: [
      { label: 'Merak', value: 90 },
      { label: 'Disiplin', value: 78 },
      { label: 'Takım Ruhu', value: 85 },
    ],
    highlights: ['Haliç Üni — Bilgisayar Programcılığı', 'Cardistry · CS Espor'],
  },
];

/* -----------------------------------------------------------------------------
 *  9) ASCII BAYKUŞ MASKOTU — Lobideki sevilebilir / beslenebilir küçük dost
 * -------------------------------------------------------------------------- */
export const owlCompanion = {
  // Baykuşun adı
  name: 'Pixel',
  // İsim altındaki kısa etiket
  subtitle: 'Lobi Baykuşu',
  // Sevildiğinde rastgele/sırayla gösterilen kısa replikler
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
    { id: 'kadikoy', label: 'Neon Gece', src: '/photos/photo-01.svg' },
    { id: 'karakoy', label: 'Simetri', src: '/photos/photo-03.svg' },
    { id: 'halic', label: 'Köprü Hatları', src: '/photos/photo-07.svg' },
  ],
};
