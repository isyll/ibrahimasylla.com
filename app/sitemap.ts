import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { defaultLocale, locales } from "@/i18n/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((lang) => [lang, `${siteConfig.url}/${lang}`]),
  );
  const lastModified = new Date();

  return locales.map((lang) => ({
    url: `${siteConfig.url}/${lang}`,
    lastModified,
    changeFrequency: "monthly",
    priority: lang === defaultLocale ? 1 : 0.9,
    alternates: { languages: { ...languages, "x-default": languages.en } },
    images: [`${siteConfig.url}${siteConfig.portrait}`],
  }));
}
