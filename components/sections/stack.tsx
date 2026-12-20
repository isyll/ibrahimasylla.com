import { Row, Section } from "@/components/layout/section";
import { TechIcon, techLabel } from "@/components/tech";
import { skillGroups } from "@/content/skills";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

export function Stack({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id="stack" index="04" title={dict.stack.title}>
      <div className="space-y-8 md:space-y-6">
        {skillGroups.map((group, index) => (
          <Row
            key={group.label.en}
            delay={index * 0.04}
            aside={
              <h3 className="eyebrow text-foreground">
                {pick(group.label, locale)}
              </h3>
            }
          >
            <ul className="flex flex-wrap gap-2">
              {group.items.map((key) => (
                <li
                  key={key}
                  className="inline-flex h-9 items-center gap-2 rounded-md border bg-surface px-3 text-[0.9375rem] transition-colors hover:border-strong"
                >
                  <TechIcon name={key} className="size-4 text-foreground/80" />
                  {techLabel(key, locale)}
                </li>
              ))}
            </ul>
            {group.note ? (
              <p className="mt-2 text-sm text-muted-foreground">
                {pick(group.note, locale)}
              </p>
            ) : null}
          </Row>
        ))}
      </div>
    </Section>
  );
}
