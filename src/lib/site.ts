import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Bakoel Panorama",
  tagline: "Hangatnya Sajian Rumahan Setiap Hari",
  description:
    "Katering harian masakan rumahan tanpa pengawet untuk keluarga dan pekerja. Layanan Senin–Sabtu dengan pemesanan mudah tanpa login.",
  navItems: [
    { label: "Beranda", href: "/" },
    { label: "Jadwal Menu", href: "/menu" },
    { label: "Paket & Harga", href: "/paket" },
    { label: "Kontak & FAQ", href: "/kontak" },
  ],
  whatsapp: {
    phoneNumber: "6281234567890",
    defaultMessage:
      "Halo Admin Bakoel Panorama, saya ingin bertanya seputar pemesanan katering.",
    label: "Tanya Admin WA",
  },
  contact: {
    address: "Jl. Panorama Indah No. 12, Jakarta Selatan",
    hours: "Senin – Sabtu (Batas pesan H-1 pukul 17.00 WIB)",
    phoneDisplay: "+62 812-3456-7890",
    email: "halo@bakoelpanorama.id",
  },
};

/**
 * Builds a wa.me link with an optional URL-encoded prefilled message.
 */
export function buildWhatsAppUrl(phoneNumber: string, message?: string): string {
  let digits = phoneNumber.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    digits = `62${digits.slice(1)}`;
  }
  const base = `https://wa.me/${digits}`;

  if (!message) {
    return base;
  }

  return `${base}?text=${encodeURIComponent(message)}`;
}
