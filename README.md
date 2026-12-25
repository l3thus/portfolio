# burak-yucel.com.tr

Burak Yücel için **retro oyun konsolu** konseptinde hazırlanmış kişisel portfolyo ve CV uygulaması.

## Özellikler
- **Lobi & Klavye Kontrolü:** `↑` / `↓` ile bölüm seçimi, `Enter` ile açma, `Esc` ve tarayıcı **Geri** tuşu ile katmanlar arası dönüş.
- **Bölümler:** `01 Lounge`, `02 Yazılım & Projeler`, `03 Fotoğrafçılık` (kategori filtreli galeri, tam ekran Lightbox ve etkileşimli Mini Retro Kamera), `04 Oyunlarım`.
- **ASCII Baykuş (`Voxel`):** Zamanla acıkan ve ilgi isteyen, `localStorage` destekli lobi dostu.
- **8-Bit Müzik & UI Sesleri:** Web Audio API ile sıfırdan üretilen chiptune melodi ve hafif arayüz sesleri.
- **CRT Filtresi & Gizli Başarımlar:** İsteğe bağlı CRT tarama çizgileri ve Konami kodu (`↑↑↓↓←→←→BA`) dahil 3 gizli başarım.

## Geliştirme
```bash
npm install
npm run dev      # geliştirme sunucusu
npm run build    # üretim derlemesi (dist/)
npm run lint     # oxlint kontrolü
```

## İçerik Güncelleme
- Tüm metinler, projeler, oyunlar, linkler ve yetenek seviyeleri: `src/data/portfolioData.js`
- Galeri fotoğrafları: `public/photos/`
- Oyun kapak ve ekran görüntüleri: `public/gamejam/`
- PDF CV: `public/cv/Burak_Yucel_CV.pdf`
