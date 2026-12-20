import Link from "next/link";

import type { Locale } from "@/i18n/config";
import { localeNames, locales } from "@/i18n/config";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  return (
    <nav aria-label={label}>
      <ul className="flex items-center font-mono text-xs">
        {locales.map((value) => {
          const active = value === locale;
          return (
            <li key={value}>
              <Link
                href={`/${value}`}
                hrefLang={value}
                lang={value}
                aria-current={active ? "page" : undefined}
                title={localeNames[value]}
                className={cn(
                  "inline-flex h-9 items-center rounded-md px-2 tracking-[0.08em] uppercase transition-colors",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <span aria-hidden="true">{value}</span>
                <span className="sr-only">{localeNames[value]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
