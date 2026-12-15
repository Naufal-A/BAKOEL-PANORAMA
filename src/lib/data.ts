import { unstable_cache } from "next/cache";
import {
  getKonfigurasi as fetchKonfigurasiFromSheets,
  getLibur as fetchLiburFromSheets,
  getMenu as fetchMenuFromSheets,
  getPaket as fetchPaketFromSheets,
  getZona as fetchZonaFromSheets,
  isGoogleSheetsConfigured,
} from "@/lib/google";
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

export const SHEETS_REVALIDATE_SECONDS = 300; // 5 menit

async function fetchWithSheetsFallback<T>(
  cacheKey: string,
  fetcher: () => Promise<T>,
  fallback: T,
): Promise<T> {
  if (!isGoogleSheetsConfigured()) {
    return fallback;
  }

  try {
    const cachedFetch = unstable_cache(fetcher, [cacheKey], {
      revalidate: SHEETS_REVALIDATE_SECONDS,
      tags: [cacheKey],
    });
    return await cachedFetch();
  } catch (error) {
    console.warn(
      `[sheets] Gagal membaca "${cacheKey}", menggunakan data mock sebagai fallback:`,
      error,
    );
    return fallback;
  }
}

/**
 * Mengambil daftar Menu Mingguan (Senin–Sabtu) dari Google Sheets,
 * atau fallback ke data mock jika env belum diisi.
 */
export async function getMenu(): Promise<Menu[]> {
  return fetchWithSheetsFallback(
    "sheets-menu-mingguan",
    fetchMenuFromSheets,
    MOCK_MENU,
  );
}

/**
 * Mengambil daftar Paket yang aktif dari Google Sheets,
 * atau fallback ke data mock jika env belum diisi.
 */
export async function getPaket(): Promise<Paket[]> {
  return fetchWithSheetsFallback(
    "sheets-paket",
    fetchPaketFromSheets,
    MOCK_PAKET.filter((paket) => paket.aktif),
  );
}

/**
 * Mengambil daftar Zona pengantaran dan ongkir flat dari Google Sheets,
 * atau fallback ke data mock jika env belum diisi.
 */
export async function getZona(): Promise<Zona[]> {
  return fetchWithSheetsFallback("sheets-zona", fetchZonaFromSheets, MOCK_ZONA);
}

/**
 * Mengambil daftar tanggal Libur operasional dari Google Sheets,
 * atau fallback ke data mock jika env belum diisi.
 */
export async function getLibur(): Promise<Libur[]> {
  return fetchWithSheetsFallback(
    "sheets-libur",
    fetchLiburFromSheets,
    MOCK_LIBUR,
  );
}

/**
 * Mengambil Konfigurasi (cut-off, WA admin, rekening, QRIS) dari Google Sheets,
 * atau fallback ke data mock jika env belum diisi.
 */
export async function getKonfigurasi(): Promise<Konfigurasi> {
  return fetchWithSheetsFallback(
    "sheets-konfigurasi",
    fetchKonfigurasiFromSheets,
    MOCK_KONFIGURASI,
  );
}

/**
 * Mengambil daftar Pesanan (masih menggunakan data mock).
 */
export async function getPesanan(): Promise<Pesanan[]> {
  return MOCK_PESANAN;
}
