import { describe, expect, it } from "vitest";

import { buildJsonLd } from "@/components/json-ld";
import { siteConfig } from "@/config/site";
import { education } from "@/content/education";
import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { locales } from "@/i18n/config";
import { pick } from "@/i18n/localized";

describe("pick", () => {
  it("returns the value for the requested locale", () => {
    const value = { en: "Hello", fr: "Bonjour" };
    expect(pick(value, "en")).toBe("Hello");
    expect(pick(value, "fr")).toBe("Bonjour");
  });
});

describe("content integrity", () => {
  it("experiences are complete in every locale and ordered newest first", () => {
    expect(experiences.length).toBeGreaterThan(0);
    for (const item of experiences) {
      for (const locale of locales) {
        expect(item.role[locale]).toBeTruthy();
        expect(item.period[locale]).toHaveLength(2);
        expect(item.place[locale]).toBeTruthy();
        expect(item.arrangement[locale]).toBeTruthy();
        expect(item.highlights[locale].length).toBeGreaterThan(0);
        for (const project of item.projects) {
          expect(project.detail[locale]).toBeTruthy();
        }
      }
      expect(item.start <= item.end).toBe(true);
      expect(item.stack.length).toBeGreaterThan(0);
    }
    const ends = experiences.map((item) => item.end);
    expect([...ends].sort().reverse()).toEqual(ends);
  });

  it("projects have a description and absolute https links", () => {
    for (const project of projects) {
      expect(project.links.length).toBeGreaterThan(0);
      for (const link of project.links) {
        expect(link.href).toMatch(/^https:\/\//);
      }
      for (const locale of locales) {
        expect(project.description[locale]).toBeTruthy();
      }
    }
  });

  it("education and skills are populated, without duplicates", () => {
    expect(education.length).toBeGreaterThan(0);
    for (const group of skillGroups) {
      for (const locale of locales) {
        const items = group.items[locale];
        expect(items.length).toBeGreaterThan(0);
        expect(new Set(items).size).toBe(items.length);
      }
    }
  });

  it("offers a résumé in every locale", () => {
    for (const locale of locales) {
      const resume = siteConfig.resumes.find(
        (item) => item.language === locale,
      );
      expect(resume?.href).toMatch(/^\/cv\/.+\.pdf$/);
      expect(resume?.filename).toMatch(/\.pdf$/);
    }
  });
});

describe("structured data", () => {
  it.each(locales)(
    "describes the person, site and profile page (%s)",
    (locale) => {
      const data = buildJsonLd(locale);
      const types = data["@graph"].map((node) => node["@type"]);
      expect(types).toEqual(["Person", "WebSite", "ProfilePage"]);
      const person = data["@graph"][0];
      expect(person.name).toBe(siteConfig.name);
      expect(JSON.stringify(data)).not.toContain("worksFor");
    },
  );
});
