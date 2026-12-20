import type { Localized } from "@/i18n/localized";

function normalizeUrl(url: string): string {
  return url.replace(/\/+$/, "");
}

export interface Resume {
  href: string;
  filename: string;
  language: string;
}

export const siteConfig = {
  name: "Ibrahima Sylla",
  givenName: "Ibrahima",
  familyName: "Sylla",
  available: true,
  role: {
    en: "Software Engineer · Mobile & Web",
    fr: "Ingénieur logiciel · Mobile & Web",
  } as Localized,
  jobTitle: { en: "Software Engineer", fr: "Ingénieur logiciel" } as Localized,
  location: { en: "Dakar, Senegal", fr: "Dakar, Sénégal" } as Localized,
  coordinates: {
    en: "14°41′ N · 17°27′ W",
    fr: "14°41′ N · 17°27′ O",
  } as Localized,
  url: normalizeUrl(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ibrahimasylla.com",
  ),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "isyll711@gmail.com",
  portrait: "/images/portrait.jpg",
  resumes: [
    {
      href: "/cv/ibrahima-sylla-fr.pdf",
      filename: "Ibrahima-Sylla-CV-FR.pdf",
      language: "fr",
    },
    {
      href: "/cv/ibrahima-sylla-en.pdf",
      filename: "Ibrahima-Sylla-Resume-EN.pdf",
      language: "en",
    },
  ] as Resume[],
  social: {
    github: "https://github.com/isyll",
    linkedin: "https://www.linkedin.com/in/ibrahima-sylla-9931a61ba/",
    x: "https://x.com/ibrahimasylla_",
  },
  source: "https://github.com/isyll/ibrahimasylla.com",
  twitterHandle: "@ibrahimasylla_",
  gaId: process.env.NEXT_PUBLIC_GA_ID,
};

export function resumeFor(language: string): Resume {
  return (
    siteConfig.resumes.find((resume) => resume.language === language) ??
    siteConfig.resumes[0]
  );
}

export type SocialKey = "github" | "linkedin" | "x";

export const socialLinks: { key: SocialKey; label: string; href: string }[] = [
  { key: "github", label: "GitHub", href: siteConfig.social.github },
  { key: "linkedin", label: "LinkedIn", href: siteConfig.social.linkedin },
  { key: "x", label: "X", href: siteConfig.social.x },
];

export const sameAs = socialLinks.map((link) => link.href);
