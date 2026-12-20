import { Section } from "@/components/layout/section";
import { experiences } from "@/content/experience";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";
import { cn } from "@/lib/utils";

const line = "absolute top-2 bottom-2 left-[5px] w-px md:left-[12.5rem]";

export function Experience({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section id="experience" title={dict.experience.title}>
      <div className="timeline relative">
        <span aria-hidden="true" className={cn(line, "bg-border")} />
        <span
          aria-hidden="true"
          className={cn(line, "timeline-fill bg-brand")}
        />
        <ol>
          {experiences.map((item, index) => {
            const [start, end] = pick(item.period, locale);
            return (
              <li
                key={item.company}
                className="relative grid gap-3 pb-14 pl-9 last:pb-0 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12 md:pl-0"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-[0.45rem] left-0 size-[11px] rounded-full border-2 border-brand md:left-[calc(12.5rem-5px)]",
                    index === 0 ? "bg-brand" : "bg-background",
                  )}
                />
                <div className="md:text-right">
                  <p className="font-medium">
                    {start} – {end}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {pick(item.arrangement, locale)}
                  </p>
                </div>

                <div className="min-w-0">
                  <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                    {pick(item.role, locale)}
                  </h3>
                  <p className="mt-1 text-muted-foreground">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener"
                        className="link font-medium text-brand"
                      >
                        {item.company}
                      </a>
                    ) : (
                      <span className="font-medium text-foreground">
                        {item.company}
                      </span>
                    )}{" "}
                    · {pick(item.place, locale)}
                  </p>
                  {item.context ? (
                    <p className="mt-4 max-w-2xl">
                      {pick(item.context, locale)}
                    </p>
                  ) : null}

                  {item.projects.length > 0 ? (
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {item.projects.map((project) => (
                        <li
                          key={project.name}
                          className="rounded-xl border bg-surface p-4"
                        >
                          <p className="font-semibold">{project.name}</p>
                          <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">
                            {pick(project.detail, locale)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <ul className="mt-5 max-w-2xl space-y-2">
                    {pick(item.highlights, locale).map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.8rem] h-px w-3 shrink-0 bg-brand"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
