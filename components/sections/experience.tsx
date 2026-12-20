import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

import { Row, Section } from "@/components/layout/section";
import { TechList } from "@/components/tech";
import { experiences } from "@/content/experience";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

export function Experience({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section id="experience" index="02" title={dict.experience.title}>
      <ol>
        {experiences.map((job, index) => {
          const [from, to] = pick(job.period, locale);
          return (
            <li key={job.company} className="pb-14 last:pb-0 md:pb-16">
              <Row
                node={index === 0 ? "latest" : "item"}
                aside={
                  <p className="eyebrow">
                    <time dateTime={job.start} className="md:block">
                      {from}
                      <span aria-hidden="true"> –</span>
                    </time>{" "}
                    <time dateTime={job.end} className="md:block">
                      {to}
                    </time>
                  </p>
                }
              >
                <article>
                  <header>
                    <h3 className="text-xl leading-7 font-semibold">
                      {job.url ? (
                        <a
                          href={job.url}
                          target="_blank"
                          rel="noopener"
                          className="group inline-flex items-center gap-1 hover:text-brand"
                        >
                          {job.company}
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                          />
                        </a>
                      ) : (
                        job.company
                      )}
                    </h3>
                    <p className="mt-0.5 text-[0.9375rem]">
                      {pick(job.role, locale)}
                      <span className="text-muted-foreground">
                        {" · "}
                        {pick(job.arrangement, locale)}
                        {" · "}
                        {pick(job.place, locale)}
                      </span>
                    </p>
                  </header>

                  {job.context ? (
                    <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                      {pick(job.context, locale)}
                    </p>
                  ) : null}

                  {job.projects.length > 0 ? (
                    <dl className="mt-5 divide-y rounded-lg border bg-surface">
                      {job.projects.map((project) => (
                        <div
                          key={project.name}
                          className="grid gap-1 px-4 py-3 sm:grid-cols-[9.5rem_1fr] sm:gap-4"
                        >
                          <dt className="text-[0.9375rem] font-semibold">
                            {project.name}
                          </dt>
                          <dd className="text-[0.9375rem] leading-relaxed text-muted-foreground">
                            {pick(project.detail, locale)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}

                  <ul className="mt-4 max-w-2xl space-y-1.5">
                    {pick(job.highlights, locale).map((highlight) => (
                      <li
                        key={highlight}
                        className="relative pl-4 leading-relaxed before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2 before:bg-brand"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <TechList
                    items={job.stack}
                    locale={locale}
                    className="mt-5"
                  />
                </article>
              </Row>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
