import type { Metadata } from "next";
import { getKonfigurasi, getLibur, getZona } from "@/lib/data";
import { formatRupiah, formatTanggalIndonesia } from "@/lib/format";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Kontak & FAQ",
  description:
    "Hubungi admin Bakoel Panorama via WhatsApp, lihat informasi rekening, zona pengiriman, dan pertanyaan yang sering diajukan.",
};

export default async function KontakPage() {
  const [konfigurasi, zonas, liburList] = await Promise.all([
    getKonfigurasi(),
    getZona(),
    getLibur(),
  ]);

  const waHref = buildWhatsAppUrl(
    konfigurasi.nomor_wa_admin,
    siteConfig.whatsapp.defaultMessage,
  );

  const faqs = [
    {
      tanya: "Kapan batas waktu pemesanan (cut-off time)?",
      jawab: `Pemesanan paling lambat H-${konfigurasi.cut_off_hari_sebelum} pukul ${konfigurasi.cut_off_jam} WIB sebelum tanggal mulai pengiriman.`,
    },
    {
      tanya: "Hari apa saja Bakoel Panorama melayani pengantaran?",
      jawab:
        "Kami melayani setiap hari Senin hingga Sabtu. Pada hari Minggu dan tanggal libur yang tercantum di bawah, dapur libur.",
    },
    {
      tanya: "Bagaimana cara menghitung total biaya pesanan?",
      jawab:
        "Total biaya = (Harga Paket × Jumlah Porsi) + Ongkir Flat Zona. Tidak ada biaya tambahan tersembunyi.",
    },
    {
      tanya: "Bagaimana proses verifikasi pembayaran dan pembatalan?",
      jawab:
        "Setelah Anda mengunggah bukti bayar (JPG/PNG/PDF maks 5 MB) di formulir PO, admin kami akan memeriksa secara manual dan mengirimkan konfirmasi via WhatsApp. Untuk perubahan jadwal atau pembatalan, silakan hubungi admin via WhatsApp.",
    },
    {
      tanya: "Apakah saya harus membuat akun atau login untuk memesan?",
      jawab:
        "Tidak perlu. Anda dapat langsung memilih paket dan mengisi formulir pemesanan tanpa login.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="inline-flex items-center rounded-full bg-oat px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
          Bantuan &amp; Informasi
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
          Kontak &amp; FAQ
        </h1>
        <p className="mt-3 text-base leading-relaxed text-cocoa">
          Butuh bantuan pemesanan, konfirmasi pembayaran, atau ingin menanyakan
          alergi bahan? Hubungi admin {siteConfig.name} langsung melalui WhatsApp.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Kontak & Rekening */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-border-warm bg-cream p-6 shadow-xs">
            <h2 className="font-display text-xl font-bold text-espresso">
              Kontak Admin &amp; Pembayaran
            </h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-espresso">Alamat Dapur</dt>
                <dd className="mt-0.5 text-cocoa">{siteConfig.contact.address}</dd>
              </div>
              <div>
                <dt className="font-semibold text-espresso">Layanan &amp; Cut-off</dt>
                <dd className="mt-0.5 text-cocoa">
                  Senin – Sabtu (Cut-off H-{konfigurasi.cut_off_hari_sebelum} pukul{" "}
                  {konfigurasi.cut_off_jam} WIB)
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-espresso">Info Rekening Transfer</dt>
                <dd className="mt-0.5 text-cocoa">{konfigurasi.info_rekening}</dd>
              </div>
              <div>
                <dt className="font-semibold text-espresso">Email</dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-terracotta hover:underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-border-warm pt-5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full items-center justify-center rounded-xl bg-[#1E9E52] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#188644]"
              >
                Hubungi Admin via WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-border-warm bg-oat/50 p-6">
            <h2 className="font-display text-xl font-bold text-espresso">
              Zona Pengiriman
            </h2>
            <ul className="mt-4 space-y-3">
              {zonas.map((zona) => (
                <li
                  key={zona.id_zona}
                  className="rounded-xl border border-border-warm bg-cream px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-espresso">
                      {zona.nama_zona}
                    </p>
                    <span className="font-display text-sm font-bold text-terracotta">
                      {formatRupiah(zona.ongkir)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-cocoa">
                    {zona.cakupan_wilayah}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* FAQ & Libur */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border border-border-warm bg-cream p-6 shadow-xs">
            <h2 className="font-display text-xl font-bold text-espresso">
              Pertanyaan yang Sering Diajukan (FAQ)
            </h2>
            <div className="mt-5 space-y-4">
              {faqs.map((item) => (
                <div
                  key={item.tanya}
                  className="rounded-2xl border border-border-warm bg-oat/40 p-5"
                >
                  <h3 className="font-display text-base font-semibold text-espresso">
                    {item.tanya}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cocoa">
                    {item.jawab}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border-warm bg-oat/40 p-6">
            <h2 className="font-display text-xl font-bold text-espresso">
              Jadwal Libur Dapur
            </h2>
            <ul className="mt-4 space-y-3">
              {liburList.map((libur) => (
                <li
                  key={libur.tanggal}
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
      </div>
    </section>
  );
}
