import { buildWhatsAppUrl, siteConfig } from "@/lib/site";

export function WhatsAppButton() {
  const href = buildWhatsAppUrl(
    siteConfig.whatsapp.phoneNumber,
    siteConfig.whatsapp.defaultMessage,
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={siteConfig.whatsapp.label}
      title={siteConfig.whatsapp.label}
      className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#1E9E52] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-espresso/20 transition-all hover:-translate-y-0.5 hover:bg-[#188644] focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5 shrink-0"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.7-1.45 1.34-2.01 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.73-.64-3.04-1.31-5.03-4.38-5.18-4.58-.15-.2-1.24-1.65-1.24-3.15s.78-2.24 1.06-2.54c.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.09.93 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.17 1.43z" />
      </svg>
      <span className="hidden sm:inline">{siteConfig.whatsapp.label}</span>
    </a>
  );
}
