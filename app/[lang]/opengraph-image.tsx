import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";
import { isLocale, locales } from "@/i18n/config";
import { pick } from "@/i18n/localized";

export const dynamic = "force-static";
export const alt = "Ibrahima Sylla, software engineer, mobile and web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "en";
  const portrait = await readFile(
    path.join(process.cwd(), "public", siteConfig.portrait),
  );
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;
  const domain = siteConfig.url.replace(/^https?:\/\/(www\.)?/, "");

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 64,
        padding: "0 96px",
        backgroundColor: "#ffffff",
        color: "#1c1c1c",
      }}
    >
      {/* biome-ignore lint/performance/noImgElement: ImageResponse renders plain img elements. */}
      <img
        src={portraitSrc}
        width={260}
        height={260}
        alt=""
        style={{ borderRadius: 999, objectFit: "cover" }}
      />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 80 }}>{siteConfig.name}</div>
        <div
          style={{
            display: "flex",
            marginTop: 16,
            fontSize: 36,
            color: "#5f6368",
          }}
        >
          {pick(siteConfig.role, locale)}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            fontSize: 30,
            color: "#0b6e78",
          }}
        >
          {domain}
        </div>
      </div>
    </div>,
    size,
  );
}
