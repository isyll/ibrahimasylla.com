import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Approach } from "@/components/sections/approach";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Stack } from "@/components/sections/stack";
import { Work } from "@/components/sections/work";
import { resumeFor, siteConfig, socialLinks } from "@/config/site";
import { education } from "@/content/education";
import { experiences } from "@/content/experience";
import { principles } from "@/content/principles";
import { featuredProject, projects } from "@/content/projects";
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
    const resume = screen.getByRole("link", {
      name: new RegExp(dict.hero.resume),
    });
    expect(resume).toHaveAttribute("href", resumeFor(locale).href);
    expect(resume).toHaveAttribute("download", resumeFor(locale).filename);
    expect(
      screen.getByRole("link", { name: siteConfig.email }),
    ).toHaveAttribute("href", `mailto:${siteConfig.email}`);
  });

  it("Approach lists every principle", () => {
    render(<Approach locale={locale} dict={dict} />);
    expect(
      screen.getByRole("heading", { level: 2, name: dict.approach.title }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(
      principles.length,
    );
  });

  it("Experience lists every position", () => {
    render(<Experience locale={locale} dict={dict} />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(
      experiences.length,
    );
    expect(screen.getByText("Kayfay")).toBeInTheDocument();
  });

  it("Work shows the before/after sample and links every project", () => {
    render(<Work locale={locale} dict={dict} />);
    expect(
      screen.getByRole("heading", { name: featuredProject.name }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", {
        name: `${dict.work.after} · ${featuredProject.sample.file}`,
      }),
    ).toHaveTextContent("Hello, $who!");
    for (const project of projects) {
      const heading = screen.getByRole("heading", { name: project.name });
      expect(heading.closest("a")).toHaveAttribute("href", project.url);
    }
  });

  it("Stack groups its tools with icons", () => {
    const { container } = render(<Stack locale={locale} dict={dict} />);
    expect(container.querySelectorAll("li svg").length).toBeGreaterThan(20);
  });

  it("Education lists every degree", () => {
    render(<Education locale={locale} dict={dict} />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(
      education.length,
    );
  });

  it("Contact exposes the email, both résumés and every social link", () => {
    render(<Contact dict={dict} />);
    expect(
      screen.getByRole("link", { name: siteConfig.email }),
    ).toHaveAttribute("href", `mailto:${siteConfig.email}`);
    const lists = screen.getAllByRole("list");
    expect(within(lists[0]).getAllByRole("link")).toHaveLength(
      siteConfig.resumes.length,
    );
    expect(within(lists[1]).getAllByRole("link")).toHaveLength(
      socialLinks.length,
    );
  });
});
