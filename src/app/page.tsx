import Link from "next/link";
import { FoodImage } from "@/components/FoodImage";
import {
  getKonfigurasi,
  getLibur,
  getMenu,
  getPaket,
  getZona,
} from "@/lib/data";
import { formatRupiah, formatTanggalIndonesia } from "@/lib/format";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site";

export const revalidate = 300;

export default async function HomePage() {
  const [konfigurasi, menus, pakets, zonas, liburList] = await Promise.all([
    getKonfigurasi(),
    getMenu(),
    getPaket(),
    getZona(),
    getLibur(),
  ]);

  const previewMenus = menus.filter((_, index) => index % 2 === 0).slice(0, 3);
  const waHref = buildWhatsAppUrl(
    konfigurasi.nomor_wa_admin,
    siteConfig.whatsapp.defaultMessage,
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-border-warm bg-gradient-to-b from-oat/70 to-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:py-18 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-cream px-3.5 py-1.5 text-xs font-semibold text-terracotta shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-sage" />
              Layanan Senin – Sabtu • Batas Pesan H-{konfigurasi.cut_off_hari_sebelum} Pukul {konfigurasi.cut_off_jam} WIB
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-espresso sm:text-5xl">
              {siteConfig.name}: {siteConfig.tagline}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-cocoa sm:text-lg">
              {siteConfig.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/paket"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-terracotta px-6 py-3 text-base font-semibold text-cream shadow-sm transition-colors hover:bg-terracotta-dark"
              >
                Pilih Paket &amp; Pesan
              </Link>
              <Link
                href="/menu"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border-warm bg-cream px-6 py-3 text-base font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
              >
                Lihat Jadwal Menu
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-oat px-5 py-3 text-base font-semibold text-espresso transition-colors hover:bg-border-warm/70"
              >
                Tanya Admin WA
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-border-warm bg-cream p-3 shadow-md">
              <FoodImage
                src=""
                alt="Sajian Rumahan Bakoel Panorama"
                subtitle="Dimasak Segar Setiap Pagi"
                className="aspect-[4/3] w-full rounded-2xl"
              />
              <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-oat/70 p-3 text-center">
                <div>
                  <p className="font-display text-lg font-bold text-espresso">
                    Sen–Sab
                  </p>
                  <p className="text-xs text-cocoa">Hari Layanan</p>
                </div>
                <div className="border-x border-border-warm">
                  <p className="font-display text-lg font-bold text-terracotta">
                    {zonas.length} Zona
                  </p>
                  <p className="text-xs text-cocoa">Ongkir Flat</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-sage">
                    Tanpa Login
                  </p>
                  <p className="text-xs text-cocoa">Pesan Langsung</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cara Pesan 3 Langkah */}
      <section className="border-b border-border-warm bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-espresso sm:text-3xl">
            Cara Pesan Mudah (3 Langkah)
          </h2>
          <p className="mt-1 text-base text-cocoa">
            Tidak perlu buat akun atau login. Cukup ikuti langkah berikut:
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-border-warm bg-oat/50 p-5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-terracotta font-display text-base font-bold text-cream">
                1
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-espresso">
                Pilih Paket &amp; Jadwal
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-cocoa">
                Lihat jadwal menu Senin–Sabtu, lalu pilih paket Harian, Mingguan, atau Bulanan sesuai kebutuhan.
              </p>
            </div>
            <div className="rounded-2xl border border-border-warm bg-oat/50 p-5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-terracotta font-display text-base font-bold text-cream">
                2
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-espresso">
                Isi Formulir PO
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-cocoa">
                Masukkan nama, nomor WhatsApp, alamat, zona kirim, tanggal mulai, dan catatan alergi bila ada.
              </p>
            </div>
            <div className="rounded-2xl border border-border-warm bg-oat/50 p-5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-terracotta font-display text-base font-bold text-cream">
                3
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-espresso">
                Transfer &amp; Kirim Bukti Bayar
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-cocoa">
                Unggah bukti transfer/QRIS (JPG/PNG/PDF). Admin akan memverifikasi dan menghubungi Anda via WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cuplikan Menu Mingguan */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-espresso sm:text-3xl">
              Cuplikan Menu Minggu Ini
            </h2>
            <p className="mt-1 text-base text-cocoa">
              Menu berganti setiap hari Senin sampai Sabtu dengan informasi alergen yang jelas.
            </p>
          </div>
          <Link
            href="/menu"
            className="text-base font-semibold text-terracotta hover:text-terracotta-dark"
          >
            Lihat Jadwal Lengkap &rarr;
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {previewMenus.map((menu) => (
            <article
              key={`${menu.hari}-${menu.nama_menu}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-cream shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="relative">
                <FoodImage
                  src={menu.url_foto}
                  alt={menu.nama_menu}
                  subtitle={`${menu.hari} • ${menu.tanggal}`}
                  className="aspect-[4/3] w-full"
                />
                <span className="absolute top-3 left-3 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-espresso">
                  {menu.hari}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-semibold text-espresso">
                  {menu.nama_menu}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa">
                  {menu.deskripsi}
                </p>
                <p className="mt-3 text-xs text-cocoa">
                  <strong className="text-espresso">Alergen:</strong> {menu.alergen}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Paket & Harga */}
      <section className="border-y border-border-warm bg-oat/50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-espresso sm:text-3xl">
                Pilihan Paket &amp; Harga
              </h2>
              <p className="mt-1 text-base text-cocoa">
                Total pesanan = (harga paket × jumlah porsi) + ongkir flat per zona.
              </p>
            </div>
            <Link
              href="/paket"
              className="text-base font-semibold text-terracotta hover:text-terracotta-dark"
            >
              Detail Paket &amp; Zona &rarr;
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {pakets.map((paket, index) => {
              const isPopular = index === 1;
              return (
                <div
                  key={paket.id_paket}
                  className={`flex flex-col rounded-2xl border p-6 ${
                    isPopular
                      ? "border-terracotta bg-cream shadow-md"
                      : "border-border-warm bg-cream shadow-xs"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-oat px-3 py-1 text-xs font-semibold text-cocoa">
                      {paket.jumlah_hari} Hari Layanan
                    </span>
                    {isPopular && (
                      <span className="rounded-full bg-saffron px-2.5 py-0.5 text-xs font-semibold text-espresso">
                        Favorit
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-espresso">
                    {paket.nama_paket}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa">
                    {paket.deskripsi}
                  </p>
                  <div className="mt-5">
                    <span className="font-display text-2xl font-bold text-terracotta">
                      {formatRupiah(paket.harga)}
                    </span>
                    <span className="ml-1.5 text-xs text-cocoa">
                      / porsi ({paket.jumlah_hari} hari)
                    </span>
                  </div>
                  <div className="mt-5 border-t border-border-warm pt-4">
                    <Link
                      href={`/pesan?paket=${encodeURIComponent(paket.id_paket)}`}
                      className={`inline-flex min-h-11 w-full items-center justify-center rounded-xl py-2.5 text-center text-sm font-semibold transition-colors ${
                        isPopular
                          ? "bg-terracotta text-cream hover:bg-terracotta-dark"
                          : "bg-oat text-espresso hover:bg-border-warm/70"
                      }`}
                    >
                      Pesan Paket Ini
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Zona Pengiriman & Info Libur */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border-warm bg-cream p-6">
            <h2 className="font-display text-xl font-bold text-espresso">
              Zona &amp; Ongkir Flat
            </h2>
            <p className="mt-1 text-sm text-cocoa">
              Ongkos kirim dihitung satu kali (flat) sesuai zona alamat Anda.
            </p>
            <ul className="mt-5 space-y-3">
              {zonas.map((zona) => (
                <li
                  key={zona.id_zona}
                  className="flex flex-col justify-between gap-1 rounded-xl bg-oat/60 px-4 py-3 sm:flex-row sm:items-center"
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
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border-warm bg-cream p-6">
            <h2 className="font-display text-xl font-bold text-espresso">
              Tanggal Libur Dapur
            </h2>
            <p className="mt-1 text-sm text-cocoa">
              Tanggal berikut tidak dapat dipilih sebagai tanggal mulai atau pengiriman.
            </p>
            <ul className="mt-5 space-y-3">
              {liburList.map((libur) => (
                <li
                  key={libur.tanggal}
                  className="rounded-xl border border-border-warm bg-oat/40 px-4 py-3"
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
      </section>
    </div>
  );
}
