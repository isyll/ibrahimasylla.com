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
      <ul className="flex rounded-full border bg-surface p-0.5 text-xs font-semibold">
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
                  "inline-flex h-7 items-center rounded-full px-2.5 transition-colors",
                  active
                    ? "bg-foreground text-white"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {value.toUpperCase()}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
