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
  cut_off_jam: "17:00",
  cut_off_hari_sebelum: 1,
  nomor_wa_admin: "6281234567890",
  info_rekening: "BCA 1234567890 a.n. Bakoel Panorama / Mandiri 0987654321 a.n. Bakoel Panorama",
  url_qris: "",
};

export const MOCK_MENU: Menu[] = [
  // Senin
  {
    hari: "Senin",
    tanggal: "2026-12-21",
    nama_menu: "Ayam Bakar Madu & Sayur Asem",
    deskripsi:
      "Nasi putih pulen, ayam ungkep bakar oles madu, sayur asem Jakarta segar, tempe bacem, dan sambal terasi.",
    alergen: "Terasi (udang), kedelai",
    url_foto: "",
  },
  {
    hari: "Senin",
    tanggal: "2026-12-21",
    nama_menu: "Sup Krim Ayam Jagung & Perkedel",
    deskripsi:
      "Pilihan tidak pedas ramah lansia: nasi hangat, sup ayam kampung jagung manis, perkedel kentang, dan buah potong.",
    alergen: "Susu, telur",
    url_foto: "",
  },

  // Selasa
  {
    hari: "Selasa",
    tanggal: "2026-12-22",
    nama_menu: "Empal Gepuk & Tumis Buncis Putren",
    deskripsi:
      "Nasi putih, daging sapi has dalam bumbu ketumbar manis empuk, tumis buncis jagung muda, dan kerupuk udang.",
    alergen: "Udang (kerupuk)",
    url_foto: "",
  },
  {
    hari: "Selasa",
    tanggal: "2026-12-22",
    nama_menu: "Ikan Dori Kukus Jahe & Capcay",
    deskripsi:
      "Menu rendah minyak: nasi putih, fillet dori kukus bumbu jahe kecap asin, serta capcay kuah sayuran segar.",
    alergen: "Ikan, kedelai",
    url_foto: "",
  },

  // Rabu
  {
    hari: "Rabu",
    tanggal: "2026-12-23",
    nama_menu: "Ikan Pesmol Kuning & Tahu Isi",
    deskripsi:
      "Nasi putih, ikan nila goreng siram bumbu pesmol kuning kemiri, tumis kangkung bawang putih, dan tahu isi sayur.",
    alergen: "Ikan, kemiri, kedelai",
    url_foto: "",
  },
  {
    hari: "Rabu",
    tanggal: "2026-12-23",
    nama_menu: "Semur Ayam Kentang Rumahan",
    deskripsi:
      "Nasi putih, semur ayam kecap manis dengan kentang lembut, setup wortel buncis, dan sambal terpisah.",
    alergen: "Kedelai",
    url_foto: "",
  },

  // Kamis
  {
    hari: "Kamis",
    tanggal: "2026-12-24",
    nama_menu: "Rendang Daging & Gulai Daun Singkong",
    deskripsi:
      "Nasi putih, daging sapi rendang empuk bumbu rempah, gulai daun singkong santan ringan, dan telur balado.",
    alergen: "Telur",
    url_foto: "",
  },
  {
    hari: "Kamis",
    tanggal: "2026-12-24",
    nama_menu: "Soto Betawi Ayam Bening",
    deskripsi:
      "Nasi putih, soto ayam kuah bening rempah dengan kentang, tomat segar, emping melinjo, dan jeruk limau.",
    alergen: "Melinjo",
    url_foto: "",
  },

  // Jumat
  {
    hari: "Jumat",
    tanggal: "2026-12-25",
    nama_menu: "Soto Ayam Lamongan & Tempe Mendoan",
    deskripsi:
      "Nasi putih, soto ayam kuning dengan soun, kol, telur rebus, bubuk koya gurih, dan tempe mendoan hangat.",
    alergen: "Telur, udang (koya), kedelai",
    url_foto: "",
  },
  {
    hari: "Jumat",
    tanggal: "2026-12-25",
    nama_menu: "Pepes Ikan Mas & Sayur Lodeh",
    deskripsi:
      "Nasi putih, pepes ikan bumbu kemangi kukus daun pisang, sayur lodeh labu siam, dan tahu goreng.",
    alergen: "Ikan, kedelai",
    url_foto: "",
  },

  // Sabtu
  {
    hari: "Sabtu",
    tanggal: "2026-12-26",
    nama_menu: "Nasi Liwet Teri & Ayam Suwir Kemangi",
    deskripsi:
      "Nasi liwet gurih serai salam, ayam suwir kemangi tidak pedas, orek tempe manis, dan lalapan timun.",
    alergen: "Ikan (teri), kedelai",
    url_foto: "",
  },
  {
    hari: "Sabtu",
    tanggal: "2026-12-26",
    nama_menu: "Rawon Daging Sapi & Telur Asin",
    deskripsi:
      "Nasi putih, rawon daging sapi kuah kluwek hangat, tauge pendek segar, setengah telur asin, dan sambal terasi.",
    alergen: "Telur, terasi",
    url_foto: "",
  },
];

export const MOCK_PAKET: Paket[] = [
  {
    id_paket: "PKT-HARIAN",
    nama_paket: "Paket Harian (1 Hari)",
    deskripsi:
      "Cocok untuk mencoba sajian rumahan Bakoel Panorama atau kebutuhan makan siang mendadak (pesan maksimal H-1 pukul 17.00 WIB).",
    jumlah_hari: 1,
    harga: 35000,
    aktif: true,
  },
  {
    id_paket: "PKT-MINGGUAN",
    nama_paket: "Paket Mingguan (6 Hari)",
    deskripsi:
      "Paket paling populer untuk 1 minggu penuh (Senin–Sabtu). Praktis tanpa perlu pesan ulang setiap hari.",
    jumlah_hari: 6,
    harga: 198000,
    aktif: true,
  },
  {
    id_paket: "PKT-BULANAN",
    nama_paket: "Paket Bulanan (24 Hari)",
    deskripsi:
      "Solusi hemat makan siang keluarga atau kantor selama 4 minggu (Senin–Sabtu). Harga per porsi lebih terjangkau.",
    jumlah_hari: 24,
    harga: 768000,
    aktif: true,
  },
];

export const MOCK_ZONA: Zona[] = [
  {
    id_zona: "ZONA-1",
    nama_zona: "Zona 1 — Sekitar Dapur",
    cakupan_wilayah: "Kemang, Bangka, Cipete, Mampang Prapatan, Tendean",
    ongkir: 8000,
  },
  {
    id_zona: "ZONA-2",
    nama_zona: "Zona 2 — Jakarta Selatan Tengah",
    cakupan_wilayah: "Kebayoran Baru, Senopati, Kuningan, Pancoran, Pejaten",
    ongkir: 14000,
  },
  {
    id_zona: "ZONA-3",
    nama_zona: "Zona 3 — Area Sekitar",
    cakupan_wilayah: "Tebet, Cilandak, Fatmawati, Pondok Indah, Sudirman",
    ongkir: 20000,
  },
];

export const MOCK_LIBUR: Libur[] = [
  {
    tanggal: "2026-12-25",
    keterangan: "Hari Raya Natal — Dapur libur, pengantaran kembali normal 26 Desember.",
  },
  {
    tanggal: "2027-01-01",
    keterangan: "Tahun Baru Masehi — Libur operasional penuh.",
  },
  {
    tanggal: "2027-01-18",
    keterangan: "Perawatan Rutin Dapur Bakoel Panorama — Tidak ada pengiriman.",
  },
];

export const MOCK_PESANAN: Pesanan[] = [
  {
    timestamp: "2026-12-15T08:30:00+07:00",
    nomor_pesanan: "BP-261215-0001",
    nama: "Ibu Siti Rahmawati",
    no_wa: "08119876543",
    paket: "Paket Mingguan (6 Hari)",
    tanggal_mulai: "2026-12-16",
    jumlah_porsi: 2,
    catatan_alergi: "Tidak pakai terasi dan tidak pedas",
    alamat: "Jl. Kemang Timur No. 45, Jakarta Selatan",
    zona: "Zona 1 — Sekitar Dapur",
    ongkir: 8000,
    total: 404000, // 198000 * 2 + 8000
    link_bukti_bayar: "",
    status_pembayaran: "Menunggu Verifikasi",
    catatan_admin: "",
  },
];
