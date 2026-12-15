import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-warm bg-oat text-espresso">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-terracotta" />
              <span className="font-display text-lg font-semibold text-espresso">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-sm font-medium text-terracotta">
              {siteConfig.tagline}
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-cocoa">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-espresso">
              Navigasi
            </h2>
            <ul className="mt-3 space-y-2">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-cocoa transition-colors hover:text-terracotta"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-espresso">
              Informasi &amp; Jam Buka
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-cocoa">
              <li>{siteConfig.contact.address}</li>
              <li>{siteConfig.contact.hours}</li>
              <li>{siteConfig.contact.phoneDisplay}</li>
              <li>{siteConfig.contact.email}</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border-warm pt-6 text-center text-xs text-cocoa sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>
            &copy; {currentYear} {siteConfig.name}. Semua hak dilindungi.
          </p>
          <div className="mt-2 flex items-center justify-center gap-4 sm:mt-0 sm:justify-end">
            <Link
              href="/privasi"
              className="underline-offset-4 transition-colors hover:text-terracotta hover:underline"
            >
              Kebijakan Privasi
            </Link>
            <span>Disajikan hangat setiap hari.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
