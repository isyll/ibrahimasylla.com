import { Section } from "@/components/layout/section";
import { siteConfig, socialLinks } from "@/config/site";
import type { Dictionary } from "@/i18n/get-dictionary";

export function Contact({ dict }: { dict: Dictionary }) {
  return (
    <Section id="contact" title={dict.contact.title}>
      <dl className="grid gap-x-6 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-y-2">
        <dt className="font-medium">{dict.contact.email}</dt>
        <dd className="mb-3 sm:mb-0">
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </dd>
        <dt className="font-medium">{dict.contact.resume}</dt>
        <dd className="mb-3 sm:mb-0">
          {siteConfig.resumes.map((resume, index) => (
            <span key={resume.href}>
              {index > 0 ? " · " : null}
              <a href={resume.href} download={resume.filename}>
                {
                  dict.contact.resumeLanguages[
                    resume.language as keyof typeof dict.contact.resumeLanguages
                  ]
                }
              </a>
            </span>
          ))}{" "}
          <span className="text-muted-foreground">(PDF)</span>
        </dd>
        <dt className="font-medium">{dict.contact.profiles}</dt>
        <dd>
          {socialLinks.map((link, index) => (
            <span key={link.key}>
              {index > 0 ? " · " : null}
              <a href={link.href} rel="me">
                {link.label}
              </a>
            </span>
          ))}
        </dd>
      </dl>
    </Section>
  );
}
