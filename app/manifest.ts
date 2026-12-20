import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { themeColors } from "@/lib/metadata";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const dict = getDictionary(defaultLocale);

  return {
    id: "/",
    name: siteConfig.name,
    short_name: "I. Sylla",
    description: dict.meta.description,
    lang: "en",
    dir: "ltr",
    start_url: `/${defaultLocale}`,
    scope: "/",
    display: "browser",
    background_color: themeColors.light,
    theme_color: themeColors.light,
    categories: ["portfolio", "developer"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
