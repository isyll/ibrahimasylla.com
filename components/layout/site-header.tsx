import Link from "next/link";

import { Mark } from "@/components/brand/mark";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

import { Container } from "./container";
import { MobileNav } from "./mobile-nav";
import type { NavItem } from "./nav-links";
import { NavLinks } from "./nav-links";

export function SiteHeader({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const items: NavItem[] = [
    { href: "#approach", label: dict.nav.approach },
    { href: "#experience", label: dict.nav.experience },
    { href: "#work", label: dict.nav.work },
    { href: "#stack", label: dict.nav.stack },
    { href: "#contact", label: dict.nav.contact },
  ];

  return (
    <header className="site-header sticky top-0 z-50 bg-background">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href={`/${locale}`}
          aria-label={`${siteConfig.name}, ${dict.nav.home}`}
          className="inline-flex items-center gap-2.5"
        >
          <Mark className="size-7" />
          <span className="font-semibold tracking-tight max-[22rem]:hidden">
            {siteConfig.name}
          </span>
        </Link>

        <NavLinks items={items} label={dict.nav.label} />

        <div className="flex items-center gap-1.5">
          <LanguageSwitcher locale={locale} label={dict.language.label} />
          <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />
          <ThemeToggle label={dict.theme.label} />
          <MobileNav
            items={items}
            label={dict.nav.label}
            menuLabel={dict.nav.menu}
          />
        </div>
      </Container>
    </header>
  );
}
