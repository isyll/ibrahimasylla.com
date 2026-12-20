import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Work } from "@/components/sections/work";
import { resumeFor, siteConfig, socialLinks } from "@/config/site";
import { education } from "@/content/education";
import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

describe.each(locales)("sections (%s)", (locale) => {
  const dict = getDictionary(locale);

  it("Hero renders the name, portrait and a résumé download", () => {
    render(<Hero locale={locale} dict={dict} />);
    expect(
      screen.getByRole("heading", { level: 1, name: siteConfig.name }),
    ).toBeInTheDocument();
    expect(screen.getByAltText(dict.hero.portraitAlt)).toBeInTheDocument();
    const resume = screen.getByRole("link", { name: dict.hero.resume });
    expect(resume).toHaveAttribute("href", resumeFor(locale).href);
    expect(resume).toHaveAttribute("download", resumeFor(locale).filename);
    expect(
      screen.getByRole("link", { name: siteConfig.email }),
    ).toHaveAttribute("href", `mailto:${siteConfig.email}`);
  });

  it("Experience lists every position", () => {
    render(<Experience locale={locale} dict={dict} />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(
      experiences.length,
    );
    expect(screen.getByText("Kayfay")).toBeInTheDocument();
  });

  it("Work lists every project with its links", () => {
    render(<Work locale={locale} dict={dict} />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(
      projects.length,
    );
    for (const project of projects) {
      for (const link of project.links) {
        expect(
          screen
            .getAllByRole("link", { name: link.label })
            .map((el) => el.getAttribute("href")),
        ).toContain(link.href);
      }
    }
  });

  it("Skills lists every group and the spoken languages", () => {
    render(<Skills locale={locale} dict={dict} />);
    for (const group of skillGroups) {
      expect(screen.getByText(group.label[locale])).toBeInTheDocument();
    }
    expect(screen.getByText(dict.skills.languagesValue)).toBeInTheDocument();
  });

  it("Education lists every degree", () => {
    render(<Education locale={locale} dict={dict} />);
    for (const item of education) {
      expect(screen.getByText(item.degree[locale])).toBeInTheDocument();
    }
  });

  it("Contact exposes the email, both résumés and every social link", () => {
    render(<Contact dict={dict} />);
    expect(
      screen.getByRole("link", { name: siteConfig.email }),
    ).toHaveAttribute("href", `mailto:${siteConfig.email}`);
    const resumes = screen
      .getAllByRole("link")
      .filter((link) => link.hasAttribute("download"));
    expect(resumes).toHaveLength(siteConfig.resumes.length);
    for (const link of socialLinks) {
      expect(screen.getByRole("link", { name: link.label })).toHaveAttribute(
        "href",
        link.href,
      );
    }
  });
});
