import { Readable } from "node:stream";
import { google, type drive_v3, type sheets_v4 } from "googleapis";
import { getGoogleEnvConfig } from "@/lib/env";
import { HARI_OPERASIONAL, MOCK_KONFIGURASI } from "@/lib/mock-data";
import type {
  HariOperasional,
  Konfigurasi,
  Libur,
  Menu,
  Paket,
  Pesanan,
  Zona,
} from "@/types";

const SHEETS_SCOPE = ["https://www.googleapis.com/auth/spreadsheets"];

const HARI_DARI_JS_DAY: Record<number, HariOperasional> = {
  1: "Senin",
  2: "Selasa",
  3: "Rabu",
  4: "Kamis",
  5: "Jumat",
  6: "Sabtu",
};

/**
 * Mengecek apakah konfigurasi env Google Sheets sudah terisi lengkap.
 */
export function isGoogleSheetsConfigured(): boolean {
  const { serviceAccountEmail, privateKey, sheetId } = getGoogleEnvConfig();
  return Boolean(
    serviceAccountEmail.trim() && privateKey.trim() && sheetId.trim(),
  );
}

/**
 * Membuat client Google Sheets API dari service account di environment variable.
 */
export function getSheetsClient(): sheets_v4.Sheets {
  const { serviceAccountEmail, privateKey } = getGoogleEnvConfig();

  if (!serviceAccountEmail.trim() || !privateKey.trim()) {
    throw new Error(
      "Kredensial Google Service Account (GOOGLE_SERVICE_ACCOUNT_EMAIL / GOOGLE_PRIVATE_KEY) belum diatur.",
    );
  }

  const auth = new google.auth.JWT({
    email: serviceAccountEmail,
    key: privateKey,
    scopes: SHEETS_SCOPE,
  });

  return google.sheets({ version: "v4", auth });
}

/**
 * Membaca seluruh baris dari sebuah tab Google Sheets dan memetakannya
 * berdasarkan header di baris pertama (case-insensitive).
 */
async function readSheetRows(
  tabName: string,
): Promise<Record<string, string>[]> {
  const { sheetId } = getGoogleEnvConfig();
  if (!sheetId.trim()) {
    throw new Error("SHEET_ID belum diatur di environment variable.");
  }

  const sheets = getSheetsClient();
  const escapedTab = tabName.replace(/'/g, "''");
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: `'${escapedTab}'`,
    valueRenderOption: "FORMATTED_VALUE",
  });

  const rows = response.data.values ?? [];
  if (rows.length <= 1) {
    return [];
  }

  const headers = rows[0].map((cell) => String(cell ?? "").trim().toLowerCase());

  return rows
    .slice(1)
    .filter((row) => row.some((cell) => String(cell ?? "").trim() !== ""))
    .map((row) => {
      const record: Record<string, string> = {};
      headers.forEach((header, index) => {
        if (header) {
          record[header] = String(row[index] ?? "").trim();
        }
      });
      return record;
    });
}

function parseNumber(value: string | undefined, fallback = 0): number {
  if (!value) return fallback;
  const cleaned = value.replace(/[^\d-]/g, "");
  if (!cleaned) return fallback;
  const parsed = Number.parseInt(cleaned, 10);
  return Number.isNaN(parsed) ? fallback : parsed;
}

function parseBoolean(value: string | undefined): boolean {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return ["true", "1", "ya", "yes", "aktif"].includes(normalized);
}

function normalizeDateString(raw: string): string {
  const isoMatch = raw.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }

  const dmyMatch = raw.match(/(\d{1,2})[/-](\d{1,2})[/-](\d{4})/);
  if (dmyMatch) {
    const [, d, m, y] = dmyMatch;
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }

  return "";
}

function parseHariTanggal(raw: string): {
  hari: HariOperasional | null;
  tanggal: string;
} {
  const lower = raw.toLowerCase();
  const matchedHari =
    HARI_OPERASIONAL.find((h) => lower.includes(h.toLowerCase())) ?? null;

  const tanggal = normalizeDateString(raw);

  if (matchedHari) {
    return { hari: matchedHari, tanggal };
  }

  if (tanggal) {
    const date = new Date(`${tanggal}T12:00:00Z`);
    const hariFromDate = HARI_DARI_JS_DAY[date.getUTCDay()] ?? null;
    return { hari: hariFromDate, tanggal };
  }

  return { hari: null, tanggal: "" };
}

/**
 * Membaca tab "Menu Mingguan" dari Google Sheets.
 * Header: hari/tanggal, nama_menu, deskripsi, alergen, url_foto
 */
export async function getMenu(): Promise<Menu[]> {
  const rows = await readSheetRows("Menu Mingguan");

  return rows
    .map((row): Menu | null => {
      const hariTanggalRaw = row["hari/tanggal"] ?? row["hari"] ?? "";
      const { hari, tanggal } = parseHariTanggal(hariTanggalRaw);
      const namaMenu = row["nama_menu"] ?? "";

      if (!hari || !namaMenu) {
        return null;
      }

      return {
        hari,
        tanggal: tanggal || normalizeDateString(row["tanggal"] ?? ""),
        nama_menu: namaMenu,
        deskripsi: row["deskripsi"] ?? "",
        alergen: row["alergen"] ?? "",
        url_foto: row["url_foto"] ?? "",
      };
    })
    .filter((item): item is Menu => item !== null);
}

/**
 * Membaca tab "Paket" dari Google Sheets.
 * Header: id_paket, nama_paket, deskripsi, jumlah_hari, harga, aktif
 */
export async function getPaket(): Promise<Paket[]> {
  const rows = await readSheetRows("Paket");

  return rows
    .map((row): Paket | null => {
      const idPaket = row["id_paket"] ?? "";
      const namaPaket = row["nama_paket"] ?? "";

      if (!idPaket || !namaPaket) {
        return null;
      }

      return {
        id_paket: idPaket,
        nama_paket: namaPaket,
        deskripsi: row["deskripsi"] ?? "",
        jumlah_hari: parseNumber(row["jumlah_hari"], 1),
        harga: parseNumber(row["harga"], 0),
        aktif: parseBoolean(row["aktif"]),
      };
    })
    .filter((item): item is Paket => item !== null && item.aktif);
}

/**
 * Membaca tab "Zona" dari Google Sheets.
 * Header: id_zona, nama_zona, cakupan_wilayah, ongkir
 */
export async function getZona(): Promise<Zona[]> {
  const rows = await readSheetRows("Zona");

  return rows
    .map((row): Zona | null => {
      const idZona = row["id_zona"] ?? "";
      const namaZona = row["nama_zona"] ?? "";

      if (!idZona || !namaZona) {
        return null;
      }

      return {
        id_zona: idZona,
        nama_zona: namaZona,
        cakupan_wilayah: row["cakupan_wilayah"] ?? "",
        ongkir: parseNumber(row["ongkir"], 0),
      };
    })
    .filter((item): item is Zona => item !== null);
}

/**
 * Membaca tab "Libur" dari Google Sheets.
 * Header: tanggal, keterangan
 */
export async function getLibur(): Promise<Libur[]> {
  const rows = await readSheetRows("Libur");

  return rows
    .map((row): Libur | null => {
      const tanggal = normalizeDateString(row["tanggal"] ?? "");
      if (!tanggal) {
        return null;
      }

      return {
        tanggal,
        keterangan: row["keterangan"] ?? "",
      };
    })
    .filter((item): item is Libur => item !== null);
}

/**
 * Membaca tab "Konfigurasi" dari Google Sheets.
 * Header: cut_off_jam, cut_off_hari_sebelum, nomor_wa_admin, info_rekening, url_qris
 */
export async function getKonfigurasi(): Promise<Konfigurasi> {
  const rows = await readSheetRows("Konfigurasi");
  const row = rows[0];

  if (!row) {
    return MOCK_KONFIGURASI;
  }

  return {
    cut_off_jam: row["cut_off_jam"] || MOCK_KONFIGURASI.cut_off_jam,
    cut_off_hari_sebelum: parseNumber(
      row["cut_off_hari_sebelum"],
      MOCK_KONFIGURASI.cut_off_hari_sebelum,
    ),
    nomor_wa_admin: row["nomor_wa_admin"] || MOCK_KONFIGURASI.nomor_wa_admin,
    info_rekening: row["info_rekening"] || MOCK_KONFIGURASI.info_rekening,
    url_qris: row["url_qris"] ?? MOCK_KONFIGURASI.url_qris,
  };
}

let cachedDriveFolderId = "";

/**
 * Mengecek apakah konfigurasi OAuth2 Google Drive sudah terisi lengkap.
 */
export function isGoogleDriveOAuthConfigured(): boolean {
  const { oauthClientId, oauthClientSecret, oauthRefreshToken } =
    getGoogleEnvConfig();
  return Boolean(
    oauthClientId.trim() &&
      oauthClientSecret.trim() &&
      oauthRefreshToken.trim(),
  );
}

/**
 * Membuat client Google Drive API memakai OAuth2 dengan refresh token (scope: drive.file).
 */
export function getDriveOAuthClient(): drive_v3.Drive {
  const { oauthClientId, oauthClientSecret, oauthRefreshToken } =
    getGoogleEnvConfig();

  if (
    !oauthClientId.trim() ||
    !oauthClientSecret.trim() ||
    !oauthRefreshToken.trim()
  ) {
    throw new Error(
      "Kredensial Google Drive OAuth2 (GOOGLE_OAUTH_CLIENT_ID / GOOGLE_OAUTH_CLIENT_SECRET / GOOGLE_OAUTH_REFRESH_TOKEN) belum diatur.",
    );
  }

  const oauth2Client = new google.auth.OAuth2(
    oauthClientId,
    oauthClientSecret,
  );
  oauth2Client.setCredentials({
    refresh_token: oauthRefreshToken,
  });

  return google.drive({ version: "v3", auth: oauth2Client });
}

/**
 * Mengambil ID folder tujuan dari DRIVE_FOLDER_ID, atau membuat folder
 * "Bukti Bayar Bakoel" saat upload pertama jika DRIVE_FOLDER_ID kosong.
 */
async function ensureDriveFolderId(drive: drive_v3.Drive): Promise<string> {
  const { driveFolderId } = getGoogleEnvConfig();
  if (driveFolderId.trim()) {
    return driveFolderId.trim();
  }

  if (cachedDriveFolderId) {
    return cachedDriveFolderId;
  }

  const folderRes = await drive.files.create({
    requestBody: {
      name: "Bukti Bayar Bakoel",
      mimeType: "application/vnd.google-apps.folder",
    },
    fields: "id, name",
  });

  const newFolderId = folderRes.data.id;
  if (!newFolderId) {
    throw new Error(
      "Gagal membuat folder 'Bukti Bayar Bakoel' di Google Drive.",
    );
  }

  cachedDriveFolderId = newFolderId;

  console.info(
    [
      "================================================================",
      '[Google Drive] Folder "Bukti Bayar Bakoel" berhasil dibuat!',
      `Silakan salin ID folder berikut ke file .env.local Anda:`,
      `DRIVE_FOLDER_ID=${newFolderId}`,
      "================================================================",
    ].join("\n"),
  );

  return newFolderId;
}

/**
 * Mengunggah bukti bayar ke Google Drive (private, tidak dibuat publik)
 * dan mengembalikan webViewLink.
 */
export async function uploadBuktiBayarToDrive(params: {
  fileName: string;
  mimeType: string;
  buffer: Buffer;
}): Promise<{ fileId: string; webViewLink: string }> {
  const drive = getDriveOAuthClient();
  const folderId = await ensureDriveFolderId(drive);

  const response = await drive.files.create({
    requestBody: {
      name: params.fileName,
      parents: [folderId],
    },
    media: {
      mimeType: params.mimeType,
      body: Readable.from(params.buffer),
    },
    fields: "id, webViewLink",
  });

  const fileId = response.data.id;
  if (!fileId) {
    throw new Error("Google Drive tidak mengembalikan ID file.");
  }

  const webViewLink =
    response.data.webViewLink ||
    `https://drive.google.com/file/d/${fileId}/view`;

  return { fileId, webViewLink };
}

/**
 * Membuat nomor pesanan unik dengan format BP-YYMMDD-XXXX.
 */
export async function generateUniqueNomorPesanan(
  now: Date = new Date(),
): Promise<string> {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const yy = parts.find((p) => p.type === "year")?.value ?? "00";
  const mm = parts.find((p) => p.type === "month")?.value ?? "01";
  const dd = parts.find((p) => p.type === "day")?.value ?? "01";
  const yymmdd = `${yy}${mm}${dd}`;
  const prefix = `BP-${yymmdd}-`;

  let existingNumbers = new Set<string>();
  try {
    const rows = await readSheetRows("Pesanan");
    existingNumbers = new Set(
      rows
        .map((r) => (r["nomor_pesanan"] ?? "").trim().toUpperCase())
        .filter(Boolean),
    );
  } catch {
    // Jika tab Pesanan belum ada isinya atau gagal baca, lanjut dengan set kosong
  }

  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  for (let attempt = 0; attempt < 25; attempt += 1) {
    let suffix = "";
    for (let i = 0; i < 4; i += 1) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    const candidate = `${prefix}${suffix}`;
    if (!existingNumbers.has(candidate)) {
      return candidate;
    }
  }

  // Fallback berbasis timestamp jika terjadi banyak tabrakan
  const timeSuffix = String(now.getTime()).slice(-4);
  return `${prefix}${timeSuffix}`;
}

/**
 * Menambahkan satu baris pesanan baru ke tab "Pesanan" di Google Sheets.
 * Header: timestamp, nomor_pesanan, nama, no_wa, paket, tanggal_mulai,
 *         jumlah_porsi, catatan_alergi, alamat, zona, ongkir, total,
 *         link_bukti_bayar, status_pembayaran, catatan_admin
 */
export async function appendPesananRow(pesanan: Pesanan): Promise<void> {
  const { sheetId } = getGoogleEnvConfig();
  if (!sheetId.trim()) {
    throw new Error("SHEET_ID belum diatur di environment variable.");
  }

  const sheets = getSheetsClient();
  const row = [
    pesanan.timestamp,
    pesanan.nomor_pesanan,
    pesanan.nama,
    pesanan.no_wa,
    pesanan.paket,
    pesanan.tanggal_mulai,
    pesanan.jumlah_porsi,
    pesanan.catatan_alergi,
    pesanan.alamat,
    pesanan.zona,
    pesanan.ongkir,
    pesanan.total,
    pesanan.link_bukti_bayar,
    pesanan.status_pembayaran,
    pesanan.catatan_admin,
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: "'Pesanan'!A:O",
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [row],
    },
  });
}
