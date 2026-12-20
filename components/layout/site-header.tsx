import { LanguageSwitcher } from "@/components/language-switcher";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

import { Container } from "./container";

export function SiteHeader({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const items = [
    { href: "#experience", label: dict.nav.experience },
    { href: "#work", label: dict.nav.work },
    { href: "#skills", label: dict.nav.skills },
    { href: "#education", label: dict.nav.education },
    { href: "#contact", label: dict.nav.contact },
  ];

  return (
    <header className="border-b text-sm">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
        <nav aria-label={dict.nav.label}>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-foreground no-underline hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSwitcher locale={locale} label={dict.language.label} />
      </Container>
    </header>
  );
}
