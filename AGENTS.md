Website pemesanan katering harian Bakoel Panorama (demo tugas Manpro Kelompok 3). Bahasa antarmuka: Indonesia.

Stack: Next.js (App Router) + TypeScript + Tailwind CSS. Backend lewat Route Handlers. Database: Google Sheets API (service account). Bukti bayar: Google Drive API. Deploy: Vercel.

Halaman: / Beranda, /menu Jadwal Menu, /paket Paket & Harga, /pesan Formulir PO, /konfirmasi/[nomorPesanan], /kontak Kontak & FAQ, /privasi.

Aturan penting:

Mobile-first, sederhana, ramah pengguna usia lanjut. Maks 3 langkah dari pilih paket sampai kirim bukti bayar.
Tidak ada: login pelanggan, payment gateway, notifikasi otomatis, kupon/diskon, kuota porsi otomatis, multi-bahasa.
Verifikasi bayar, konfirmasi, pembatalan dilakukan manual admin via WhatsApp dan Google Sheets.
Ongkir flat per zona. Total = harga paket × porsi + ongkir.
Cut-off time (default H-1 pukul 17.00 WIB, dibaca dari tab Konfigurasi). Layanan Senin–Sabtu. Tanggal di tab Libur tidak bisa dipilih.
Validasi cut-off/libur dilakukan di klien dan diulang di server.
Upload bukti bayar: JPG/PNG/PDF, maks 5 MB, divalidasi klien dan server.
Formulir: honeypot + rate limit; checkbox persetujuan privasi wajib.
Secret (service account, ID Sheets/Drive) hanya di environment variable server, tidak pernah ke klien.
Halaman utama harus < 3 detik di 4G (Lighthouse).

Struktur Google Sheets (header baris 1):

Menu Mingguan: hari/tanggal, nama_menu, deskripsi, alergen, url_foto
Paket: id_paket, nama_paket, deskripsi, jumlah_hari, harga, aktif
Zona: id_zona, nama_zona, cakupan_wilayah, ongkir
Libur: tanggal, keterangan
Konfigurasi: cut_off_jam, cut_off_hari_sebelum, nomor_wa_admin, info_rekening, url_qris
Pesanan: timestamp, nomor_pesanan, nama, no_wa, paket, tanggal_mulai, jumlah_porsi, catatan_alergi, alamat, zona, ongkir, total, link_bukti_bayar, status_pembayaran, catatan_admin

Nomor pesanan (usulan): BP-YYMMDD-XXXX. Status awal: Menunggu Verifikasi.