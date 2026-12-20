import { Section } from "@/components/layout/section";
import { skillGroups } from "@/content/skills";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

export function Skills({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id="skills" title={dict.skills.title}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <li key={group.label.en} className="card p-6">
            <h3 className="text-lg font-semibold">
              {pick(group.label, locale)}
            </h3>
            {group.note ? (
              <p className="mt-1 text-sm text-muted-foreground">
                {pick(group.note, locale)}
              </p>
            ) : null}
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {pick(group.items, locale).map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
