"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { LOCALE_COOKIE, localeNames, locales, type Locale } from "@/i18n/config";

/** Mémorise la langue choisie pour les prochaines visites (1 an). */
function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/** Sélecteur de langue : FR / DE / EN. Le choix est mémorisé dans un cookie. */
export default function LanguageSwitcher({
  lang,
  label,
  placement = "down",
}: {
  lang: Locale;
  label: string;
  /** Sens d'ouverture de la liste (« up » dans le pied de page). */
  placement?: "down" | "up";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const choose = (next: Locale) => {
    setOpen(false);
    if (next === lang) return;
    rememberLocale(next);
    // Même page, autre langue : /fr/courses?type=trail → /de/courses?type=trail
    const rest = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "");
    router.push(`/${next}${rest}${window.location.search}${window.location.hash}`);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={`${label} : ${localeNames[lang]}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 p-2 text-xs uppercase tracking-[0.2em] text-white transition-colors duration-[250ms] hover:text-rouge focus-visible:text-rouge"
      >
        {lang}
        <ChevronDown
          aria-hidden
          strokeWidth={1.5}
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          className={`absolute z-10 w-40 overflow-hidden bg-gris-menu py-1 text-white shadow-lg ${placement === "up" ? "bottom-full left-0 mb-2 sm:left-auto sm:right-0" : "right-0 top-full mt-2"}`}
        >
          {locales.map((l) => (
            <li key={l}>
              <button
                type="button"
                lang={l}
                onClick={() => choose(l)}
                className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors duration-200 hover:text-gris-survol hover:underline hover:underline-offset-4"
              >
                {localeNames[l]}
                {l === lang && <Check aria-hidden className="h-4 w-4" strokeWidth={1.5} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
