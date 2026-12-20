import { sameAs, siteConfig } from "@/config/site";
import { education } from "@/content/education";
import { featuredProject } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { tech } from "@/content/tech";
import type { Locale } from "@/i18n/config";
import { localeMeta } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

function knowsAbout(locale: Locale): string[] {
  const labels = skillGroups
    .flatMap((group) => group.items)
    .map((key) => {
      const { label } = tech[key];
      return typeof label === "string" ? label : pick(label, locale);
    });
  return [...new Set(labels)];
}

export function buildJsonLd(locale: Locale) {
  const dict = getDictionary(locale);
  const url = `${siteConfig.url}/${locale}`;
  const personId = `${siteConfig.url}/#person`;
  const websiteId = `${siteConfig.url}/#website`;
  const inLanguage = localeMeta[locale].htmlLang;

  const schools = [
    ...new Map(
      education.map((item) => [
        pick(item.school, locale),
        {
          "@type": "EducationalOrganization",
          name: pick(item.school, locale),
        },
      ]),
    ).values(),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        givenName: siteConfig.givenName,
        familyName: siteConfig.familyName,
        url: siteConfig.url,
        image: {
          "@type": "ImageObject",
          url: `${siteConfig.url}${siteConfig.portrait}`,
          width: 960,
          height: 960,
        },
        email: `mailto:${siteConfig.email}`,
        jobTitle: pick(siteConfig.jobTitle, locale),
        description: dict.meta.description,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Sicap Mbao",
          addressLocality: "Dakar",
          addressCountry: "SN",
        },
        knowsAbout: knowsAbout(locale),
        knowsLanguage: [
          { "@type": "Language", name: "French", alternateName: "fr" },
          { "@type": "Language", name: "Wolof", alternateName: "wo" },
          { "@type": "Language", name: "English", alternateName: "en" },
        ],
        alumniOf: schools,
        sameAs: [...sameAs, featuredProject.packageUrl],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteConfig.url,
        name: siteConfig.name,
        inLanguage: ["en", "fr"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: dict.meta.title,
        description: dict.meta.description,
        inLanguage,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
      },
    ],
  };
}

export function JsonLd({ locale }: { locale: Locale }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD is serialized from static, trusted data.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(buildJsonLd(locale)).replace(/</g, "\\u003c"),
      }}
    />
  );
}
