import { Row, Section } from "@/components/layout/section";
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
    <Section id="education" index="05" title={dict.education.title}>
      <ol className="space-y-7">
        {education.map((item, index) => (
          <li key={item.degree.en}>
            <Row
              node="item"
              delay={index * 0.04}
              aside={<p className="eyebrow">{item.period}</p>}
            >
              <h3 className="text-lg leading-7 font-semibold">
                {pick(item.degree, locale)}
              </h3>
              <p className="text-muted-foreground">
                {pick(item.school, locale)}
              </p>
            </Row>
          </li>
        ))}
      </ol>
    </Section>
  );
}
