import type { Metadata } from "next";
import Link from "next/link";
import { MenuByDay } from "@/components/MenuByDay";
import { getKonfigurasi, getLibur, getMenu } from "@/lib/data";
import { formatTanggalIndonesia } from "@/lib/format";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Jadwal Menu",
  description:
    "Jadwal menu harian Senin sampai Sabtu di Bakoel Panorama lengkap dengan informasi alergen.",
};

export default async function MenuPage() {
  const [menus, konfigurasi, liburList] = await Promise.all([
    getMenu(),
    getKonfigurasi(),
    getLibur(),
  ]);

  const nextLibur = liburList[0];

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-oat px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
            Layanan Senin – Sabtu
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
            Jadwal Menu Mingguan
          </h1>
          <p className="mt-3 text-base leading-relaxed text-cocoa">
            Menu masakan rumahan kami berganti setiap hari. Pilih tab hari (atau
            ketuk nama hari di HP) untuk melihat hidangan dan info alergen.
          </p>
        </div>

        <Link
          href="/paket"
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl border border-border-warm bg-oat px-5 py-2.5 text-sm font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
        >
          Lihat Paket &amp; Harga &rarr;
        </Link>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-border-warm bg-oat/60 px-4 py-3.5 text-sm text-cocoa">
          <strong className="font-semibold text-espresso">Batas Order (Cut-off):</strong>{" "}
          Pemesanan maksimal H-{konfigurasi.cut_off_hari_sebelum} pukul{" "}
          {konfigurasi.cut_off_jam} WIB.
        </div>
        {nextLibur && (
          <div className="rounded-2xl border border-saffron/40 bg-saffron/10 px-4 py-3.5 text-sm text-espresso">
            <strong className="font-semibold">Info Libur Terdekat:</strong>{" "}
            {formatTanggalIndonesia(nextLibur.tanggal)} — {nextLibur.keterangan}
          </div>
        )}
      </div>

      <div className="mt-10">
        <MenuByDay menus={menus} />
      </div>
    </section>
  );
}
