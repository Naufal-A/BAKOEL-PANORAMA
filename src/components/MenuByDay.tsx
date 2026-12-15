"use client";

import { useMemo, useState } from "react";
import { FoodImage } from "@/components/FoodImage";
import { formatRupiah } from "@/lib/format";
import { HARI_OPERASIONAL } from "@/lib/mock-data";
import { buildWhatsAppUrl } from "@/lib/site";
import type { HariOperasional, Menu } from "@/types";

interface MenuByDayProps {
  menus: Menu[];
  whatsappNumber: string;
}

function MenuCard({
  menu,
  whatsappNumber,
}: {
  menu: Menu;
  whatsappNumber: string;
}) {
  const waHref = buildWhatsAppUrl(
    whatsappNumber,
    `Halo Bakoel, saya ingin pesan menu ${menu.nama} (${menu.hari}) seharga ${formatRupiah(menu.harga)}.`,
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-cream shadow-sm transition-shadow hover:shadow-md">
      <div className="relative">
        <FoodImage
          src={menu.fotoUrl}
          alt={menu.nama}
          subtitle={menu.kategori}
          className="aspect-[4/3] w-full"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-cream/95 px-2.5 py-1 text-xs font-medium text-espresso shadow-xs backdrop-blur-xs">
            {menu.kategori}
          </span>
          {menu.label && (
            <span className="rounded-full bg-saffron px-2.5 py-1 text-xs font-semibold text-espresso shadow-xs">
              {menu.label}
            </span>
          )}
        </div>
        {!menu.tersedia && (
          <span className="absolute top-3 right-3 rounded-full bg-espresso/85 px-2.5 py-1 text-xs font-medium text-cream">
            Habis
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-snug text-espresso">
            {menu.nama}
          </h3>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa">
          {menu.deskripsi}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border-warm pt-4">
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-cocoa">
              Harga per porsi
            </span>
            <span className="font-display text-lg font-bold text-terracotta">
              {formatRupiah(menu.harga)}
            </span>
          </div>

          {menu.tersedia ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-terracotta px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-terracotta-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              Pesan
            </a>
          ) : (
            <span className="inline-flex cursor-not-allowed items-center justify-center rounded-xl bg-oat px-4 py-2 text-xs font-medium text-cocoa/70">
              Tidak Tersedia
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function MenuByDay({ menus, whatsappNumber }: MenuByDayProps) {
  const [activeDay, setActiveDay] = useState<HariOperasional>("Senin");
  const [openDays, setOpenDays] = useState<Record<HariOperasional, boolean>>({
    Senin: true,
    Selasa: false,
    Rabu: false,
    Kamis: false,
    Jumat: false,
    Sabtu: false,
  });

  const menusByDay = useMemo(() => {
    const grouped: Record<HariOperasional, Menu[]> = {
      Senin: [],
      Selasa: [],
      Rabu: [],
      Kamis: [],
      Jumat: [],
      Sabtu: [],
    };
    for (const item of menus) {
      if (grouped[item.hari]) {
        grouped[item.hari].push(item);
      }
    }
    return grouped;
  }, [menus]);

  function toggleAccordion(day: HariOperasional) {
    setOpenDays((prev) => ({ ...prev, [day]: !prev[day] }));
  }

  return (
    <div>
      {/* Tampilan Tab untuk Tablet & Desktop */}
      <div className="hidden md:block">
        <div
          role="tablist"
          aria-label="Pilih hari menu"
          className="flex flex-wrap gap-2 rounded-2xl border border-border-warm bg-oat/70 p-2"
        >
          {HARI_OPERASIONAL.map((hari) => {
            const isSelected = activeDay === hari;
            const count = menusByDay[hari].length;

            return (
              <button
                key={hari}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${hari}`}
                id={`tab-${hari}`}
                onClick={() => setActiveDay(hari)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                  isSelected
                    ? "bg-terracotta text-cream shadow-sm"
                    : "text-cocoa hover:bg-cream/80 hover:text-espresso"
                }`}
              >
                <span>{hari}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    isSelected
                      ? "bg-cream/20 text-cream"
                      : "bg-cream text-cocoa"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${activeDay}`}
          aria-labelledby={`tab-${activeDay}`}
          className="mt-8"
        >
          {menusByDay[activeDay].length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border-warm bg-oat/40 p-10 text-center text-sm text-cocoa">
              Belum ada menu terdaftar untuk hari {activeDay}.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {menusByDay[activeDay].map((menu) => (
                <MenuCard
                  key={menu.id}
                  menu={menu}
                  whatsappNumber={whatsappNumber}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tampilan Akordion untuk HP */}
      <div className="space-y-3 md:hidden">
        {HARI_OPERASIONAL.map((hari) => {
          const isOpen = openDays[hari];
          const dayMenus = menusByDay[hari];

          return (
            <div
              key={hari}
              className="overflow-hidden rounded-2xl border border-border-warm bg-cream shadow-xs"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`accordion-${hari}`}
                onClick={() => toggleAccordion(hari)}
                className="flex w-full items-center justify-between bg-oat/60 px-4 py-3.5 text-left transition-colors hover:bg-oat"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-base font-semibold text-espresso">
                    {hari}
                  </span>
                  <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs font-medium text-cocoa">
                    {dayMenus.length} menu
                  </span>
                </div>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-5 w-5 text-cocoa transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {isOpen && (
                <div
                  id={`accordion-${hari}`}
                  className="grid gap-4 p-4 sm:grid-cols-2"
                >
                  {dayMenus.length === 0 ? (
                    <p className="py-4 text-center text-sm text-cocoa">
                      Belum ada menu untuk hari {hari}.
                    </p>
                  ) : (
                    dayMenus.map((menu) => (
                      <MenuCard
                        key={menu.id}
                        menu={menu}
                        whatsappNumber={whatsappNumber}
                      />
                    ))
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
