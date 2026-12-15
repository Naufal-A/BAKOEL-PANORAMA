import type { Konfigurasi, Libur, Paket, Zona } from "@/types";

export const MAX_BUKTI_BAYAR_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_FILE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".pdf"] as const;

export const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "application/pdf",
] as const;

export const MAX_PORSI = 100;
export const MIN_PORSI = 1;

export interface OrderInput {
  nama: string;
  no_wa: string;
  id_paket: string;
  tanggal_mulai: string;
  jumlah_porsi: number;
  catatan_alergi: string;
  alamat: string;
  id_zona: string;
  setuju_privasi: boolean;
  honeypot?: string;
}

export interface OrderValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  firstError?: string;
}

/**
 * Menghitung total pembayaran: (harga paket * jumlah porsi) + ongkir zona.
 */
export function calculateOrderTotal(
  hargaPaket: number,
  jumlahPorsi: number,
  ongkirZona: number,
): number {
  return hargaPaket * jumlahPorsi + ongkirZona;
}

/**
 * Mengambil tanggal hari ini di zona waktu WIB (Asia/Jakarta) dalam format YYYY-MM-DD.
 */
export function getTodayWIB(now: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(now);
}

/**
 * Memeriksa apakah tanggal YYYY-MM-DD valid secara kalender.
 */
export function isValidIsoDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
}

/**
 * Memeriksa apakah tanggal YYYY-MM-DD jatuh pada hari Minggu.
 */
export function isSunday(dateStr: string): boolean {
  if (!isValidIsoDate(dateStr)) return false;
  const date = new Date(`${dateStr}T12:00:00Z`);
  return date.getUTCDay() === 0;
}

/**
 * Memvalidasi tanggal mulai terhadap hari operasional (Senin-Sabtu),
 * daftar libur, dan aturan cut-off (default H-1 pukul 17:00 WIB).
 */
export function validateTanggalMulai(
  tanggalMulai: string,
  konfigurasi: Konfigurasi,
  liburList: Libur[],
  now: Date = new Date(),
): string | null {
  const trimmed = tanggalMulai.trim();
  if (!trimmed) {
    return "Tanggal mulai wajib dipilih.";
  }

  if (!isValidIsoDate(trimmed)) {
    return "Format tanggal mulai tidak valid (gunakan YYYY-MM-DD).";
  }

  if (isSunday(trimmed)) {
    return "Layanan katering hanya tersedia Senin–Sabtu (hari Minggu libur).";
  }

  const liburMatch = liburList.find((item) => item.tanggal === trimmed);
  if (liburMatch) {
    return liburMatch.keterangan
      ? `Tanggal ${trimmed} adalah hari libur: ${liburMatch.keterangan}`
      : `Tanggal ${trimmed} adalah hari libur operasional dan tidak dapat dipilih.`;
  }

  // Hitung batas waktu cut-off dalam WIB (+07:00)
  const [cutHourRaw, cutMinRaw] = (konfigurasi.cut_off_jam || "17:00")
    .split(":")
    .map((part) => Number.parseInt(part, 10));
  const cutHour = Number.isFinite(cutHourRaw) ? cutHourRaw : 17;
  const cutMin = Number.isFinite(cutMinRaw) ? cutMinRaw : 0;
  const daysBefore = Number.isFinite(konfigurasi.cut_off_hari_sebelum)
    ? Math.max(0, konfigurasi.cut_off_hari_sebelum)
    : 1;

  const [y, m, d] = trimmed.split("-").map(Number);
  // Buat waktu mulai pada pukul 00:00 WIB untuk tanggal_mulai, lalu mundur daysBefore hari
  const startMidnightUtcMs = Date.UTC(y, m - 1, d, 0, 0, 0) - 7 * 60 * 60 * 1000;
  const cutoffDateUtcMs =
    startMidnightUtcMs -
    daysBefore * 24 * 60 * 60 * 1000 +
    (cutHour * 60 + cutMin) * 60 * 1000;

  if (now.getTime() > cutoffDateUtcMs) {
    const jamStr = `${String(cutHour).padStart(2, "0")}:${String(cutMin).padStart(2, "0")}`;
    return `Batas pemesanan untuk tanggal ${trimmed} sudah lewat (maksimal H-${daysBefore} pukul ${jamStr} WIB). Silakan pilih tanggal berikutnya.`;
  }

  return null;
}

/**
 * Normalisasi dan validasi nomor WhatsApp Indonesia.
 */
export function normalizeWhatsAppNumber(raw: string): string {
  return raw.replace(/[^\d+]/g, "").trim();
}

export function isValidWhatsAppNumber(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

/**
 * Validasi file bukti bayar berdasarkan ekstensi, MIME type, dan ukuran maksimal 5 MB.
 */
export function validateBuktiBayarFile(
  file: { name: string; type: string; size: number } | null | undefined,
): string | null {
  if (!file || file.size === 0) {
    return "Bukti pembayaran wajib diunggah.";
  }

  if (file.size > MAX_BUKTI_BAYAR_BYTES) {
    return "Ukuran file bukti pembayaran maksimal 5 MB.";
  }

  const lowerName = file.name.toLowerCase();
  const hasValidExtension = ALLOWED_FILE_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext),
  );
  if (!hasValidExtension) {
    return "Ekstensi file tidak didukung. Gunakan JPG, JPEG, PNG, atau PDF.";
  }

  const lowerType = (file.type || "").toLowerCase().trim();
  const hasValidMime = ALLOWED_MIME_TYPES.includes(
    lowerType as (typeof ALLOWED_MIME_TYPES)[number],
  );
  if (!hasValidMime) {
    return "Tipe file (MIME) tidak valid. Hanya JPG, PNG, atau PDF yang diizinkan.";
  }

  return null;
}

/**
 * Validasi lengkap seluruh field formulir pemesanan.
 */
export function validateOrderInput(
  input: OrderInput,
  context: {
    pakets: Paket[];
    zonas: Zona[];
    liburList: Libur[];
    konfigurasi: Konfigurasi;
    now?: Date;
  },
): OrderValidationResult {
  const errors: Record<string, string> = {};

  if (input.honeypot && input.honeypot.trim().length > 0) {
    errors.honeypot = "Permintaan ditolak.";
    return {
      valid: false,
      errors,
      firstError: errors.honeypot,
    };
  }

  const nama = input.nama.trim();
  if (nama.length < 2) {
    errors.nama = "Nama lengkap minimal 2 karakter.";
  } else if (nama.length > 100) {
    errors.nama = "Nama lengkap maksimal 100 karakter.";
  }

  if (!input.no_wa.trim()) {
    errors.no_wa = "Nomor WhatsApp wajib diisi.";
  } else if (!isValidWhatsAppNumber(input.no_wa)) {
    errors.no_wa = "Nomor WhatsApp tidak valid (contoh: 081234567890).";
  }

  const selectedPaket = context.pakets.find(
    (p) => p.id_paket === input.id_paket && p.aktif,
  );
  if (!selectedPaket) {
    errors.id_paket = "Paket yang dipilih tidak tersedia atau tidak aktif.";
  }

  const tanggalError = validateTanggalMulai(
    input.tanggal_mulai,
    context.konfigurasi,
    context.liburList,
    context.now,
  );
  if (tanggalError) {
    errors.tanggal_mulai = tanggalError;
  }

  if (
    !Number.isInteger(input.jumlah_porsi) ||
    input.jumlah_porsi < MIN_PORSI ||
    input.jumlah_porsi > MAX_PORSI
  ) {
    errors.jumlah_porsi = `Jumlah porsi harus antara ${MIN_PORSI} sampai ${MAX_PORSI}.`;
  }

  if (input.catatan_alergi.trim().length > 300) {
    errors.catatan_alergi = "Catatan alergi maksimal 300 karakter.";
  }

  const alamat = input.alamat.trim();
  if (alamat.length < 10) {
    errors.alamat = "Alamat pengantaran minimal 10 karakter agar kurir mudah menemukan lokasi.";
  } else if (alamat.length > 500) {
    errors.alamat = "Alamat pengantaran maksimal 500 karakter.";
  }

  const selectedZona = context.zonas.find((z) => z.id_zona === input.id_zona);
  if (!selectedZona) {
    errors.id_zona = "Zona pengantaran yang dipilih tidak valid.";
  }

  if (!input.setuju_privasi) {
    errors.setuju_privasi =
      "Anda harus menyetujui kebijakan privasi sebelum mengirim pesanan.";
  }

  const firstError = Object.values(errors)[0];
  return {
    valid: Object.keys(errors).length === 0,
    errors,
    firstError,
  };
}
