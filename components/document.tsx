import type { ReactNode } from "react";

import { SiteAnalytics } from "@/components/analytics";

import "@/app/globals.css";

export function Document({
  lang,
  children,
}: {
  lang: string;
  children: ReactNode;
}) {
  return (
    <html lang={lang}>
      <body className="flex min-h-svh flex-col">
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
