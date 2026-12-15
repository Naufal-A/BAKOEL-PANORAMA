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
 * Mengambil daftar Menu Mingguan (Senin–Sabtu).
 * Nantinya diganti dengan pembacaan tab "Menu Mingguan" di Google Sheets.
 */
export async function getMenu(): Promise<Menu[]> {
  return MOCK_MENU;
}

/**
 * Mengambil daftar Paket yang aktif.
 * Nantinya diganti dengan pembacaan tab "Paket" di Google Sheets.
 */
export async function getPaket(): Promise<Paket[]> {
  return MOCK_PAKET.filter((paket) => paket.aktif);
}

/**
 * Mengambil daftar Zona pengantaran dan ongkir flat.
 * Nantinya diganti dengan pembacaan tab "Zona" di Google Sheets.
 */
export async function getZona(): Promise<Zona[]> {
  return MOCK_ZONA;
}

/**
 * Mengambil daftar tanggal Libur operasional.
 * Nantinya diganti dengan pembacaan tab "Libur" di Google Sheets.
 */
export async function getLibur(): Promise<Libur[]> {
  return MOCK_LIBUR;
}

/**
 * Mengambil Konfigurasi (cut-off, WA admin, rekening, QRIS).
 * Nantinya diganti dengan pembacaan tab "Konfigurasi" di Google Sheets.
 */
export async function getKonfigurasi(): Promise<Konfigurasi> {
  return MOCK_KONFIGURASI;
}

/**
 * Mengambil daftar Pesanan.
 * Nantinya diganti dengan pembacaan tab "Pesanan" di Google Sheets.
 */
export async function getPesanan(): Promise<Pesanan[]> {
  return MOCK_PESANAN;
}
