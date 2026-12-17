"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Languages } from "lucide-react";

const LANG_OPTIONS = [
  { id: "zh", label: "中文" },
  { id: "en", label: "EN" },
  { id: "ja", label: "日本語" },
  { id: "ko", label: "한국어" },
  { id: "fr", label: "Français" },
  { id: "de", label: "Deutsch" },
] as const;

export function Header() {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();
  const current = LANG_OPTIONS.find((l) => l.id === locale) ?? LANG_OPTIONS[1];

  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Aixuno Compress" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-emerald-400 text-sm font-bold text-white">
            F
          </span>
          <span className="hidden text-lg font-bold text-gray-900 sm:block">Aixuno Compress</span>
        </Link>

        <nav className="flex items-center gap-1 text-sm text-gray-600">
          <Link
            href="/"
            className="hidden rounded-lg px-3 py-2 transition-colors hover:bg-gray-100 hover:text-gray-900 sm:block"
          >
            {t("home")}
          </Link>
          <Link
            href="/tools"
            className="rounded-lg px-3 py-2 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            {t("tools")}
          </Link>
          <Link
            href="/guides"
            className="rounded-lg px-3 py-2 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            {t("guides")}
          </Link>
          {/* 下拉式语言切换（对齐主站 aixuno.com） */}
          <div className="group relative ml-2">
            <button
              type="button"
              aria-haspopup="true"
              className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-[13.5px] font-semibold text-gray-700 transition-colors hover:border-primary hover:text-primary"
            >
              <Languages className="h-3.5 w-3.5" />
              {current.label}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" className="h-3 w-3">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <div className="invisible absolute right-0 top-[calc(100%+8px)] z-50 min-w-[150px] rounded-xl border border-gray-200 bg-white p-1.5 opacity-0 shadow-[0_12px_32px_rgba(0,0,0,0.14)] transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              {LANG_OPTIONS.map((l) =>
                l.id === locale ? (
                  <span
                    key={l.id}
                    aria-current="true"
                    className="block cursor-default rounded-lg bg-primary/10 px-3 py-2 text-[13.5px] font-bold text-primary"
                  >
                    {l.label}
                  </span>
                ) : (
                  <Link
                    key={l.id}
                    href={pathname}
                    locale={l.id}
                    className="block rounded-lg px-3 py-2 text-[13.5px] font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
                  >
                    {l.label}
                  </Link>
                ),
              )}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
