import type { Metadata } from "next";
import { getKonfigurasi } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi pengelolaan data pelanggan layanan katering rumahan Bakoel.",
};

export default async function PrivasiPage() {
  const konfigurasi = await getKonfigurasi();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="inline-flex items-center rounded-full bg-oat px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
        Informasi Hukum
      </span>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
        Kebijakan Privasi
      </h1>
      <p className="mt-3 text-sm text-cocoa">
        Berlaku untuk layanan katering rumahan {konfigurasi.namaUsaha}.
      </p>

      <div className="mt-8 space-y-8 rounded-3xl border border-border-warm bg-cream p-6 text-sm leading-relaxed text-cocoa sm:p-8">
        <section>
          <h2 className="font-display text-lg font-semibold text-espresso">
            1. Data yang Kami Kumpulkan
          </h2>
          <p className="mt-2">
            Saat Anda menghubungi atau memesan melalui {konfigurasi.namaUsaha},
            kami hanya mengumpulkan informasi yang diperlukan untuk memproses
            pesanan dan pengantaran, meliputi:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Nama lengkap penerima pesanan.</li>
            <li>Nomor WhatsApp aktif untuk konfirmasi dan koordinasi kurir.</li>
            <li>Alamat lengkap serta zona pengantaran.</li>
            <li>Catatan khusus terkait alergi atau preferensi makanan.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-espresso">
            2. Penggunaan Informasi
          </h2>
          <p className="mt-2">
            Data pelanggan digunakan secara eksklusif untuk menyiapkan pesanan
            sesuai catatan, menjadwalkan pengantaran harian/langganan, serta
            memberikan informasi apabila terdapat perubahan menu atau jadwal
            libur operasional.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-espresso">
            3. Penyimpanan &amp; Keamanan Data
          </h2>
          <p className="mt-2">
            {konfigurasi.namaUsaha} tidak menjual, menyewakan, atau membagikan
            data pribadi Anda kepada pihak ketiga di luar kebutuhan operasional
            pengantaran internal kami.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-espresso">
            4. Hak Pelanggan &amp; Kontak
          </h2>
          <p className="mt-2">
            Anda berhak meminta pembaruan atau penghapusan data pesanan Anda
            kapan saja dengan menghubungi kami melalui email{" "}
            <a
              href={`mailto:${konfigurasi.email}`}
              className="font-medium text-terracotta hover:underline"
            >
              {konfigurasi.email}
            </a>{" "}
            atau melalui WhatsApp resmi {konfigurasi.namaUsaha}.
          </p>
        </section>
      </div>
    </article>
  );
}
