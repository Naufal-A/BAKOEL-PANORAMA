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
import { buildWhatsAppUrl } from "@/lib/site";

export default async function HomePage() {
  const [konfigurasi, menus, pakets, zonas, liburList] = await Promise.all([
    getKonfigurasi(),
    getMenu(),
    getPaket(),
    getZona(),
    getLibur(),
  ]);

  const featuredMenus = menus.filter((m) => m.unggulan && m.tersedia).slice(0, 3);
  const waHref = buildWhatsAppUrl(
    konfigurasi.nomorWhatsApp,
    konfigurasi.pesanDefaultWhatsApp,
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-border-warm bg-gradient-to-b from-oat/70 to-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-cream px-3.5 py-1 text-xs font-semibold text-terracotta shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-sage" />
              Katering Rumahan Harian • {konfigurasi.jamOperasional}
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-espresso sm:text-5xl">
              {konfigurasi.tagline}, Diantar ke Meja Anda
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-cocoa sm:text-lg">
              {konfigurasi.deskripsi}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-terracotta-dark"
              >
                Lihat Menu Minggu Ini
              </Link>
              <Link
                href="/paket"
                className="inline-flex items-center justify-center rounded-xl border border-border-warm bg-cream px-6 py-3 text-sm font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
              >
                Pilih Paket Langganan
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-oat px-5 py-3 text-sm font-semibold text-espresso transition-colors hover:bg-border-warm/70"
              >
                Tanya via WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-border-warm bg-cream p-3 shadow-md">
              <FoodImage
                src=""
                alt="Sajian Rantang Rumahan Bakoel"
                subtitle="Masak Segar Setiap Pagi"
                className="aspect-[4/3] w-full rounded-2xl"
              />
              <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-oat/70 p-3 text-center">
                <div>
                  <p className="font-display text-lg font-bold text-espresso">
                    6 Hari
                  </p>
                  <p className="text-[11px] text-cocoa">Senin – Sabtu</p>
                </div>
                <div className="border-x border-border-warm">
                  <p className="font-display text-lg font-bold text-terracotta">
                    {zonas.length} Zona
                  </p>
                  <p className="text-[11px] text-cocoa">Jakarta Selatan</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-sage">
                    Tanpa MSG
                  </p>
                  <p className="text-[11px] text-cocoa">Bumbu Alami</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Unggulan */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-espresso sm:text-3xl">
              Menu Favorit Minggu Ini
            </h2>
            <p className="mt-1 text-sm text-cocoa">
              Beberapa hidangan pilihan yang paling sering dipesan pelanggan kami.
            </p>
          </div>
          <Link
            href="/menu"
            className="text-sm font-semibold text-terracotta hover:text-terracotta-dark"
          >
            Lihat Semua Hari &rarr;
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredMenus.map((menu) => (
            <article
              key={menu.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-cream shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="relative">
                <FoodImage
                  src={menu.fotoUrl}
                  alt={menu.nama}
                  subtitle={`${menu.hari} • ${menu.kategori}`}
                  className="aspect-[4/3] w-full"
                />
                <span className="absolute top-3 left-3 rounded-full bg-cream/95 px-2.5 py-1 text-xs font-semibold text-espresso">
                  {menu.hari}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-semibold text-espresso">
                  {menu.nama}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa">
                  {menu.deskripsi}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-border-warm pt-3">
                  <span className="font-display text-base font-bold text-terracotta">
                    {formatRupiah(menu.harga)}
                  </span>
                  <Link
                    href="/menu"
                    className="text-xs font-semibold text-espresso hover:text-terracotta"
                  >
                    Cek Jadwal &rarr;
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Ringkasan Paket */}
      <section className="border-y border-border-warm bg-oat/50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-espresso sm:text-3xl">
                Pilih Paket Sesuai Kebutuhan
              </h2>
              <p className="mt-1 text-sm text-cocoa">
                Tersedia pilihan harian untuk mencoba hingga langganan bulanan yang lebih hemat.
              </p>
            </div>
            <Link
              href="/paket"
              className="text-sm font-semibold text-terracotta hover:text-terracotta-dark"
            >
              Detail Semua Paket &rarr;
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {pakets.map((paket) => (
              <div
                key={paket.id}
                className={`flex flex-col rounded-2xl border p-6 ${
                  paket.populer
                    ? "border-terracotta bg-cream shadow-md"
                    : "border-border-warm bg-cream shadow-xs"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-oat px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cocoa">
                    {paket.tipe}
                  </span>
                  {paket.populer && (
                    <span className="rounded-full bg-saffron px-2.5 py-0.5 text-xs font-semibold text-espresso">
                      Paling Populer
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-espresso">
                  {paket.nama}
                </h3>
                <p className="mt-2 text-sm text-cocoa">{paket.deskripsi}</p>
                <div className="mt-5">
                  <span className="font-display text-2xl font-bold text-terracotta">
                    {formatRupiah(paket.harga)}
                  </span>
                  <span className="ml-1.5 text-xs text-cocoa">
                    / {paket.jumlahPorsi} porsi ({paket.durasiHari} hari)
                  </span>
                </div>
                <div className="mt-6 pt-4 border-t border-border-warm">
                  <Link
                    href="/paket"
                    className={`block w-full rounded-xl py-2.5 text-center text-sm font-semibold transition-colors ${
                      paket.populer
                        ? "bg-terracotta text-cream hover:bg-terracotta-dark"
                        : "bg-oat text-espresso hover:bg-border-warm/70"
                    }`}
                  >
                    Pilih {paket.tipe}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zona Pengiriman & Info Libur */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border-warm bg-cream p-6">
            <h2 className="font-display text-xl font-bold text-espresso">
              Area Pengantaran
            </h2>
            <p className="mt-1 text-sm text-cocoa">
              {konfigurasi.infoPengiriman}
            </p>
            <ul className="mt-5 space-y-3">
              {zonas.map((zona) => (
                <li
                  key={zona.id}
                  className="flex flex-col justify-between gap-1 rounded-xl bg-oat/60 px-4 py-3 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-semibold text-espresso">
                      {zona.nama}
                    </p>
                    <p className="text-xs text-cocoa">
                      {zona.area.join(", ")}
                    </p>
                  </div>
                  <span className="shrink-0 font-display text-sm font-bold text-terracotta">
                    {formatRupiah(zona.ongkir)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border-warm bg-cream p-6">
            <h2 className="font-display text-xl font-bold text-espresso">
              Jadwal Libur Mendatang
            </h2>
            <p className="mt-1 text-sm text-cocoa">
              Langganan otomatis disesuaikan apabila bertepatan dengan hari libur dapur.
            </p>
            <ul className="mt-5 space-y-3">
              {liburList.map((libur) => (
                <li
                  key={libur.id}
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
