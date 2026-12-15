import type {
  HariOperasional,
  Konfigurasi,
  Libur,
  Menu,
  Paket,
  Pesanan,
  Zona,
} from "@/types";

export const HARI_OPERASIONAL: HariOperasional[] = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

export const MOCK_KONFIGURASI: Konfigurasi = {
  namaUsaha: "Bakoel",
  tagline: "Hangatnya Sajian Rumahan",
  deskripsi:
    "Katering rumahan harian dengan bahan pasar segar setiap pagi, tanpa pengawet, dan diantar hangat ke rumah maupun kantor Anda.",
  nomorWhatsApp: "6281234567890",
  pesanDefaultWhatsApp:
    "Halo Bakoel, saya ingin bertanya atau memesan katering rumahan.",
  jamOperasional: "Senin – Sabtu, 08.00 – 17.00 WIB",
  batasOrderHarian: "Pemesanan harian maksimal pukul 09.00 WIB (untuk pengantaran makan siang).",
  alamat: "Jl. Kuliner Hangat No. 12, Kemang, Jakarta Selatan",
  email: "halo@bakoel.id",
  instagram: "@bakoel.rumahan",
  infoPengiriman:
    "Pengantaran makan siang dilakukan pukul 11.00 – 12.30 WIB. Pengiriman menggunakan kurir internal agar makanan tetap hangat.",
};

export const MOCK_MENU: Menu[] = [
  // Senin
  {
    id: "menu-sen-1",
    hari: "Senin",
    nama: "Ayam Bakar Madu Rempah",
    deskripsi:
      "Ayam kampung ungkep bumbu rempah dibakar dengan olesan madu murni, disajikan bersama sambal terasi segar dan lalapan.",
    kategori: "Lauk Utama",
    harga: 32000,
    fotoUrl: "",
    tersedia: true,
    unggulan: true,
    label: "Favorit",
  },
  {
    id: "menu-sen-2",
    hari: "Senin",
    nama: "Sayur Asem Jakarta & Tempe Bacem",
    deskripsi:
      "Kuah asem segar dengan jagung manis, melinjo, labu siam, dan kacang panjang, lengkap dengan tempe bacem manis gurih.",
    kategori: "Sayur & Tumisan",
    harga: 22000,
    fotoUrl: "",
    tersedia: true,
  },
  {
    id: "menu-sen-3",
    hari: "Senin",
    nama: "Paket Rantang Senin Komplit",
    deskripsi:
      "Nasi putih pulen, Ayam Bakar Madu, Sayur Asem, Tempe Bacem, sambal terasi, dan buah potong segar.",
    kategori: "Paket Rantang",
    harga: 38000,
    fotoUrl: "",
    tersedia: true,
    unggulan: true,
  },

  // Selasa
  {
    id: "menu-sel-1",
    hari: "Selasa",
    nama: "Empal Gepuk Daging Sapi",
    deskripsi:
      "Daging sapi has dalam empuk dimasak santan ketumbar dan gula merah, digoreng sebentar hingga harum dengan taburan bawang goreng.",
    kategori: "Lauk Utama",
    harga: 36000,
    fotoUrl: "",
    tersedia: true,
    unggulan: true,
    label: "Best Seller",
  },
  {
    id: "menu-sel-2",
    hari: "Selasa",
    nama: "Tumis Buncis Putren Udang",
    deskripsi:
      "Buncis muda dan jagung putren renyah ditumis bersama udang kupas segar dengan bawang putih dan saus tiram.",
    kategori: "Sayur & Tumisan",
    harga: 24000,
    fotoUrl: "",
    tersedia: true,
  },
  {
    id: "menu-sel-3",
    hari: "Selasa",
    nama: "Perkedel Kentang Daging",
    deskripsi:
      "Dua buah perkedel kentang lembut berisi daging sapi cincang dan seledri, digoreng keemasan.",
    kategori: "Pelengkap",
    harga: 14000,
    fotoUrl: "",
    tersedia: true,
  },

  // Rabu
  {
    id: "menu-rab-1",
    hari: "Rabu",
    nama: "Ikan Pesmol Bumbu Kuning",
    deskripsi:
      "Fillet ikan nila segar digoreng garing lalu disiram bumbu kuning kemiri, kunyit, tomat hijau, dan cabai rawit utuh.",
    kategori: "Lauk Utama",
    harga: 33000,
    fotoUrl: "",
    tersedia: true,
    unggulan: true,
  },
  {
    id: "menu-rab-2",
    hari: "Rabu",
    nama: "Capcay Kuah Bakso Rumahan",
    deskripsi:
      "Aneka sayuran segar (wortel, kembang kol, sawi hijau, kapri) dengan bakso sapi dan kaldu ayam bening hangat.",
    kategori: "Sayur & Tumisan",
    harga: 25000,
    fotoUrl: "",
    tersedia: true,
  },
  {
    id: "menu-rab-3",
    hari: "Rabu",
    nama: "Paket Rantang Rabu Hemat",
    deskripsi:
      "Nasi hangat, Ikan Pesmol Bumbu Kuning, Capcay Kuah, kerupuk udang, dan sambal bajak.",
    kategori: "Paket Rantang",
    harga: 37000,
    fotoUrl: "",
    tersedia: true,
  },

  // Kamis
  {
    id: "menu-kam-1",
    hari: "Kamis",
    nama: "Rendang Daging Padang Rumahan",
    deskripsi:
      "Daging sapi pilihan dimasak perlahan selama 4 jam dengan santan kelapa murni dan bumbu rendang otentik hingga meresap.",
    kategori: "Lauk Utama",
    harga: 38000,
    fotoUrl: "",
    tersedia: true,
    unggulan: true,
    label: "Spesial Kamis",
  },
  {
    id: "menu-kam-2",
    hari: "Kamis",
    nama: "Gulai Daun Singkong & Teri",
    deskripsi:
      "Daun singkong muda empuk berkuah santan ringan dengan taburan teri Medan goreng renyah.",
    kategori: "Sayur & Tumisan",
    harga: 22000,
    fotoUrl: "",
    tersedia: true,
  },
  {
    id: "menu-kam-3",
    hari: "Kamis",
    nama: "Telur Balado Padang",
    deskripsi:
      "Dua butir telur ayam rebus goreng disajikan dengan sambal balado merah segar yang tidak terlalu pedas.",
    kategori: "Pelengkap",
    harga: 16000,
    fotoUrl: "",
    tersedia: true,
  },

  // Jumat
  {
    id: "menu-jum-1",
    hari: "Jumat",
    nama: "Soto Ayam Lamongan Koya",
    deskripsi:
      "Soto ayam kampung berkuah kuning gurih, lengkap dengan suwiran ayam, soun, kol, telur rebus, dan bubuk koya kerupuk udang.",
    kategori: "Lauk Utama",
    harga: 30000,
    fotoUrl: "",
    tersedia: true,
    unggulan: true,
    label: "Favorit",
  },
  {
    id: "menu-jum-2",
    hari: "Jumat",
    nama: "Tahu Gejrot & Tempe Mendoan",
    deskripsi:
      "Tempe mendoan hangat berbumbu ketumbar dengan sambal kecap rawit dan tahu goreng renyah.",
    kategori: "Pelengkap",
    harga: 18000,
    fotoUrl: "",
    tersedia: true,
  },
  {
    id: "menu-jum-3",
    hari: "Jumat",
    nama: "Paket Rantang Jumat Berkah",
    deskripsi:
      "Nasi putih, Soto Ayam Lamongan, Tempe Mendoan, perkedel, sambal soto, dan jeruk nipis.",
    kategori: "Paket Rantang",
    harga: 36000,
    fotoUrl: "",
    tersedia: true,
  },

  // Sabtu
  {
    id: "menu-sab-1",
    hari: "Sabtu",
    nama: "Nasi Liwet Teri & Ayam Suwir",
    deskripsi:
      "Nasi liwet gurih dimasak dengan santan, serai, daun salam, dan teri Medan, disajikan dengan ayam suwir kemangi.",
    kategori: "Paket Rantang",
    harga: 39000,
    fotoUrl: "",
    tersedia: true,
    unggulan: true,
    label: "Spesial Akhir Pekan",
  },
  {
    id: "menu-sab-2",
    hari: "Sabtu",
    nama: "Oseng Mercon Kikil & Tahu",
    deskripsi:
      "Kikil sapi empuk dan tahu putih ditumis dengan cabai rawit merah, bawang merah, dan kecap manis.",
    kategori: "Lauk Utama",
    harga: 31000,
    fotoUrl: "",
    tersedia: true,
  },
  {
    id: "menu-sab-3",
    hari: "Sabtu",
    nama: "Sayur Lodeh Labu Siam",
    deskripsi:
      "Sayur lodeh rumahan dengan labu siam, terong ungu, kacang panjang, dan tempe semangit dalam kuah santan ringan.",
    kategori: "Sayur & Tumisan",
    harga: 21000,
    fotoUrl: "",
    tersedia: false,
  },
];

export const MOCK_PAKET: Paket[] = [
  {
    id: "paket-harian",
    nama: "Paket Harian Coba Dulu",
    tipe: "harian",
    deskripsi:
      "Cocok untuk Anda yang ingin mencicipi masakan rumahan Bakoel tanpa komitmen langganan.",
    harga: 38000,
    durasiHari: 1,
    jumlahPorsi: 1,
    fitur: [
      "1 porsi makan siang lengkap (Nasi, Lauk Utama, Sayur, Pelengkap)",
      "Bebas pilih menu sesuai jadwal hari berjalan",
      "Dikemas rapi dalam kotak food-grade tahan panas",
      "Pesan sebelum pukul 09.00 WIB untuk antar hari yang sama",
    ],
    fotoUrl: "",
    populer: false,
    tersedia: true,
  },
  {
    id: "paket-mingguan",
    nama: "Paket Mingguan Praktis",
    tipe: "mingguan",
    deskripsi:
      "Pilihan paling favorit untuk pekerja dan keluarga kecil selama 6 hari kerja (Senin–Sabtu).",
    harga: 210000,
    durasiHari: 6,
    jumlahPorsi: 6,
    fitur: [
      "6 porsi makan siang untuk Senin – Sabtu (Rp35.000/porsi)",
      "Hemat Rp18.000 dibanding pesan harian",
      "Bisa jeda/skip maksimal 1 hari dengan konfirmasi H-1",
      "Prioritas pengiriman jam 11.00 – 12.00 WIB",
    ],
    fotoUrl: "",
    populer: true,
    tersedia: true,
  },
  {
    id: "paket-bulanan",
    nama: "Paket Bulanan Keluarga",
    tipe: "bulanan",
    deskripsi:
      "Solusi makan siang rumahan sebulan penuh dengan harga paling hemat dan fleksibilitas jadwal.",
    harga: 816000,
    durasiHari: 24,
    jumlahPorsi: 24,
    fitur: [
      "24 porsi makan siang untuk 4 minggu (Rp34.000/porsi)",
      "Hemat hingga Rp96.000 per bulan",
      "Gratis ongkir khusus Zona 1 & potongan ongkir Zona 2",
      "Bebas atur jadwal jeda/libur pribadi dengan info H-1",
    ],
    fotoUrl: "",
    populer: false,
    tersedia: true,
  },
];

export const MOCK_ZONA: Zona[] = [
  {
    id: "zona-1",
    nama: "Zona 1 — Dekat Dapur",
    area: ["Kemang", "Bangka", "Cipete", "Mampang Prapatan", "Tendean"],
    ongkir: 8000,
    estimasiWaktu: "11.00 – 11.45 WIB",
    minimalOrder: 1,
    aktif: true,
  },
  {
    id: "zona-2",
    nama: "Zona 2 — Jakarta Selatan Tengah",
    area: ["Kebayoran Baru", "Senopati", "SCBD", "Kuningan", "Pancoran", "Pejaten"],
    ongkir: 14000,
    estimasiWaktu: "11.30 – 12.15 WIB",
    minimalOrder: 1,
    aktif: true,
  },
  {
    id: "zona-3",
    nama: "Zona 3 — Area Sekitar",
    area: ["Tebet", "Cilandak", "Fatmawati", "Pondok Indah", "Sudirman"],
    ongkir: 20000,
    estimasiWaktu: "11.45 – 12.30 WIB",
    minimalOrder: 2,
    aktif: true,
  },
];

export const MOCK_LIBUR: Libur[] = [
  {
    id: "libur-1",
    tanggal: "2026-12-25",
    keterangan: "Hari Raya Natal — Dapur libur, pengantaran kembali normal 26 Desember.",
    aktif: true,
  },
  {
    id: "libur-2",
    tanggal: "2027-01-01",
    keterangan: "Tahun Baru Masehi — Libur operasional penuh.",
    aktif: true,
  },
  {
    id: "libur-3",
    tanggal: "2027-01-18",
    keterangan: "Perawatan Rutin Dapur Bakoel — Tidak ada pengiriman makan siang.",
    aktif: true,
  },
];

export const MOCK_PESANAN: Pesanan[] = [
  {
    id: "ORD-20261215-001",
    tanggalPesan: "2026-12-15",
    tanggalMulai: "2026-12-16",
    namaPelanggan: "Rina Wulandari",
    nomorWhatsApp: "628119876543",
    alamat: "Jl. Kemang Timur No. 45, Jakarta Selatan",
    zonaId: "zona-1",
    paketId: "paket-mingguan",
    menuIds: ["menu-sel-1", "menu-rab-1"],
    jumlahPorsi: 6,
    catatan: "Tidak pakai sambal terasi untuk hari Senin.",
    totalHarga: 218000,
    status: "dikonfirmasi",
  },
];
