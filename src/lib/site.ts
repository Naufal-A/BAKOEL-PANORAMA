import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Bakoel",
  tagline: "Hangatnya Sajian Rumahan",
  description:
    "Hidangan rumahan hangat dengan bahan segar pilihan untuk menemani setiap momen bersantap Anda.",
  navItems: [
    { label: "Beranda", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Paket", href: "/paket" },
    { label: "Kontak", href: "/kontak" },
  ],
  whatsapp: {
    phoneNumber: "6281234567890",
    defaultMessage: "Halo Bakoel, saya ingin bertanya atau memesan hidangan.",
    label: "Pesan via WhatsApp",
  },
  contact: {
    address: "Jl. Kuliner Hangat No. 12, Jakarta",
    hours: "Setiap Hari, 08.00 – 21.00 WIB",
    phoneDisplay: "+62 812-3456-7890",
    email: "halo@bakoel.id",
  },
};

/**
 * Builds a wa.me link with an optional URL-encoded prefilled message.
 */
export function buildWhatsAppUrl(phoneNumber: string, message?: string): string {
  const digits = phoneNumber.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;

  if (!message) {
    return base;
  }

  return `${base}?text=${encodeURIComponent(message)}`;
}
