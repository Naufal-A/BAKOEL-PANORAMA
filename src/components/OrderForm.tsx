"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { formatRupiah, formatTanggalIndonesia } from "@/lib/format";
import {
  ALLOWED_FILE_EXTENSIONS,
  calculateOrderTotal,
  getTodayWIB,
  MAX_PORSI,
  MIN_PORSI,
  validateBuktiBayarFile,
  validateOrderInput,
} from "@/lib/order-rules";
import { buildWhatsAppUrl } from "@/lib/site";
import type { Konfigurasi, Libur, Paket, Zona } from "@/types";

interface OrderFormProps {
  pakets: Paket[];
  zonas: Zona[];
  liburList: Libur[];
  konfigurasi: Konfigurasi;
  initialPaketId?: string;
}

export function OrderForm({
  pakets,
  zonas,
  liburList,
  konfigurasi,
  initialPaketId,
}: OrderFormProps) {
  const defaultPaketId = useMemo(() => {
    if (
      initialPaketId &&
      pakets.some((p) => p.id_paket === initialPaketId && p.aktif)
    ) {
      return initialPaketId;
    }
    return pakets[0]?.id_paket ?? "";
  }, [initialPaketId, pakets]);

  const [idPaket, setIdPaket] = useState(defaultPaketId);
  const [tanggalMulai, setTanggalMulai] = useState("");
  const [jumlahPorsi, setJumlahPorsi] = useState<number>(1);
  const [nama, setNama] = useState("");
  const [noWa, setNoWa] = useState("");
  const [idZona, setIdZona] = useState(zonas[0]?.id_zona ?? "");
  const [alamat, setAlamat] = useState("");
  const [catatanAlergi, setCatatanAlergi] = useState("");
  const [setujuPrivasi, setSetujuPrivasi] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [buktiBayar, setBuktiBayar] = useState<File | null>(null);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedOrderNumber, setSubmittedOrderNumber] = useState<string | null>(
    null,
  );

  const selectedPaket = useMemo(
    () => pakets.find((p) => p.id_paket === idPaket),
    [pakets, idPaket],
  );
  const selectedZona = useMemo(
    () => zonas.find((z) => z.id_zona === idZona),
    [zonas, idZona],
  );

  const subtotalPaket = selectedPaket
    ? selectedPaket.harga * (Number.isFinite(jumlahPorsi) ? jumlahPorsi : 0)
    : 0;
  const ongkir = selectedZona ? selectedZona.ongkir : 0;
  const totalEstimasi = calculateOrderTotal(
    selectedPaket?.harga ?? 0,
    Number.isFinite(jumlahPorsi) ? jumlahPorsi : 0,
    ongkir,
  );

  const minDateWib = useMemo(() => getTodayWIB(), []);

  function handleFileChange(file: File | null) {
    setBuktiBayar(file);
    if (!file) {
      setFieldErrors((prev) => ({
        ...prev,
        bukti_bayar: "Bukti pembayaran wajib diunggah.",
      }));
      return;
    }
    const err = validateBuktiBayarFile(file);
    setFieldErrors((prev) => {
      const next = { ...prev };
      if (err) {
        next.bukti_bayar = err;
      } else {
        delete next.bukti_bayar;
      }
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    const validation = validateOrderInput(
      {
        nama,
        no_wa: noWa,
        id_paket: idPaket,
        tanggal_mulai: tanggalMulai,
        jumlah_porsi: jumlahPorsi,
        catatan_alergi: catatanAlergi,
        alamat,
        id_zona: idZona,
        setuju_privasi: setujuPrivasi,
        honeypot,
      },
      { pakets, zonas, liburList, konfigurasi },
    );

    const fileErr = validateBuktiBayarFile(buktiBayar);
    const mergedErrors = { ...validation.errors };
    if (fileErr) {
      mergedErrors.bukti_bayar = fileErr;
    }

    if (!validation.valid || fileErr) {
      setFieldErrors(mergedErrors);
      setSubmitError(
        validation.firstError ??
          fileErr ??
          "Mohon periksa kembali isian formulir Anda.",
      );
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("nama", nama.trim());
      formData.append("no_wa", noWa.trim());
      formData.append("id_paket", idPaket);
      formData.append("tanggal_mulai", tanggalMulai);
      formData.append("jumlah_porsi", String(jumlahPorsi));
      formData.append("catatan_alergi", catatanAlergi.trim());
      formData.append("alamat", alamat.trim());
      formData.append("id_zona", idZona);
      formData.append("setuju_privasi", setujuPrivasi ? "true" : "false");
      formData.append("website", honeypot);
      if (buktiBayar) {
        formData.append("bukti_bayar", buktiBayar);
      }

      const response = await fetch("/api/pesanan", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json().catch(() => ({}))) as {
        nomorPesanan?: string;
        error?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !data.nomorPesanan) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setSubmitError(
          data.error ||
            "Gagal mengirim pesanan. Isian Anda tetap tersimpan, silakan periksa dan coba lagi.",
        );
        return;
      }

      setSubmittedOrderNumber(data.nomorPesanan);
    } catch {
      setSubmitError(
        "Koneksi ke server terputus. Isian Anda tetap aman, silakan coba kirim ulang.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submittedOrderNumber) {
    const waMessage = `Halo Admin Bakoel Panorama, saya baru saja mengirim pesanan dengan nomor ${submittedOrderNumber} atas nama ${nama.trim()}. Mohon bantuannya untuk verifikasi pembayaran. Terima kasih.`;
    const waLink = buildWhatsAppUrl(konfigurasi.nomor_wa_admin, waMessage);

    return (
      <div className="rounded-3xl border border-sage/40 bg-cream p-6 shadow-sm sm:p-8">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage/15 text-sage">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h2 className="mt-4 font-display text-2xl font-bold text-espresso sm:text-3xl">
          Pesanan Berhasil Dikirim!
        </h2>
        <p className="mt-2 text-base text-cocoa">
          Terima kasih, <strong className="text-espresso">{nama.trim()}</strong>.
          Bukti pembayaran Anda sudah kami terima dan sedang dalam status{" "}
          <strong className="text-espresso">Menunggu Verifikasi</strong>.
        </p>

        <div className="mt-6 rounded-2xl border border-border-warm bg-oat/60 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-cocoa">
            Nomor Pesanan Anda
          </p>
          <p className="mt-1 font-display text-2xl font-bold tracking-wide text-terracotta sm:text-3xl">
            {submittedOrderNumber}
          </p>
          <dl className="mt-4 grid gap-2 border-t border-border-warm pt-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-cocoa">Paket</dt>
              <dd className="font-semibold text-espresso">
                {selectedPaket?.nama_paket} ({jumlahPorsi} porsi)
              </dd>
            </div>
            <div>
              <dt className="text-cocoa">Mulai Pengantaran</dt>
              <dd className="font-semibold text-espresso">
                {formatTanggalIndonesia(tanggalMulai)}
              </dd>
            </div>
            <div>
              <dt className="text-cocoa">Zona</dt>
              <dd className="font-semibold text-espresso">
                {selectedZona?.nama_zona}
              </dd>
            </div>
            <div>
              <dt className="text-cocoa">Total Pembayaran</dt>
              <dd className="font-semibold text-terracotta">
                {formatRupiah(totalEstimasi)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-sage px-6 py-3 text-base font-semibold text-cream transition-opacity hover:opacity-90"
          >
            Konfirmasi ke Admin via WhatsApp
          </a>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border-warm bg-cream px-6 py-3 text-base font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-8"
      encType="multipart/form-data"
    >
      {/* Honeypot anti-spam: jangan diisi oleh pengguna */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Jangan isi kolom ini</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="rounded-2xl border border-red-300 bg-red-50 p-4 text-sm font-medium text-red-900"
        >
          {submitError}
        </div>
      )}

      {/* Langkah 1: Pilih Paket & Jadwal */}
      <section className="rounded-3xl border border-border-warm bg-cream p-5 shadow-2xs sm:p-7">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta font-display text-sm font-bold text-cream">
            1
          </span>
          <h2 className="font-display text-xl font-bold text-espresso">
            Pilih Paket &amp; Jadwal Mulai
          </h2>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="id_paket"
              className="block text-sm font-semibold text-espresso"
            >
              Paket Katering <span className="text-terracotta">*</span>
            </label>
            <select
              id="id_paket"
              name="id_paket"
              value={idPaket}
              onChange={(e) => setIdPaket(e.target.value)}
              className="mt-1.5 min-h-12 w-full rounded-xl border border-border-warm bg-cream px-4 py-3 text-base text-espresso focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25"
            >
              {pakets.map((paket) => (
                <option key={paket.id_paket} value={paket.id_paket}>
                  {paket.nama_paket} — {formatRupiah(paket.harga)} / porsi
                </option>
              ))}
            </select>
            {fieldErrors.id_paket && (
              <p className="mt-1.5 text-sm text-red-700">
                {fieldErrors.id_paket}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="tanggal_mulai"
              className="block text-sm font-semibold text-espresso"
            >
              Tanggal Mulai Pengantaran <span className="text-terracotta">*</span>
            </label>
            <input
              id="tanggal_mulai"
              name="tanggal_mulai"
              type="date"
              min={minDateWib}
              value={tanggalMulai}
              onChange={(e) => setTanggalMulai(e.target.value)}
              className="mt-1.5 min-h-12 w-full rounded-xl border border-border-warm bg-cream px-4 py-3 text-base text-espresso focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25"
            />
            <p className="mt-1.5 text-xs text-cocoa">
              Layanan Senin–Sabtu. Batas pesan H-{konfigurasi.cut_off_hari_sebelum}{" "}
              pukul {konfigurasi.cut_off_jam} WIB.
            </p>
            {fieldErrors.tanggal_mulai && (
              <p className="mt-1.5 text-sm text-red-700">
                {fieldErrors.tanggal_mulai}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="jumlah_porsi"
              className="block text-sm font-semibold text-espresso"
            >
              Jumlah Porsi <span className="text-terracotta">*</span>
            </label>
            <input
              id="jumlah_porsi"
              name="jumlah_porsi"
              type="number"
              min={MIN_PORSI}
              max={MAX_PORSI}
              value={Number.isNaN(jumlahPorsi) ? "" : jumlahPorsi}
              onChange={(e) => {
                const parsed = Number.parseInt(e.target.value, 10);
                setJumlahPorsi(Number.isNaN(parsed) ? 1 : parsed);
              }}
              className="mt-1.5 min-h-12 w-full rounded-xl border border-border-warm bg-cream px-4 py-3 text-base text-espresso focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25"
            />
            <p className="mt-1.5 text-xs text-cocoa">
              Minimal {MIN_PORSI} porsi, maksimal {MAX_PORSI} porsi.
            </p>
            {fieldErrors.jumlah_porsi && (
              <p className="mt-1.5 text-sm text-red-700">
                {fieldErrors.jumlah_porsi}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Langkah 2: Data Pemesan & Alamat */}
      <section className="rounded-3xl border border-border-warm bg-cream p-5 shadow-2xs sm:p-7">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta font-display text-sm font-bold text-cream">
            2
          </span>
          <h2 className="font-display text-xl font-bold text-espresso">
            Data Pemesan &amp; Alamat Pengantaran
          </h2>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nama"
              className="block text-sm font-semibold text-espresso"
            >
              Nama Lengkap <span className="text-terracotta">*</span>
            </label>
            <input
              id="nama"
              name="nama"
              type="text"
              placeholder="Contoh: Ibu Siti Rahmawati"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="mt-1.5 min-h-12 w-full rounded-xl border border-border-warm bg-cream px-4 py-3 text-base text-espresso placeholder:text-cocoa/60 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25"
            />
            {fieldErrors.nama && (
              <p className="mt-1.5 text-sm text-red-700">{fieldErrors.nama}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="no_wa"
              className="block text-sm font-semibold text-espresso"
            >
              Nomor WhatsApp Aktif <span className="text-terracotta">*</span>
            </label>
            <input
              id="no_wa"
              name="no_wa"
              type="tel"
              placeholder="Contoh: 081234567890"
              value={noWa}
              onChange={(e) => setNoWa(e.target.value)}
              className="mt-1.5 min-h-12 w-full rounded-xl border border-border-warm bg-cream px-4 py-3 text-base text-espresso placeholder:text-cocoa/60 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25"
            />
            <p className="mt-1.5 text-xs text-cocoa">
              Admin akan menghubungi nomor ini untuk konfirmasi pesanan.
            </p>
            {fieldErrors.no_wa && (
              <p className="mt-1.5 text-sm text-red-700">{fieldErrors.no_wa}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="id_zona"
              className="block text-sm font-semibold text-espresso"
            >
              Zona Pengantaran (Ongkir Flat){" "}
              <span className="text-terracotta">*</span>
            </label>
            <select
              id="id_zona"
              name="id_zona"
              value={idZona}
              onChange={(e) => setIdZona(e.target.value)}
              className="mt-1.5 min-h-12 w-full rounded-xl border border-border-warm bg-cream px-4 py-3 text-base text-espresso focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25"
            >
              {zonas.map((zona) => (
                <option key={zona.id_zona} value={zona.id_zona}>
                  {zona.nama_zona} ({zona.cakupan_wilayah}) —{" "}
                  {formatRupiah(zona.ongkir)}
                </option>
              ))}
            </select>
            {fieldErrors.id_zona && (
              <p className="mt-1.5 text-sm text-red-700">
                {fieldErrors.id_zona}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="alamat"
              className="block text-sm font-semibold text-espresso"
            >
              Alamat Lengkap Pengantaran{" "}
              <span className="text-terracotta">*</span>
            </label>
            <textarea
              id="alamat"
              name="alamat"
              rows={3}
              placeholder="Nama jalan, nomor rumah/gedung, patokan terdekat, RT/RW..."
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-4 py-3 text-base text-espresso placeholder:text-cocoa/60 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25"
            />
            {fieldErrors.alamat && (
              <p className="mt-1.5 text-sm text-red-700">
                {fieldErrors.alamat}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="catatan_alergi"
              className="block text-sm font-semibold text-espresso"
            >
              Catatan Alergi / Pantangan Makanan (Opsional)
            </label>
            <input
              id="catatan_alergi"
              name="catatan_alergi"
              type="text"
              placeholder="Contoh: Tidak pakai terasi, tidak pedas, alergi udang"
              value={catatanAlergi}
              onChange={(e) => setCatatanAlergi(e.target.value)}
              className="mt-1.5 min-h-12 w-full rounded-xl border border-border-warm bg-cream px-4 py-3 text-base text-espresso placeholder:text-cocoa/60 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25"
            />
            {fieldErrors.catatan_alergi && (
              <p className="mt-1.5 text-sm text-red-700">
                {fieldErrors.catatan_alergi}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Langkah 3: Ringkasan Total, Rekening & Upload Bukti Bayar */}
      <section className="rounded-3xl border border-border-warm bg-cream p-5 shadow-2xs sm:p-7">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta font-display text-sm font-bold text-cream">
            3
          </span>
          <h2 className="font-display text-xl font-bold text-espresso">
            Pembayaran &amp; Unggah Bukti Bayar
          </h2>
        </div>

        <div className="mt-5 rounded-2xl border border-border-warm bg-oat/70 p-4 sm:p-5">
          <div className="flex items-center justify-between text-sm text-cocoa">
            <span>
              {selectedPaket?.nama_paket ?? "Paket"} × {jumlahPorsi} porsi
            </span>
            <span className="font-semibold text-espresso">
              {formatRupiah(subtotalPaket)}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm text-cocoa">
            <span>Ongkir ({selectedZona?.nama_zona ?? "Zona"})</span>
            <span className="font-semibold text-espresso">
              {formatRupiah(ongkir)}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-border-warm pt-3">
            <span className="text-base font-bold text-espresso">
              Total Pembayaran
            </span>
            <span className="font-display text-2xl font-bold text-terracotta">
              {formatRupiah(totalEstimasi)}
            </span>
          </div>

          <div className="mt-4 rounded-xl bg-cream p-3.5 text-sm text-espresso">
            <p className="font-semibold">Tujuan Transfer:</p>
            <p className="mt-1 text-cocoa">{konfigurasi.info_rekening}</p>
            {konfigurasi.url_qris && (
              <p className="mt-2 text-xs text-cocoa">
                QRIS tersedia:{" "}
                <a
                  href={konfigurasi.url_qris}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-terracotta underline"
                >
                  Lihat Kode QRIS
                </a>
              </p>
            )}
          </div>
        </div>

        <div className="mt-5">
          <label
            htmlFor="bukti_bayar"
            className="block text-sm font-semibold text-espresso"
          >
            Unggah Bukti Pembayaran (JPG, PNG, atau PDF, maks 5 MB){" "}
            <span className="text-terracotta">*</span>
          </label>
          <input
            id="bukti_bayar"
            name="bukti_bayar"
            type="file"
            accept={ALLOWED_FILE_EXTENSIONS.join(",")}
            onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
            className="mt-1.5 block w-full cursor-pointer rounded-xl border border-dashed border-border-warm bg-oat/40 px-4 py-3 text-sm text-espresso file:mr-4 file:rounded-lg file:border-0 file:bg-terracotta file:px-4 file:py-2 file:text-sm file:font-semibold file:text-cream hover:file:bg-terracotta-dark"
          />
          {buktiBayar && (
            <p className="mt-1.5 text-xs font-medium text-sage">
              File terpilih: {buktiBayar.name} (
              {(buktiBayar.size / 1024 / 1024).toFixed(2)} MB)
            </p>
          )}
          {fieldErrors.bukti_bayar && (
            <p className="mt-1.5 text-sm text-red-700">
              {fieldErrors.bukti_bayar}
            </p>
          )}
        </div>

        <div className="mt-5">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border-warm bg-oat/30 p-3.5">
            <input
              type="checkbox"
              name="setuju_privasi"
              checked={setujuPrivasi}
              onChange={(e) => setSetujuPrivasi(e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-terracotta"
            />
            <span className="text-sm leading-relaxed text-cocoa">
              Saya menyetujui{" "}
              <Link
                href="/privasi"
                className="font-semibold text-terracotta underline"
              >
                Kebijakan Privasi
              </Link>{" "}
              Bakoel Panorama bahwa data nama, nomor WhatsApp, alamat, dan bukti
              bayar digunakan hanya untuk memproses pesanan katering ini.
            </span>
          </label>
          {fieldErrors.setuju_privasi && (
            <p className="mt-1.5 text-sm text-red-700">
              {fieldErrors.setuju_privasi}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 inline-flex min-h-13 w-full items-center justify-center rounded-xl bg-terracotta px-6 py-3.5 text-base font-semibold text-cream shadow-sm transition-colors hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Mengirim Pesanan..." : "Kirim Pesanan & Bukti Bayar"}
        </button>
      </section>
    </form>
  );
}
