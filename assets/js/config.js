/**
 * Konfigurasi Microsite Link-in-Bio — Arruh Travel
 * ---------------------------------------------------------------------------
 * Ubah data di bawah ini untuk memperbarui nomor WhatsApp, tautan media sosial,
 * daftar paket umroh, alamat kantor, atau pertanyaan umum tanpa mengubah kode
 * tampilan HTML/CSS.
 */
window.ARRUH_CONFIG = {
  brand: {
    name: "Arruh Travel",
    legalName: "PT. Arraudhah Utama Haramain",
    badge: "Izin PPIU No. 02200033125130002 • Akreditasi A",
    tagline:
      "Biro Perjalanan Ibadah Umroh & Haji yang Amanah, Nyaman, dan Sesuai Tuntunan Sunnah. Bimbingan Manasik & Muthawwif Berpengalaman.",
    greetingArabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ",
    locationLabel: "Ciruas, Serang – Banten",
    // Path gambar logo & banner header.
    // Untuk memakai logo/foto perusahaan asli, simpan file di folder assets/images/
    // lalu ubah path di bawah ini (contoh: "assets/images/logo-asli.png").
    logoImage: "assets/images/Logo Arruh Travel 3D White Transparan.png",
    bannerImage: "assets/images/banner%202.png"
  },

  contact: {
    // Gunakan format internasional tanpa tanda "+" atau spasi (contoh: 6285814446669)
    whatsappNumber: "6285814446669",
    whatsappDisplay: "0858-1444-6669",
    defaultMessage:
      "Assalamu'alaikum Admin Arruh Travel, saya ingin konsultasi mengenai paket Umroh.",
    email: "info@arruhtravel.id",
    officeAddress: "Jl. Raya Jakarta No. KM 9, Citerep, Kec. Ciruas, Kabupaten Serang, Banten 42182",
    officeHours: "Senin – Sabtu, 09.00 – 17.00 WIB",
    googleMapsUrl:
      "https://maps.app.goo.gl/VF6NhN5bFieBtU2u6"
  },

  socials: [
    {
      id: "instagram",
      label: "Instagram",
      handle: "@arruhtravel",
      // Ganti dengan URL profil Instagram resmi Arruh Travel
      url: "https://www.instagram.com/official_arruhtravel.id?gwpx=MTcwZm5ucWdvcDJveA=="
    },
    {
      id: "tiktok",
      label: "TikTok",
      handle: "@arruhtravel",
      // Ganti dengan URL profil TikTok resmi Arruh Travel
      url: "https://www.tiktok.com/@arruhtravel?_r=1&_t=ZS-9CKF5wi9FSu"
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      handle: "Admin Resmi",
      url: "https://wa.me/6285814446669"
    },
    // {
    //   id: "youtube",
    //   label: "YouTube",
    //   handle: "Arruh Travel Official",
    //   url: "https://www.youtube.com/results?search_query=Arruh+Travel+Arraudhah+Utama+Haramain"
    // },
    {
      id: "maps",
      label: "Lokasi Kantor",
      handle: "Ciruas, Serang",
      url: "https://maps.app.goo.gl/VF6NhN5bFieBtU2u6"
    },
    {
      id: "website",
      label: "Website Resmi",
      handle: "Segera Hadir",
      // Website resmi masih dalam pemeliharaan; klik ikon menampilkan popup.
      // Jika website sudah siap, isi url aslinya dan hapus maintenance: true.
      url: "#",
      maintenance: true
    }
  ],

  spotlight: {
    eyebrow: "Layanan Prioritas Jamaah",
    title: "Konsultasi Umroh Gratis & Cek Kuota Seat",
    description:
      "Diskusikan jadwal keberangkatan, rincian harga all-in, hingga panduan paspor & visa langsung bersama konsultan resmi kami.",
    ctaLabel: "Mulai Konsultasi Sekarang"
  },

  quickLinks: [
    {
      id: "umroh-keluarga-lansia",
      title: "Umroh keluarga & lansia",
      subtitle: "Pendampingan khusus kenyamanan keluarga, orang tua, dan jamaah lansia",
      badge: "",
      badgeTone: "gold",
      icon: "users",
      action: "consult",
      programPreset: "Umroh Keluarga & Lansia"
    },
    {
      id: "tabungan-umroh",
      title: "Program Tabungan & Cicilan Umroh",
      subtitle: "Wujudkan niat ke Baitullah lebih ringan dengan perencanaan terstruktur",
      badge: "Fleksibel",
      badgeTone: "gold",
      icon: "wallet",
      action: "consult",
      programPreset: "Tabungan / Cicilan Umroh"
    },
    {
      id: "paspor-dokumen",
      title: "Paspor & dokumen",
      subtitle: "Panduan pengurusan paspor, visa umroh, dan kelengkapan administrasi",
      badge: "",
      badgeTone: "neutral",
      icon: "passport",
      action: "consult",
      programPreset: "Paspor & Dokumen"
    },
    {
      id: "kemitraan",
      title: "Kemitraan Syiar & Pendaftaran Agen",
      subtitle: "Gabung sebagai mitra resmi di bawah payung perizinan PT. Arraudhah Utama Haramain",
      badge: "Peluang Syiar",
      badgeTone: "gold",
      icon: "shield",
      action: "consult",
      programPreset: "Kemitraan / Agen Syiar"
    },
    // {
    //   id: "manasik-gallery",
    //   title: "Liputan Manasik & Dokumentasi Jamaah",
    //   subtitle: "Lihat kegiatan bimbingan manasik dan perjalanan jamaah Arruh Travel",
    //   badge: "",
    //   badgeTone: "neutral",
    //   icon: "video",
    //   action: "url",
    //   url: "https://www.youtube.com/results?search_query=Arruh+Travel+Arraudhah+Utama+Haramain"
    // }
  ],

  packages: [
    {
      id: "umroh-reguler-9h",
      category: "reguler",
      categoryLabel: "Umroh Ramah Lansia",
      title: "Umroh Ramah Lansia 9 Hari",
      schedule: "Januari 2027",
      price: "Mulai Rp 31.950.000",
      priceNote: "DP Rp 5 Juta | Harga Quad",
      badge: "Kuota Terbatas",
      highlights: [
        "Hotel Dekat Pelataran Masjid",
        "Maskapai Saudia",
        "Visa & Tiket Pesawat PP",
        "Makan 3x Sehari",
        "Muthowif & Manasik Umroh",
        "Air Zamzam, Perlengkapan & Asuransi"
      ]
    },
    {
      id: "umroh-plus-thaif",
      category: "plus",
      categoryLabel: "Umroh Plus Eropa",
      title: "Umroh Plus Eropa 16 Hari",
      schedule: "Januari 2027",
      price: "Rp 42.950.000",
      priceNote: "DP Rp 5 Juta | Harga Quad",
      badge: "Kuota Terbatas",
      highlights: [
        "Hotel Makkah & Madinah",
        "Maskapai Saudia",
        "Visa & Tiket Pesawat PP",
        "Makan 3x Sehari",
        "Muthowif & Manasik Umroh",
        "Air Zamzam 5 Liter",
        "Perlengkapan & Asuransi"
      ]
    },
    {
      id: "umroh-keluarga-private",
      category: "vip",
      categoryLabel: "Private / Keluarga",
      title: "Umroh Private Keluarga & Grup",
      schedule: "Jadwal Fleksibel",
      price: "Custom Paket",
      priceNote: "Bebas atur tanggal & pilihan hotel bintang 5",
      badge: "Eksklusif",
      highlights: [
        "Cocok untuk Keluarga Besar, Lansia & Komunitas",
        "Pendampingan Khusus & Transportasi Privat",
        "Hotel Ring 1 Halaman Masjidil Haram & Nabawi",
        "Konsultasi Rencana Perjalanan Personal"
      ]
    }
  ],

  trustPoints: [
    {
      icon: "shield",
      title: "Izin Resmi PPIU",
      description: "Terdaftar resmi di Kemenag RI dengan Akreditasi A."
    },
    {
      icon: "receipt",
      title: "Biaya Transparan",
      description: "Rincian paket jelas sejak awal tanpa biaya tersembunyi."
    },
    {
      icon: "compass",
      title: "Sesuai Sunnah",
      description: "Manasik intensif & muthawwif berpengalaman."
    },
    {
      icon: "map",
      title: "Kantor Resmi Jelas",
      description: "Mudah dikunjungi langsung di Ciruas, Serang."
    }
  ],

  faqs: [
    {
      question: "Apakah Arruh Travel sudah memiliki izin resmi Kemenag?",
      answer:
        "Ya. Arruh Travel beroperasi di bawah PT. Arraudhah Utama Haramain sebagai Penyelenggara Perjalanan Ibadah Umrah (PPIU) yang memiliki izin resmi Kementerian Agama Republik Indonesia dengan Nomor Izin PPIU: 02200033125130002."
    },
    {
      question: "Bagaimana cara mendaftar dan berapa uang muka (DP) awal?",
      answer:
        "Anda cukup mengisi form konsultasi atau chat Admin WhatsApp kami. Tim kami akan mengecek ketersediaan seat, mengirimkan rincian akad & jadwal, lalu membantu proses booking seat secara transparan."
    },
    {
      question: "Bagaimana jika belum memiliki paspor atau masih awam soal ibadah?",
      answer:
        "Tenang, tim administrasi kami siap memandu pengurusan surat rekomendasi paspor dan dokumen perjalanan. Sebelum berangkat, seluruh jamaah wajib mengikuti bimbingan manasik agar ibadah lebih khusyuk dan paham."
    },
    {
      question: "Apakah bisa mendaftar dari luar Serang atau Banten?",
      answer:
        "Tentu bisa. Selain melayani konsultasi tatap muka di kantor Ciruas, kami juga melayani pendaftaran dan bimbingan online bagi jamaah dari Jabodetabek maupun berbagai daerah di Indonesia."
    }
  ]
};
