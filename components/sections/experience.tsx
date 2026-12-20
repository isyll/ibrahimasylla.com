import { Section } from "@/components/layout/section";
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
  const colon = locale === "fr" ? " : " : ": ";

  return (
    <Section id="experience" title={dict.experience.title}>
      <ol className="space-y-10">
        {experiences.map((item) => {
          const [start, end] = pick(item.period, locale);
          return (
            <li key={item.company}>
              <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="font-semibold">
                  {pick(item.role, locale)},{" "}
                  {item.url ? (
                    <a href={item.url}>{item.company}</a>
                  ) : (
                    item.company
                  )}
                </h3>
                <p className="text-sm text-muted-foreground sm:shrink-0">
                  {start} – {end}
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                {pick(item.place, locale)} · {pick(item.arrangement, locale)}
              </p>
              {item.context ? (
                <p className="mt-2">{pick(item.context, locale)}</p>
              ) : null}
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {item.projects.map((project) => (
                  <li key={project.name}>
                    <span className="font-medium">{project.name}</span>
                    {colon}
                    {pick(project.detail, locale)}
                  </li>
                ))}
                {pick(item.highlights, locale).map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <p className="mt-2 text-sm text-muted-foreground">
                {item.stack.join(", ")}
              </p>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
