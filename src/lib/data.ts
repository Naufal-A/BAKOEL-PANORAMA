import {
  MOCK_KONFIGURASI,
  MOCK_LIBUR,
  MOCK_MENU,
  MOCK_PAKET,
  MOCK_PESANAN,
  MOCK_ZONA,
} from "@/lib/mock-data";
import type {
  Konfigurasi,
  Libur,
  Menu,
  Paket,
  Pesanan,
  Zona,
} from "@/types";

/**
 * Mengambil daftar menu harian (Senin–Sabtu).
 * Saat integrasi Google Sheets siap, cukup ganti implementasi fungsi ini.
 */
export async function getMenu(): Promise<Menu[]> {
  return MOCK_MENU;
}

/**
 * Mengambil daftar paket katering (harian, mingguan, bulanan).
 * Saat integrasi Google Sheets siap, cukup ganti implementasi fungsi ini.
 */
export async function getPaket(): Promise<Paket[]> {
  return MOCK_PAKET;
}

/**
 * Mengambil daftar zona pengantaran beserta ongkir.
 * Saat integrasi Google Sheets siap, cukup ganti implementasi fungsi ini.
 */
export async function getZona(): Promise<Zona[]> {
  return MOCK_ZONA.filter((zona) => zona.aktif);
}

/**
 * Mengambil daftar tanggal libur operasional.
 * Saat integrasi Google Sheets siap, cukup ganti implementasi fungsi ini.
 */
export async function getLibur(): Promise<Libur[]> {
  return MOCK_LIBUR.filter((libur) => libur.aktif);
}

/**
 * Mengambil konfigurasi umum usaha Bakoel.
 * Saat integrasi Google Sheets siap, cukup ganti implementasi fungsi ini.
 */
export async function getKonfigurasi(): Promise<Konfigurasi> {
  return MOCK_KONFIGURASI;
}

/**
 * Mengambil daftar pesanan (untuk kebutuhan admin / sinkronisasi sheet).
 * Saat integrasi Google Sheets siap, cukup ganti implementasi fungsi ini.
 */
export async function getPesanan(): Promise<Pesanan[]> {
  return MOCK_PESANAN;
}
