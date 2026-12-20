import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";
import { isLocale, locales } from "@/i18n/config";
import { pick } from "@/i18n/localized";

export const dynamic = "force-static";
export const alt = "Ibrahima Sylla, Software Engineer · Mobile & Web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontFile = (weight: 400 | 600) =>
  path.join(
    process.cwd(),
    "node_modules/@fontsource/source-sans-3/files",
    `source-sans-3-latin-${weight}-normal.woff`,
  );

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const colors = {
  background: "#f5f6f4",
  foreground: "#0f1b2d",
  muted: "#56626b",
  border: "#d9dfe2",
  teal: "#0e7c86",
  orange: "#e07a3f",
};

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "en";
  const [regular, semibold, portrait] = await Promise.all([
    readFile(fontFile(400)),
    readFile(fontFile(600)),
    readFile(path.join(process.cwd(), "public", siteConfig.portrait)),
  ]);
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;
  const domain = siteConfig.url.replace(/^https?:\/\/(www\.)?/, "");

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: colors.background,
        color: colors.foreground,
        fontFamily: "Source Sans 3",
        padding: "72px 80px 64px 132px",
      }}
    >
      <div
        style={{
          position: "absolute",
          display: "flex",
          left: 80,
          top: 0,
          bottom: 0,
          width: 2,
          backgroundColor: colors.border,
        }}
      />
      <div
        style={{
          position: "absolute",
          display: "flex",
          left: 80,
          top: 0,
          height: 370,
          width: 2,
          backgroundColor: colors.teal,
        }}
      />
      <div
        style={{
          position: "absolute",
          display: "flex",
          left: 72,
          top: 108,
          width: 18,
          height: 18,
          borderRadius: 999,
          backgroundColor: colors.orange,
        }}
      />
      <div
        style={{
          position: "absolute",
          display: "flex",
          left: 74,
          top: 364,
          width: 14,
          height: 14,
          borderRadius: 999,
          backgroundColor: colors.teal,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flex: 1,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 118,
              fontWeight: 600,
              lineHeight: 0.95,
              letterSpacing: -4,
            }}
          >
            <div style={{ display: "flex" }}>{siteConfig.givenName}</div>
            <div style={{ display: "flex" }}>{siteConfig.familyName}</div>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 30,
              fontSize: 30,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: colors.teal,
            }}
          >
            {pick(siteConfig.role, locale)}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 30,
              color: colors.muted,
            }}
          >
            Flutter · Next.js · Go · Spring Boot · Node.js
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 2,
            color: colors.muted,
          }}
        >
          {domain} · {pick(siteConfig.location, locale)}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          position: "relative",
          alignSelf: "center",
          marginTop: -40,
          width: 344,
          height: 344,
          padding: 10,
          borderRadius: 999,
          border: `2px solid ${colors.teal}`,
        }}
      >
        {/* biome-ignore lint/performance/noImgElement: ImageResponse renders plain img elements. */}
        <img
          src={portraitSrc}
          width={320}
          height={320}
          alt=""
          style={{ borderRadius: 999, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            display: "flex",
            top: 40,
            right: 22,
            width: 30,
            height: 30,
            borderRadius: 999,
            backgroundColor: colors.orange,
            border: `6px solid ${colors.background}`,
          }}
        />
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Source Sans 3", data: regular, style: "normal", weight: 400 },
        { name: "Source Sans 3", data: semibold, style: "normal", weight: 600 },
      ],
    },
  );
}
