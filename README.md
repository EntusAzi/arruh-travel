# Link-in-Bio Microsite — Arruh Travel

Microsite resmi untuk link bio Instagram, TikTok, dan konsultasi WhatsApp **Arruh Travel (PT. Arraudhah Utama Haramain)**.

## Struktur Folder

```text
├── index.html                  # Halaman utama (tetap di root untuk web hosting)
├── README.md                   # Panduan pengelolaan file & aset
└── assets/
    ├── css/
    │   └── styles.css          # Pengaturan tampilan, warna, dan responsivitas
    ├── js/
    │   ├── config.js           # Pusat data (WA, IG, TikTok, paket, FAQ, alamat)
    │   └── app.js              # Logika interaktif, form WA, & deteksi sumber UTM
    ├── images/
    │   ├── logo-arruh.png      # Logo profil utama (dapat diganti .png/.webp)
    │   ├── hero-banner2.png     # Gambar banner atas (dapat diganti .png/.webp)
    │   └── paket/              # Folder siap pakai untuk foto/poster paket Umroh
    └── icons/
        └── favicon.png         # Ikon tab browser
```

## Cara Mengganti Logo, Gambar & Tautan

1. **Ganti Logo & Banner Foto Asli**:
   - Simpan file gambar Anda (misalnya `logo.png` dan `banner.jpg`) ke dalam folder `assets/images/`.
   - Buka `assets/js/config.js`, lalu ubah `logoImage` dan `bannerImage`:
     ```js
     logoImage: "assets/images/logo.png",
     bannerImage: "assets/images/banner.jpg"
     ```
2. **Update Link IG, TikTok, Nomor WA & Harga Paket**:
   - Cukup edit file `assets/js/config.js` tanpa perlu mengubah `index.html` atau `styles.css`.
3. **Format Link untuk Bio IG & TikTok** (agar sumber calon jamaah otomatis tercatat di WhatsApp):
   - Instagram: `https://domainanda.com/?utm_source=ig`
   - TikTok: `https://domainanda.com/?utm_source=tiktok`
