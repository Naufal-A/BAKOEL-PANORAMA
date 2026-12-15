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
  oauthClientId: string;
  oauthClientSecret: string;
  oauthRefreshToken: string;
}

export type HariOperasional =
  | "Senin"
  | "Selasa"
  | "Rabu"
  | "Kamis"
  | "Jumat"
  | "Sabtu";

/**
 * Tab Google Sheets: Menu Mingguan
 * Header: hari/tanggal, nama_menu, deskripsi, alergen, url_foto
 */
export interface Menu {
  hari: HariOperasional;
  tanggal: string; // Format YYYY-MM-DD
  nama_menu: string;
  deskripsi: string;
  alergen: string;
  url_foto: string;
}

/**
 * Tab Google Sheets: Paket
 * Header: id_paket, nama_paket, deskripsi, jumlah_hari, harga, aktif
 */
export interface Paket {
  id_paket: string;
  nama_paket: string;
  deskripsi: string;
  jumlah_hari: number;
  harga: number;
  aktif: boolean;
}

/**
 * Tab Google Sheets: Zona
 * Header: id_zona, nama_zona, cakupan_wilayah, ongkir
 */
export interface Zona {
  id_zona: string;
  nama_zona: string;
  cakupan_wilayah: string;
  ongkir: number;
}

/**
 * Tab Google Sheets: Libur
 * Header: tanggal, keterangan
 */
export interface Libur {
  tanggal: string; // Format YYYY-MM-DD
  keterangan: string;
}

/**
 * Tab Google Sheets: Konfigurasi
 * Header: cut_off_jam, cut_off_hari_sebelum, nomor_wa_admin, info_rekening, url_qris
 */
export interface Konfigurasi {
  cut_off_jam: string; // Contoh: "17:00"
  cut_off_hari_sebelum: number; // Contoh: 1 (H-1)
  nomor_wa_admin: string;
  info_rekening: string;
  url_qris: string;
}

export type StatusPembayaran =
  | "Menunggu Verifikasi"
  | "Terverifikasi"
  | "Ditolak"
  | "Dibatalkan";

/**
 * Tab Google Sheets: Pesanan
 * Header: timestamp, nomor_pesanan, nama, no_wa, paket, tanggal_mulai,
 *         jumlah_porsi, catatan_alergi, alamat, zona, ongkir, total,
 *         link_bukti_bayar, status_pembayaran, catatan_admin
 */
export interface Pesanan {
  timestamp: string;
  nomor_pesanan: string; // Format: BP-YYMMDD-XXXX
  nama: string;
  no_wa: string;
  paket: string;
  tanggal_mulai: string; // Format YYYY-MM-DD
  jumlah_porsi: number;
  catatan_alergi: string;
  alamat: string;
  zona: string;
  ongkir: number;
  total: number;
  link_bukti_bayar: string;
  status_pembayaran: StatusPembayaran;
  catatan_admin: string;
}
