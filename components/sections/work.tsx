import { ArrowUpRight } from "lucide-react";

import { Section } from "@/components/layout/section";
import { siteConfig } from "@/config/site";
import type { Project } from "@/content/projects";
import { projects } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";
import { cn } from "@/lib/utils";

function Links({ project, strong }: { project: Project; strong?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {project.links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener"
            className={cn(
              "group inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors",
              strong
                ? "bg-foreground text-white hover:bg-brand-strong"
                : "border bg-surface hover:border-foreground/40",
            )}
          >
            {link.label}
            <ArrowUpRight aria-hidden="true" className="nudge size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Work({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id="work" title={dict.work.title}>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) =>
          project.facts ? (
            <article
              key={project.name}
              className="card card-hover grid gap-8 p-6 sm:p-8 md:col-span-2 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:p-10"
            >
              <div className="flex flex-col">
                <p className="text-sm text-muted-foreground">{project.year}</p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
                  {project.name}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                  {pick(project.description, locale)}
                </p>
                <div className="mt-5">
                  <Tags items={project.stack} />
                </div>
                <div className="mt-8 md:mt-auto md:pt-8">
                  <Links project={project} strong />
                </div>
              </div>
              <ol className="grid content-center gap-3 rounded-2xl bg-brand-soft p-5 sm:p-6">
                {pick(project.facts, locale).map((fact, index) => (
                  <li key={fact} className="flex items-baseline gap-4">
                    <span className="text-sm font-semibold text-brand tabular-nums">
                      0{index + 1}
                    </span>
                    <span>{fact}</span>
                  </li>
                ))}
              </ol>
            </article>
          ) : (
            <article
              key={project.name}
              className="card card-hover flex flex-col p-6 sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-semibold tracking-tight">
                  {project.name}
                </h3>
                <span className="text-sm text-muted-foreground">
                  {project.year}
                </span>
              </div>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {pick(project.description, locale)}
              </p>
              <div className="mt-4">
                <Tags items={project.stack} />
              </div>
              <div className="mt-6 pt-1 md:mt-auto md:pt-6">
                <Links project={project} />
              </div>
            </article>
          ),
        )}
      </div>
      <a
        href={siteConfig.social.github}
        target="_blank"
        rel="noopener"
        className="group mt-8 inline-flex items-center gap-1.5 font-medium text-brand"
      >
        <span className="link">{dict.work.more}</span>
        <ArrowUpRight aria-hidden="true" className="nudge size-4" />
      </a>
    </Section>
  );
}
