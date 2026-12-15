# Bakoel Panorama

Website pemesanan katering harian **Bakoel Panorama** (Next.js App Router + TypeScript + Tailwind CSS) dengan penyimpanan data berbasis Google Sheets.

## Menjalankan di Lokal

```bash
npm install
npm run dev
```

Jika environment variable Google Sheets belum diisi, aplikasi otomatis menggunakan data mock dari `src/lib/mock-data.ts` sehingga development tetap berjalan lancar.

---

## Setup Google Service Account & Google Sheets

### 1. Buat Project & Aktifkan API di Google Cloud
1. Buka [Google Cloud Console](https://console.cloud.google.com/) dan buat project baru (atau pilih project yang sudah ada).
2. Buka menu **APIs & Services > Library**.
3. Cari **Google Sheets API**, lalu klik **Enable**.
4. *(Opsional untuk upload bukti bayar)* Cari juga **Google Drive API**, lalu klik **Enable**.

### 2. Buat Service Account & Unduh Key JSON
1. Buka **IAM & Admin > Service Accounts**, lalu klik **Create Service Account**.
2. Isi nama service account (misalnya `bakoel-sheets-reader`), lalu klik **Create and Continue** hingga selesai.
3. Klik service account yang baru dibuat, buka tab **Keys**.
4. Klik **Add Key > Create new key > JSON**, lalu simpan file JSON yang terunduh (jangan di-commit ke Git).

### 3. Bagikan Google Sheets ke Email Service Account
1. Buka Google Spreadsheet yang berisi tab:
   - `Menu Mingguan` (`hari/tanggal`, `nama_menu`, `deskripsi`, `alergen`, `url_foto`)
   - `Paket` (`id_paket`, `nama_paket`, `deskripsi`, `jumlah_hari`, `harga`, `aktif`)
   - `Zona` (`id_zona`, `nama_zona`, `cakupan_wilayah`, `ongkir`)
   - `Libur` (`tanggal`, `keterangan`)
   - `Konfigurasi` (`cut_off_jam`, `cut_off_hari_sebelum`, `nomor_wa_admin`, `info_rekening`, `url_qris`)
   - `Pesanan` (`timestamp`, `nomor_pesanan`, `nama`, `no_wa`, `paket`, `tanggal_mulai`, `jumlah_porsi`, `catatan_alergi`, `alamat`, `zona`, `ongkir`, `total`, `link_bukti_bayar`, `status_pembayaran`, `catatan_admin`)
2. Klik tombol **Share** di kanan atas spreadsheet.
3. Masukkan alamat email service account (`client_email` dari file JSON, berakhiran `@...iam.gserviceaccount.com`).
4. Beri akses **Viewer** (atau **Editor** jika nantinya juga mencatat tab `Pesanan`), lalu klik **Send**.
5. Salin **Spreadsheet ID** dari URL Google Sheets:
   `https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit`

### 4. Isi Environment Variable
Salin `.env.example` menjadi `.env.local`, lalu isi nilai dari file JSON dan URL spreadsheet:

```env
GOOGLE_SERVICE_ACCOUNT_EMAIL="nama-sa@project-id.iam.gserviceaccount.com"
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
SHEET_ID="id-spreadsheet-anda"
DRIVE_FOLDER_ID=""
```

> **Catatan:** Pastikan `GOOGLE_PRIVATE_KEY` tetap diapit tanda kutip ganda dan mempertahankan karakter `\n` untuk baris baru. Data dari Google Sheets di-cache/ISR selama **5 menit** (`300` detik).
