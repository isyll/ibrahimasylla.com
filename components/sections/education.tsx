import { Section } from "@/components/layout/section";
import { education } from "@/content/education";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

export function Education({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section id="education" title={dict.education.title}>
      <ul className="space-y-3">
        {education.map((item) => (
          <li
            key={item.degree.en}
            className="sm:flex sm:items-baseline sm:justify-between sm:gap-4"
          >
            <span>
              <span className="font-medium">{pick(item.degree, locale)}</span>,{" "}
              {pick(item.school, locale)}
            </span>
            <span className="block text-sm text-muted-foreground sm:shrink-0">
              {item.period}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
