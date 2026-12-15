import type { Metadata } from "next";
import { getKonfigurasi } from "@/lib/data";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi pengelolaan data pelanggan dan bukti pembayaran di Bakoel Panorama.",
};

export default async function PrivasiPage() {
  const konfigurasi = await getKonfigurasi();
  const waHref = buildWhatsAppUrl(
    konfigurasi.nomor_wa_admin,
    "Halo Admin Bakoel Panorama, saya ingin bertanya terkait data pribadi pesanan saya.",
  );

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="inline-flex items-center rounded-full bg-oat px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
        Privasi Pelanggan
      </span>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
        Kebijakan Privasi
      </h1>
      <p className="mt-3 text-base text-cocoa">
        Berlaku untuk seluruh pemesanan katering harian di {siteConfig.name}.
      </p>

      <div className="mt-8 space-y-8 rounded-3xl border border-border-warm bg-cream p-6 text-base leading-relaxed text-cocoa sm:p-8">
        <section>
          <h2 className="font-display text-lg font-semibold text-espresso">
            1. Data yang Dikumpulkan
          </h2>
          <p className="mt-2">
            Karena {siteConfig.name} tidak menggunakan sistem login pelanggan,
            kami hanya meminta data yang diperlukan pada formulir pemesanan:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            <li>Nama lengkap penerima pesanan.</li>
            <li>Nomor WhatsApp aktif untuk konfirmasi manual oleh admin.</li>
            <li>Alamat lengkap, zona pengantaran, serta catatan alergi makanan.</li>
            <li>Bukti transfer/QRIS (JPG, PNG, atau PDF) untuk verifikasi pembayaran.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-espresso">
            2. Penggunaan &amp; Penyimpanan Data
          </h2>
          <p className="mt-2 text-sm">
            Data pesanan dicatat untuk keperluan penyiapan makanan, penjadwalan
            pengantaran, dan verifikasi pembayaran oleh admin. Bukti pembayaran
            disimpan secara aman dan hanya diakses oleh tim admin internal.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-espresso">
            3. Kerahasiaan Informasi
          </h2>
          <p className="mt-2 text-sm">
            {siteConfig.name} tidak menjual, menyewakan, atau membagikan data
            pribadi pelanggan kepada pihak ketiga di luar kebutuhan pengantaran
            pesanan Anda.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-espresso">
            4. Pertanyaan &amp; Penghapusan Data
          </h2>
          <p className="mt-2 text-sm">
            Jika Anda ingin memperbarui atau menghapus data pesanan Anda,
            silakan hubungi admin kami melalui{" "}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-terracotta hover:underline"
            >
              WhatsApp Admin
            </a>{" "}
            atau email{" "}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-semibold text-terracotta hover:underline"
            >
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
