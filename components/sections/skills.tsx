import { Fragment } from "react";

import { Section } from "@/components/layout/section";
import { skillGroups } from "@/content/skills";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

export function Skills({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id="skills" title={dict.skills.title}>
      <dl className="grid gap-x-6 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-y-2">
        {skillGroups.map((group) => (
          <Fragment key={group.label.en}>
            <dt className="font-medium">{pick(group.label, locale)}</dt>
            <dd className="mb-3 sm:mb-0">
              {pick(group.items, locale).join(", ")}
              {group.note ? (
                <span className="text-muted-foreground">
                  {" "}
                  ({pick(group.note, locale)})
                </span>
              ) : null}
            </dd>
          </Fragment>
        ))}
        <dt className="font-medium">{dict.skills.languages}</dt>
        <dd>{dict.skills.languagesValue}</dd>
      </dl>
    </Section>
  );
}
