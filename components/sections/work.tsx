import { Section } from "@/components/layout/section";
import { siteConfig } from "@/config/site";
import { projects } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

export function Work({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id="work" title={dict.work.title}>
      <ul className="space-y-6">
        {projects.map((project) => (
          <li key={project.name}>
            <h3>
              <span className="font-semibold">{project.name}</span>{" "}
              <span className="text-sm text-muted-foreground">
                {project.year}
              </span>
            </h3>
            <p className="mt-1">{pick(project.description, locale)}</p>
            <p className="mt-1 text-sm">
              {project.links.map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? " · " : null}
                  <a href={link.href}>{link.label}</a>
                </span>
              ))}
              <span className="text-muted-foreground">
                {" "}
                · {project.stack.join(", ")}
              </span>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-6">
        <a href={siteConfig.social.github}>{dict.work.more}</a>
      </p>
    </Section>
  );
}
