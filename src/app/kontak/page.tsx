import type { Metadata } from "next";
import { getKonfigurasi, getLibur, getZona } from "@/lib/data";
import { formatRupiah, formatTanggalIndonesia } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontak & Area Kirim",
  description:
    "Hubungi Bakoel via WhatsApp, cek alamat dapur, jam operasional, zona pengiriman, dan jadwal libur.",
};

export default async function KontakPage() {
  const [konfigurasi, zonas, liburList] = await Promise.all([
    getKonfigurasi(),
    getZona(),
    getLibur(),
  ]);

  const waHref = buildWhatsAppUrl(
    konfigurasi.nomorWhatsApp,
    konfigurasi.pesanDefaultWhatsApp,
  );

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="inline-flex items-center rounded-full bg-oat px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
          Hubungi Kami
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
          Kontak &amp; Informasi Pengiriman
        </h1>
        <p className="mt-3 text-base leading-relaxed text-cocoa">
          Ada pertanyaan seputar menu harian, alergi bahan, atau ingin mengatur
          jadwal langganan? Tim dapur {konfigurasi.namaUsaha} siap membantu.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Kartu Kontak Utama */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-border-warm bg-cream p-6 shadow-xs">
            <h2 className="font-display text-xl font-bold text-espresso">
              Informasi Dapur
            </h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-espresso">Alamat Dapur</dt>
                <dd className="mt-0.5 text-cocoa">{konfigurasi.alamat}</dd>
              </div>
              <div>
                <dt className="font-semibold text-espresso">Jam Operasional</dt>
                <dd className="mt-0.5 text-cocoa">{konfigurasi.jamOperasional}</dd>
              </div>
              <div>
                <dt className="font-semibold text-espresso">Batas Order Harian</dt>
                <dd className="mt-0.5 text-cocoa">{konfigurasi.batasOrderHarian}</dd>
              </div>
              <div>
                <dt className="font-semibold text-espresso">Email</dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${konfigurasi.email}`}
                    className="text-terracotta hover:underline"
                  >
                    {konfigurasi.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-espresso">Instagram</dt>
                <dd className="mt-0.5 text-cocoa">{konfigurasi.instagram}</dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-border-warm pt-5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E9E52] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#188644]"
              >
                Chat Admin via WhatsApp
              </a>
            </div>
          </div>

          {/* Jadwal Libur */}
          <div className="rounded-3xl border border-border-warm bg-oat/50 p-6">
            <h2 className="font-display text-xl font-bold text-espresso">
              Jadwal Libur Terdekat
            </h2>
            <ul className="mt-4 space-y-3">
              {liburList.map((libur) => (
                <li
                  key={libur.id}
                  className="rounded-xl border border-border-warm bg-cream px-4 py-3"
                >
                  <p className="text-sm font-semibold text-espresso">
                    {formatTanggalIndonesia(libur.tanggal)}
                  </p>
                  <p className="mt-0.5 text-xs text-cocoa">
                    {libur.keterangan}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Zona Pengiriman */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-border-warm bg-cream p-6 shadow-xs">
            <h2 className="font-display text-xl font-bold text-espresso">
              Cakupan Zona Pengantaran
            </h2>
            <p className="mt-1 text-sm text-cocoa">
              {konfigurasi.infoPengiriman}
            </p>

            <div className="mt-6 space-y-4">
              {zonas.map((zona) => (
                <div
                  key={zona.id}
                  className="rounded-2xl border border-border-warm bg-oat/40 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-espresso">
                      {zona.nama}
                    </h3>
                    <span className="rounded-full bg-cream px-3 py-1 font-display text-sm font-bold text-terracotta shadow-2xs">
                      Ongkir {formatRupiah(zona.ongkir)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-cocoa">
                    <strong className="font-medium text-espresso">Area:</strong>{" "}
                    {zona.area.join(", ")}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-cocoa">
                    <span>Estimasi tiba: {zona.estimasiWaktu}</span>
                    <span>•</span>
                    <span>Minimal order: {zona.minimalOrder} porsi</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
