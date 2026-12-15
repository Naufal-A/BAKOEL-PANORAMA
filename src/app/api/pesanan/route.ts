import { NextResponse } from "next/server";
import {
  getKonfigurasi,
  getLibur,
  getPaket,
  getZona,
} from "@/lib/data";
import {
  appendPesananRow,
  generateUniqueNomorPesanan,
  isGoogleDriveOAuthConfigured,
  isGoogleSheetsConfigured,
  uploadBuktiBayarToDrive,
} from "@/lib/google";
import {
  calculateOrderTotal,
  normalizeWhatsAppNumber,
  validateBuktiBayarFile,
  validateOrderInput,
} from "@/lib/order-rules";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

function formatWibTimestamp(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}:${get("second")}+07:00`;
}

function buildOrderFileName(nomorPesanan: string, originalName: string): string {
  const dotIndex = originalName.lastIndexOf(".");
  const rawExt = dotIndex >= 0 ? originalName.slice(dotIndex).toLowerCase() : "";
  const rawStem = dotIndex >= 0 ? originalName.slice(0, dotIndex) : originalName;

  const safeStem = rawStem
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

  return safeStem
    ? `${nomorPesanan}-${safeStem}${rawExt}`
    : `${nomorPesanan}-bukti-bayar${rawExt}`;
}

function isInvalidGrantError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;

  const errObj = error as {
    message?: string;
    code?: string | number;
    response?: { data?: { error?: string; error_description?: string } };
  };

  if (errObj.response?.data?.error === "invalid_grant") {
    return true;
  }

  const message = String(errObj.message ?? "").toLowerCase();
  return message.includes("invalid_grant");
}

export async function POST(request: Request) {
  // 1. Rate limit sederhana per IP
  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(`pesanan:${clientIp}`, {
    windowMs: 60 * 1000,
    maxRequests: 5,
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error:
          "Terlalu banyak percobaan pengiriman pesanan. Silakan tunggu sebentar sebelum mencoba lagi.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      },
    );
  }

  // 2. Parse multipart/form-data
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Format data formulir tidak valid (harus multipart/form-data)." },
      { status: 400 },
    );
  }

  const getString = (key: string) => {
    const val = formData.get(key);
    return typeof val === "string" ? val : "";
  };

  const honeypot = getString("website") || getString("honeypot");
  if (honeypot.trim().length > 0) {
    return NextResponse.json(
      { error: "Permintaan ditolak." },
      { status: 400 },
    );
  }

  const jumlahPorsiRaw = getString("jumlah_porsi");
  const jumlahPorsi = Number.parseInt(jumlahPorsiRaw, 10);
  const setujuPrivasiRaw = getString("setuju_privasi").toLowerCase();
  const setujuPrivasi = ["true", "1", "on", "ya"].includes(setujuPrivasiRaw);

  // 3. Ambil data referensi dari Sheets (paket, zona, libur, konfigurasi)
  const [pakets, zonas, liburList, konfigurasi] = await Promise.all([
    getPaket(),
    getZona(),
    getLibur(),
    getKonfigurasi(),
  ]);

  const orderInput = {
    nama: getString("nama"),
    no_wa: getString("no_wa"),
    id_paket: getString("id_paket"),
    tanggal_mulai: getString("tanggal_mulai"),
    jumlah_porsi: Number.isNaN(jumlahPorsi) ? 0 : jumlahPorsi,
    catatan_alergi: getString("catatan_alergi"),
    alamat: getString("alamat"),
    id_zona: getString("id_zona"),
    setuju_privasi: setujuPrivasi,
    honeypot,
  };

  // 4. Validasi ulang semua field dan aturan di order-rules.ts
  const validation = validateOrderInput(orderInput, {
    pakets,
    zonas,
    liburList,
    konfigurasi,
  });

  const fileEntry = formData.get("bukti_bayar");
  const file = fileEntry instanceof File ? fileEntry : null;
  const fileError = validateBuktiBayarFile(file);

  if (!validation.valid || fileError) {
    const errors = { ...validation.errors };
    if (fileError) {
      errors.bukti_bayar = fileError;
    }
    const firstError =
      validation.firstError ?? fileError ?? "Data pesanan tidak valid.";

    return NextResponse.json({ error: firstError, errors }, { status: 400 });
  }

  const selectedPaket = pakets.find(
    (p) => p.id_paket === orderInput.id_paket && p.aktif,
  );
  const selectedZona = zonas.find((z) => z.id_zona === orderInput.id_zona);

  if (!selectedPaket || !selectedZona || !file) {
    return NextResponse.json(
      { error: "Data paket, zona, atau file bukti bayar tidak ditemukan." },
      { status: 400 },
    );
  }

  // 5. Hitung ulang total di server dari data Sheets (abaikan nilai total dari klien)
  const ongkir = selectedZona.ongkir;
  const total = calculateOrderTotal(
    selectedPaket.harga,
    orderInput.jumlah_porsi,
    ongkir,
  );

  // 6. Pastikan integrasi Sheets & Drive OAuth2 tersedia
  if (!isGoogleSheetsConfigured() || !isGoogleDriveOAuthConfigured()) {
    console.error(
      "[api/pesanan] Konfigurasi Google Sheets atau Google Drive OAuth2 belum lengkap.",
    );
    return NextResponse.json(
      {
        error:
          "Layanan penyimpanan pesanan belum dikonfigurasi di server. Silakan hubungi admin melalui WhatsApp.",
      },
      { status: 503 },
    );
  }

  try {
    // 7. Buat nomor pesanan unik BP-YYMMDD-XXXX
    const now = new Date();
    const nomorPesanan = await generateUniqueNomorPesanan(now);

    // 8. Upload bukti bayar ke Google Drive (private, nama memuat nomor pesanan)
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const driveFileName = buildOrderFileName(nomorPesanan, file.name);

    const { webViewLink } = await uploadBuktiBayarToDrive({
      fileName: driveFileName,
      mimeType: file.type,
      buffer,
    });

    // 9. Append satu baris ke tab Pesanan dengan status Menunggu Verifikasi
    await appendPesananRow({
      timestamp: formatWibTimestamp(now),
      nomor_pesanan: nomorPesanan,
      nama: orderInput.nama.trim(),
      no_wa: normalizeWhatsAppNumber(orderInput.no_wa),
      paket: selectedPaket.nama_paket,
      tanggal_mulai: orderInput.tanggal_mulai.trim(),
      jumlah_porsi: orderInput.jumlah_porsi,
      catatan_alergi: orderInput.catatan_alergi.trim(),
      alamat: orderInput.alamat.trim(),
      zona: selectedZona.nama_zona,
      ongkir,
      total,
      link_bukti_bayar: webViewLink,
      status_pembayaran: "Menunggu Verifikasi",
      catatan_admin: "",
    });

    return NextResponse.json({ nomorPesanan }, { status: 201 });
  } catch (error) {
    if (isInvalidGrantError(error)) {
      const errObj = error as {
        message?: string;
        response?: { data?: unknown };
      };
      console.error(
        "[api/pesanan] Google OAuth2 invalid_grant — detail penyebab:",
        {
          message: errObj?.message,
          responseData: errObj?.response?.data,
        },
      );
      return NextResponse.json(
        {
          error:
            "Gagal memproses unggahan bukti pembayaran karena kendala layanan. Silakan coba lagi nanti atau hubungi admin via WhatsApp.",
        },
        { status: 500 },
      );
    }

    console.error("[api/pesanan] Gagal menyimpan pesanan:", error);
    return NextResponse.json(
      {
        error:
          "Terjadi kesalahan saat menyimpan pesanan Anda. Silakan coba lagi beberapa saat.",
      },
      { status: 500 },
    );
  }
}
