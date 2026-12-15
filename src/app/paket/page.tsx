import type { Metadata } from "next";
import { FoodImage } from "@/components/FoodImage";
import {
  getKonfigurasi,
  getLibur,
  getPaket,
  getZona,
} from "@/lib/data";
import { formatRupiah, formatTanggalIndonesia } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Paket Langganan",
  description:
    "Pilihan paket katering rumahan harian, mingguan, dan bulanan dari Bakoel.",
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
          Hemat &amp; Praktis
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
          Paket Katering Bakoel
        </h1>
        <p className="mt-3 text-base leading-relaxed text-cocoa">
          Tersedia paket harian untuk mencoba, mingguan untuk rutinitas kerja,
          hingga bulanan untuk keluarga. Semua dimasak segar tanpa pengawet.
        </p>
      </div>

      {/* Daftar Paket */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {pakets.map((paket) => {
          const hargaPerPorsi = Math.round(paket.harga / paket.jumlahPorsi);
          const waHref = buildWhatsAppUrl(
            konfigurasi.nomorWhatsApp,
            `Halo Bakoel, saya ingin berlangganan ${paket.nama} (${formatRupiah(paket.harga)}). Mohon info cara daftarnya.`,
          );

          return (
            <article
              key={paket.id}
              className={`group flex flex-col overflow-hidden rounded-3xl border bg-cream transition-shadow hover:shadow-md ${
                paket.populer
                  ? "border-terracotta shadow-md"
                  : "border-border-warm shadow-xs"
              }`}
            >
              <div className="relative">
                <FoodImage
                  src={paket.fotoUrl}
                  alt={paket.nama}
                  subtitle={`Paket ${paket.tipe}`}
                  className="aspect-[16/10] w-full"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-espresso">
                    {paket.tipe}
                  </span>
                  {paket.populer && (
                    <span className="rounded-full bg-saffron px-3 py-1 text-xs font-semibold text-espresso">
                      Rekomendasi
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-2xl font-bold text-espresso">
                  {paket.nama}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-cocoa">
                  {paket.deskripsi}
                </p>

                <div className="mt-5 rounded-2xl bg-oat/70 p-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-3xl font-bold text-terracotta">
                      {formatRupiah(paket.harga)}
                    </span>
                    <span className="text-xs text-cocoa">
                      / {paket.durasiHari} hari
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-cocoa">
                    {paket.jumlahPorsi} porsi ({formatRupiah(hargaPerPorsi)} per porsi)
                  </p>
                </div>

                <ul className="mt-5 flex-1 space-y-2.5 text-sm text-espresso">
                  {paket.fitur.map((fitur, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span className="text-cocoa">{fitur}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-border-warm">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full rounded-xl py-3 text-center text-sm font-semibold transition-colors ${
                      paket.populer
                        ? "bg-terracotta text-cream hover:bg-terracotta-dark"
                        : "bg-espresso text-cream hover:bg-terracotta"
                    }`}
                  >
                    Pesan {paket.nama}
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Info Zona & Libur */}
      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-border-warm bg-oat/40 p-6">
          <h2 className="font-display text-xl font-bold text-espresso">
            Ongkos Kirim per Zona
          </h2>
          <p className="mt-1 text-sm text-cocoa">
            {konfigurasi.infoPengiriman}
          </p>
          <div className="mt-4 space-y-3">
            {zonas.map((zona) => (
              <div
                key={zona.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-border-warm bg-cream px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-espresso">
                    {zona.nama}
                  </p>
                  <p className="text-xs text-cocoa">
                    {zona.area.join(", ")} • Min. {zona.minimalOrder} porsi
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-display text-sm font-bold text-terracotta">
                    {formatRupiah(zona.ongkir)}
                  </p>
                  <p className="text-[11px] text-cocoa">{zona.estimasiWaktu}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border-warm bg-oat/40 p-6">
          <h2 className="font-display text-xl font-bold text-espresso">
            Hari Libur Operasional
          </h2>
          <p className="mt-1 text-sm text-cocoa">
            Jika masa langganan melewati tanggal libur berikut, jatah hari Anda
            otomatis digeser ke hari operasional berikutnya.
          </p>
          <div className="mt-4 space-y-3">
            {liburList.map((libur) => (
              <div
                key={libur.id}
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
