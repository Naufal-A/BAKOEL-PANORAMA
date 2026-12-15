export interface NavItem {
  label: string;
  href: string;
}

export interface WhatsAppConfig {
  phoneNumber: string;
  defaultMessage: string;
  label: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  navItems: NavItem[];
  whatsapp: WhatsAppConfig;
  contact: {
    address: string;
    hours: string;
    phoneDisplay: string;
    email: string;
  };
}

export interface GoogleEnvConfig {
  serviceAccountEmail: string;
  privateKey: string;
  sheetId: string;
  driveFolderId: string;
}

export type HariOperasional =
  | "Senin"
  | "Selasa"
  | "Rabu"
  | "Kamis"
  | "Jumat"
  | "Sabtu";

export type KategoriMenu =
  | "Lauk Utama"
  | "Sayur & Tumisan"
  | "Paket Rantang"
  | "Pelengkap";

export interface Menu {
  id: string;
  hari: HariOperasional;
  nama: string;
  deskripsi: string;
  kategori: KategoriMenu;
  harga: number;
  fotoUrl: string;
  tersedia: boolean;
  unggulan?: boolean;
  label?: string;
}

export type TipePaket = "harian" | "mingguan" | "bulanan";

export interface Paket {
  id: string;
  nama: string;
  tipe: TipePaket;
  deskripsi: string;
  harga: number;
  durasiHari: number;
  jumlahPorsi: number;
  fitur: string[];
  fotoUrl: string;
  populer?: boolean;
  tersedia: boolean;
}

export interface Zona {
  id: string;
  nama: string;
  area: string[];
  ongkir: number;
  estimasiWaktu: string;
  minimalOrder: number;
  aktif: boolean;
}

export interface Libur {
  id: string;
  tanggal: string; // Format YYYY-MM-DD
  keterangan: string;
  aktif: boolean;
}

export interface Konfigurasi {
  namaUsaha: string;
  tagline: string;
  deskripsi: string;
  nomorWhatsApp: string;
  pesanDefaultWhatsApp: string;
  jamOperasional: string;
  batasOrderHarian: string;
  alamat: string;
  email: string;
  instagram: string;
  infoPengiriman: string;
}

export type StatusPesanan =
  | "baru"
  | "dikonfirmasi"
  | "diproses"
  | "selesai"
  | "dibatalkan";

export interface Pesanan {
  id: string;
  tanggalPesan: string; // Format ISO YYYY-MM-DD
  tanggalMulai: string; // Format ISO YYYY-MM-DD
  namaPelanggan: string;
  nomorWhatsApp: string;
  alamat: string;
  zonaId: string;
  paketId: string;
  menuIds: string[];
  jumlahPorsi: number;
  catatan?: string;
  totalHarga: number;
  status: StatusPesanan;
}
