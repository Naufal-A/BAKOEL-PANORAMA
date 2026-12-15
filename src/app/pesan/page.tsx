import type { Metadata } from "next";
import { OrderForm } from "@/components/OrderForm";
import {
  getKonfigurasi,
  getLibur,
  getPaket,
  getZona,
} from "@/lib/data";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Formulir Pemesanan",
  description:
    "Pesan paket katering harian Bakoel Panorama tanpa login. Cukup pilih paket, isi alamat, dan unggah bukti bayar.",
};

interface PesanPageProps {
  searchParams: Promise<{ paket?: string }>;
}

export default async function PesanPage({ searchParams }: PesanPageProps) {
  const [{ paket: initialPaketId }, pakets, zonas, liburList, konfigurasi] =
    await Promise.all([
      searchParams,
      getPaket(),
      getZona(),
      getLibur(),
      getKonfigurasi(),
    ]);

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8">
        <span className="inline-flex items-center rounded-full bg-oat px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
          Tanpa Login • 3 Langkah Mudah
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
          Formulir Pemesanan Katering
        </h1>
        <p className="mt-2 text-base leading-relaxed text-cocoa">
          Isi formulir di bawah ini dan unggah bukti transfer. Admin kami akan
          memverifikasi pembayaran Anda dan mengirim konfirmasi melalui WhatsApp.
        </p>
      </div>

      <OrderForm
        pakets={pakets}
        zonas={zonas}
        liburList={liburList}
        konfigurasi={konfigurasi}
        initialPaketId={initialPaketId}
      />
    </section>
  );
}
