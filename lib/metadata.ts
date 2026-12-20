import type { Metadata, Viewport } from "next";

import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { localeMeta, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export const themeColors = {
  light: "#f5f6f4",
  dark: "#0b1220",
} as const;

export const baseViewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: themeColors.light },
    { media: "(prefers-color-scheme: dark)", color: themeColors.dark },
  ],
};

export function localeMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  const path = `/${locale}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "technology",
    formatDetection: { email: false, address: false, telephone: false },
    alternates: {
      canonical: path,
      languages: { en: "/en", fr: "/fr", "x-default": "/en" },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "profile",
      firstName: siteConfig.givenName,
      lastName: siteConfig.familyName,
      username: "isyll",
      siteName: siteConfig.name,
      url: `${siteConfig.url}${path}`,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales
        .filter((value) => value !== locale)
        .map((value) => localeMeta[value].ogLocale),
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      creator: siteConfig.twitterHandle,
      site: siteConfig.twitterHandle,
    },
    appleWebApp: {
      title: siteConfig.name,
      statusBarStyle: "default",
    },
  };
}
