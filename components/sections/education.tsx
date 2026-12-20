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
    <Section
      id="education"
      title={dict.education.title}
      className="pt-0 md:pt-0"
    >
      <ul className="grid gap-5 md:grid-cols-2">
        {education.map((item) => (
          <li key={item.degree.en} className="card p-6">
            <p className="text-sm font-medium text-brand">{item.period}</p>
            <h3 className="mt-2 text-lg leading-snug font-semibold">
              {pick(item.degree, locale)}
            </h3>
            <p className="mt-1 text-muted-foreground">
              {pick(item.school, locale)}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
