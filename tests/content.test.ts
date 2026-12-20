import { describe, expect, it } from "vitest";

import { buildJsonLd } from "@/components/json-ld";
import { siteConfig } from "@/config/site";
import { education } from "@/content/education";
import { experiences } from "@/content/experience";
import { principles } from "@/content/principles";
import { featuredProject, projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { tech } from "@/content/tech";
import { locales } from "@/i18n/config";
import { pick } from "@/i18n/localized";
import { highlight } from "@/lib/highlight";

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

  it("projects link to absolute https URLs", () => {
    for (const project of [featuredProject, ...projects]) {
      expect(project.url).toMatch(/^https:\/\//);
      for (const locale of locales) {
        expect(project.description[locale]).toBeTruthy();
        expect(project.category[locale]).toBeTruthy();
      }
    }
    expect(featuredProject.packageUrl).toMatch(/^https:\/\/pub\.dev\//);
  });

  it("education, principles and skills are populated", () => {
    expect(education.length).toBeGreaterThan(0);
    expect(principles).toHaveLength(4);
    expect(skillGroups.every((group) => group.items.length > 0)).toBe(true);
  });

  it("every referenced technology is defined and has a visual", () => {
    const used = [
      ...experiences.flatMap((item) => item.stack),
      ...featuredProject.stack,
      ...projects.flatMap((project) => project.stack),
      ...skillGroups.flatMap((group) => group.items),
    ];
    for (const key of used) {
      expect(tech).toHaveProperty(key);
      const entry: (typeof tech)[keyof typeof tech] = tech[key];
      expect("icon" in entry || "glyph" in entry).toBe(true);
    }
  });

  it("no technology is listed twice in the same group", () => {
    for (const group of skillGroups) {
      expect(new Set(group.items).size).toBe(group.items.length);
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

describe("highlight", () => {
  it("keeps the source text intact", () => {
    for (const code of [
      featuredProject.sample.before,
      featuredProject.sample.after,
    ]) {
      const rebuilt = highlight(code)
        .map((line) => line.tokens.map((token) => token.text).join(""))
        .join("\n");
      expect(rebuilt).toBe(code);
    }
  });

  it("classifies keywords, types, strings and interpolation", () => {
    const [{ tokens }] = highlight("final msg = 'Hello, $who!';");
    expect(tokens).toContainEqual({
      kind: "keyword",
      text: "final ",
      column: 0,
    });
    expect(tokens).toContainEqual(
      expect.objectContaining({ kind: "plain", text: "$who" }),
    );
    expect(tokens.some((token) => token.kind === "string")).toBe(true);
    expect(highlight("String s")[0].tokens[0]).toEqual({
      kind: "type",
      text: "String ",
      column: 0,
    });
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
