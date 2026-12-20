import Link from "next/link";

import type { Locale } from "@/i18n/config";
import { localeNames, locales } from "@/i18n/config";

export function LanguageSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  return (
    <nav aria-label={label}>
      <ul className="flex gap-3">
        {locales.map((value) => (
          <li key={value}>
            {value === locale ? (
              <span aria-current="page" title={localeNames[value]}>
                {value.toUpperCase()}
              </span>
            ) : (
              <Link
                href={`/${value}`}
                hrefLang={value}
                lang={value}
                title={localeNames[value]}
              >
                {value.toUpperCase()}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
