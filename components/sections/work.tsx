import { ArrowUpRight, Terminal } from "@phosphor-icons/react/dist/ssr";

import { CodeCompare } from "@/components/code-compare";
import { CopyButton } from "@/components/copy-button";
import { Row, Section } from "@/components/layout/section";
import { TechIcon, techLabel } from "@/components/tech";
import { siteConfig } from "@/config/site";
import { featuredProject, projects } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";
import { highlight } from "@/lib/highlight";

function lineCount(code: string, label: string) {
  return `${code.split("\n").length} ${label}`;
}

function Featured({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const project = featuredProject;
  const { sample } = project;

  return (
    <Row
      node="item"
      aside={
        <p className="eyebrow">
          <span className="md:block">{project.year}</span>{" "}
          <span className="md:block">{pick(project.category, locale)}</span>
        </p>
      }
    >
      <article>
        <h3 className="font-mono text-xl leading-7 font-semibold">
          {project.name}
        </h3>
        <p className="mt-2 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {pick(project.description, locale)}
        </p>

        <ul className="mt-4 grid max-w-3xl gap-x-6 gap-y-1.5 sm:grid-cols-3">
          {pick(project.facts, locale).map((fact) => (
            <li
              key={fact}
              className="relative pl-4 text-[0.9375rem] leading-snug before:absolute before:top-[0.6em] before:left-0 before:h-px before:w-2 before:bg-brand"
            >
              {fact.split(/(--[\w-]+)/).map((part) =>
                part.startsWith("--") ? (
                  <code
                    key={part}
                    className="font-mono text-[0.85em] whitespace-nowrap"
                  >
                    {part}
                  </code>
                ) : (
                  part
                ),
              )}
            </li>
          ))}
        </ul>

        <figure className="mt-7">
          <CodeCompare
            file={sample.file}
            groupLabel={sample.file}
            panes={[
              {
                key: "before",
                label: dict.work.before,
                meta: lineCount(sample.before, dict.work.lines),
                lines: highlight(sample.before),
              },
              {
                key: "after",
                label: dict.work.after,
                meta: lineCount(sample.after, dict.work.lines),
                lines: highlight(sample.after),
              },
            ]}
          />
          <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
            {dict.work.caption}
          </figcaption>
        </figure>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="flex h-11 max-w-full min-w-0 items-center gap-2 rounded-md border bg-surface pr-1 pl-3">
            <Terminal
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground"
            />
            <span className="sr-only">{dict.work.install}</span>
            <code className="truncate font-mono text-[0.8125rem]">
              {project.install}
            </code>
            <CopyButton
              value={project.install}
              label={dict.work.copy}
              copiedLabel={dict.work.copied}
              className="text-muted-foreground hover:bg-muted hover:text-foreground"
            />
          </div>
          <a
            href={project.url}
            target="_blank"
            rel="noopener"
            className="group inline-flex h-11 items-center gap-1.5 rounded-md border bg-surface px-4 text-sm transition-colors hover:border-brand hover:text-brand"
          >
            {dict.work.source}
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            href={project.packageUrl}
            target="_blank"
            rel="noopener"
            className="group inline-flex h-11 items-center gap-2 rounded-md border bg-surface px-4 text-sm transition-colors hover:border-brand hover:text-brand"
          >
            <TechIcon name="dart" className="size-3.5" />
            pub.dev
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </article>
    </Row>
  );
}

export function Work({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id="work" index="03" title={dict.work.title}>
      <Featured locale={locale} dict={dict} />

      <ul className="mt-14 md:mt-16">
        {projects.map((project, index) => (
          <li key={project.name} className="pb-8">
            <Row
              node="item"
              delay={index * 0.06}
              aside={<p className="eyebrow">{project.year}</p>}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener"
                className="group grid gap-x-6 gap-y-2 sm:grid-cols-[minmax(0,1fr)_auto]"
              >
                <div>
                  <h3 className="flex items-center gap-2 text-lg leading-7 font-semibold transition-colors group-hover:text-brand">
                    {project.name}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                    />
                  </h3>
                  <p className="mt-0.5 leading-relaxed text-muted-foreground">
                    <span className="text-foreground">
                      {pick(project.category, locale)}
                    </span>
                    {" · "}
                    {pick(project.description, locale)}
                  </p>
                </div>
                <ul className="flex items-center gap-3 self-center text-muted-foreground">
                  {project.stack.map((key) => (
                    <li key={key} title={techLabel(key, locale)}>
                      <TechIcon name={key} className="size-4" />
                      <span className="sr-only">{techLabel(key, locale)}</span>
                    </li>
                  ))}
                </ul>
              </a>
            </Row>
          </li>
        ))}
      </ul>

      <Row>
        <a
          href={siteConfig.social.github}
          target="_blank"
          rel="noopener"
          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-brand"
        >
          {dict.work.more}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </Row>
    </Section>
  );
}
