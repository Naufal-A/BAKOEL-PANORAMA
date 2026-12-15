import type { Metadata } from "next";
import Link from "next/link";
import { FoodImage } from "@/components/FoodImage";
import {
  getKonfigurasi,
  getLibur,
  getPaket,
  getZona,
} from "@/lib/data";
import { formatRupiah, formatTanggalIndonesia } from "@/lib/format";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Paket & Harga",
  description:
    "Daftar paket katering harian, mingguan, dan bulanan Bakoel Panorama beserta ongkir flat per zona.",
};

export default async function PaketPage() {
  const [pakets, zonas, liburList, konfigurasi] = await Promise.all([
    getPaket(),
    getZona(),
    getLibur(),
    getKonfigurasi(),
  ]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="inline-flex items-center rounded-full bg-oat px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
          Sederhana &amp; Transparan
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
          Paket &amp; Harga Katering
        </h1>
        <p className="mt-3 text-base leading-relaxed text-cocoa">
          Pilih paket sesuai kebutuhan Anda. Rumus total pembayaran jelas:{" "}
          <strong className="font-semibold text-espresso">
            (Harga Paket × Jumlah Porsi) + Ongkir Zona
          </strong>
          .
        </p>
      </div>

      {/* Daftar Paket */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {pakets.map((paket, index) => {
          const isPopular = index === 1;
          const hargaPerHari = Math.round(paket.harga / paket.jumlah_hari);

          return (
            <article
              key={paket.id_paket}
              className={`group flex flex-col overflow-hidden rounded-3xl border bg-cream transition-shadow hover:shadow-md ${
                isPopular
                  ? "border-terracotta shadow-md"
                  : "border-border-warm shadow-xs"
              }`}
            >
              <div className="relative">
                <FoodImage
                  src=""
                  alt={paket.nama_paket}
                  subtitle={`${paket.jumlah_hari} Hari Layanan`}
                  className="aspect-[16/10] w-full"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-espresso">
                    {paket.jumlah_hari} Hari
                  </span>
                  {isPopular && (
                    <span className="rounded-full bg-saffron px-3 py-1 text-xs font-semibold text-espresso">
                      Paling Banyak Dipilih
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-2xl font-bold text-espresso">
                  {paket.nama_paket}
                </h2>
                <p className="mt-2 flex-1 text-base leading-relaxed text-cocoa">
                  {paket.deskripsi}
                </p>

                <div className="mt-5 rounded-2xl bg-oat/70 p-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-3xl font-bold text-terracotta">
                      {formatRupiah(paket.harga)}
                    </span>
                    <span className="text-xs text-cocoa">/ porsi</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-cocoa">
                    Setara {formatRupiah(hargaPerHari)} per hari ({paket.jumlah_hari} hari Senin–Sabtu)
                  </p>
                </div>

                <div className="mt-6 border-t border-border-warm pt-4">
                  <Link
                    href={`/pesan?paket=${encodeURIComponent(paket.id_paket)}`}
                    className={`inline-flex min-h-12 w-full items-center justify-center rounded-xl py-3 text-center text-base font-semibold transition-colors ${
                      isPopular
                        ? "bg-terracotta text-cream hover:bg-terracotta-dark"
                        : "bg-espresso text-cream hover:bg-terracotta"
                    }`}
                  >
                    Pilih Paket Ini
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Info Zona, Rekening & Libur */}
      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-border-warm bg-oat/40 p-6">
          <h2 className="font-display text-xl font-bold text-espresso">
            Ongkir Flat per Zona
          </h2>
          <p className="mt-1 text-sm text-cocoa">
            Batas pemesanan H-{konfigurasi.cut_off_hari_sebelum} pukul{" "}
            {konfigurasi.cut_off_jam} WIB. Ongkir dikenakan satu kali per pesanan.
          </p>
          <div className="mt-4 space-y-3">
            {zonas.map((zona) => (
              <div
                key={zona.id_zona}
                className="flex items-center justify-between gap-4 rounded-xl border border-border-warm bg-cream px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-espresso">
                    {zona.nama_zona}
                  </p>
                  <p className="text-xs text-cocoa">{zona.cakupan_wilayah}</p>
                </div>
                <span className="shrink-0 font-display text-base font-bold text-terracotta">
                  {formatRupiah(zona.ongkir)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border-warm bg-oat/40 p-6">
          <h2 className="font-display text-xl font-bold text-espresso">
            Tanggal Libur Operasional
          </h2>
          <p className="mt-1 text-sm text-cocoa">
            Pada tanggal berikut dapur libur dan tidak dapat dipilih di formulir pemesanan.
          </p>
          <div className="mt-4 space-y-3">
            {liburList.map((libur) => (
              <div
                key={libur.tanggal}
                className="rounded-xl border border-border-warm bg-cream px-4 py-3"
              >
                <p className="text-sm font-semibold text-espresso">
                  {formatTanggalIndonesia(libur.tanggal)}
                </p>
                <p className="mt-0.5 text-xs text-cocoa">{libur.keterangan}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
