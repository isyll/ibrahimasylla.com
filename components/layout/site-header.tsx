import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

import { Container } from "./container";
import { HeaderNav } from "./header-nav";

export function SiteHeader({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const items = [
    { id: "experience", label: dict.nav.experience },
    { id: "work", label: dict.nav.work },
    { id: "skills", label: dict.nav.skills },
    { id: "education", label: dict.nav.education },
    { id: "contact", label: dict.nav.contact },
  ];

  return (
    <header className="site-header sticky top-0 z-50 bg-background/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href={`/${locale}`}
          aria-label={`${siteConfig.name}, ${dict.nav.home}`}
          className="flex items-center gap-2.5 font-semibold tracking-tight"
        >
          <Logo className="size-8" />
          <span className="max-[22rem]:hidden">{siteConfig.name}</span>
        </Link>
        <HeaderNav
          items={items}
          label={dict.nav.label}
          menuLabel={dict.nav.menu}
        >
          <LanguageSwitcher locale={locale} label={dict.language.label} />
        </HeaderNav>
      </Container>
    </header>
  );
}
