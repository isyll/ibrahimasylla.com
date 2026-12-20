import type { Metadata } from "next";
import Link from "next/link";

import { Document } from "@/components/document";
import { defaultLocale, localeNames, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export const metadata: Metadata = {
  title: getDictionary(defaultLocale).notFound.title,
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <Document lang={defaultLocale}>
      <main className="flex flex-1 items-center justify-center px-6 py-20">
        <div className="max-w-md space-y-10 text-center">
          {locales.map((locale) => {
            const dict = getDictionary(locale);
            return (
              <div key={locale} lang={locale}>
                <p className="text-sm text-muted-foreground">404</p>
                <h1 className="mt-2 text-2xl font-semibold">
                  {dict.notFound.title}
                </h1>
                <p className="mt-2 text-muted-foreground">
                  {dict.notFound.body}
                </p>
                <Link
                  href={`/${locale}`}
                  hrefLang={locale}
                  className="mt-6 inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-white transition-colors hover:bg-brand-strong"
                >
                  {dict.notFound.home} · {localeNames[locale]}
                </Link>
              </div>
            );
          })}
        </div>
      </main>
    </Document>
  );
}
