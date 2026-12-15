"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FoodImage } from "@/components/FoodImage";
import { HARI_OPERASIONAL } from "@/lib/mock-data";
import type { HariOperasional, Menu } from "@/types";

interface MenuByDayProps {
  menus: Menu[];
}

function MenuCard({ menu }: { menu: Menu }) {
  const hasAlergen =
    menu.alergen.trim() !== "" &&
    menu.alergen.trim().toLowerCase() !== "tidak ada" &&
    menu.alergen.trim() !== "-";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-cream shadow-xs transition-shadow hover:shadow-md">
      <div className="relative">
        <FoodImage
          src={menu.url_foto}
          alt={menu.nama_menu}
          subtitle={`${menu.hari} • ${menu.tanggal}`}
          className="aspect-[4/3] w-full"
        />
        <span className="absolute top-3 left-3 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-espresso shadow-2xs">
          {menu.hari}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold leading-snug text-espresso">
          {menu.nama_menu}
        </h3>
        <p className="mt-2 flex-1 text-base leading-relaxed text-cocoa">
          {menu.deskripsi}
        </p>

        <div className="mt-4 rounded-xl bg-oat/70 px-3.5 py-2.5 text-sm">
          <span className="font-semibold text-espresso">Info Alergen: </span>
          <span className={hasAlergen ? "font-medium text-terracotta-dark" : "text-cocoa"}>
            {menu.alergen || "Tidak ada"}
          </span>
        </div>

        <div className="mt-4 pt-3 border-t border-border-warm">
          <Link
            href="/paket"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-terracotta px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-terracotta-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
          >
            Lihat Paket &amp; Pesan
          </Link>
        </div>
      </div>
    </article>
  );
}

export function MenuByDay({ menus }: MenuByDayProps) {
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
      {/* Tab untuk Tablet & Desktop */}
      <div className="hidden md:block">
        <div
          role="tablist"
          aria-label="Pilih hari jadwal menu"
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
                className={`flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-base font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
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
            <div className="rounded-2xl border border-dashed border-border-warm bg-oat/40 p-10 text-center text-base text-cocoa">
              Belum ada menu terdaftar untuk hari {activeDay}.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {menusByDay[activeDay].map((menu) => (
                <MenuCard
                  key={`${menu.hari}-${menu.nama_menu}`}
                  menu={menu}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Akordion untuk HP (ramah pengguna usia lanjut, tombol besar) */}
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
                className="flex min-h-14 w-full items-center justify-between bg-oat/60 px-5 py-3.5 text-left transition-colors hover:bg-oat"
              >
                <div className="flex items-center gap-3">
                  <span className="font-display text-lg font-semibold text-espresso">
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
                  className={`h-6 w-6 text-cocoa transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {isOpen && (
                <div
                  id={`accordion-${hari}`}
                  className="grid gap-4 p-4"
                >
                  {dayMenus.length === 0 ? (
                    <p className="py-4 text-center text-base text-cocoa">
                      Belum ada menu untuk hari {hari}.
                    </p>
                  ) : (
                    dayMenus.map((menu) => (
                      <MenuCard
                        key={`${menu.hari}-${menu.nama_menu}`}
                        menu={menu}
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
