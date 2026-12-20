import {
  ArrowUpRight,
  DownloadSimple,
  FilePdf,
} from "@phosphor-icons/react/dist/ssr";

import Image from "next/image";

import { CopyButton } from "@/components/copy-button";
import { SocialIcon } from "@/components/icons";
import { Row, Section } from "@/components/layout/section";
import { siteConfig, socialLinks } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

export function Contact({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section
      id="contact"
      index="06"
      title={dict.contact.title}
      lead={dict.contact.lead}
      last
    >
      <Row className="mb-10">
        <div className="flex items-center gap-5 sm:gap-6">
          <figure className="relative shrink-0">
            <div className="ring-in rounded-full p-1 ring-1 ring-brand/50">
              <Image
                src={siteConfig.portrait}
                alt={dict.hero.portraitAlt}
                width={960}
                height={960}
                sizes="8rem"
                className="iris size-20 rounded-full bg-muted object-cover sm:size-28"
              />
            </div>
            <span
              aria-hidden="true"
              className="pop absolute top-[10%] right-[4%] size-3 rounded-full bg-signal ring-[3px] ring-background"
            />
          </figure>
          <div>
            <p className="text-lg font-semibold tracking-tight">
              {siteConfig.name}
            </p>
            <p className="text-muted-foreground">
              {pick(siteConfig.role, locale)}
            </p>
            <p className="text-muted-foreground">
              {pick(siteConfig.location, locale)}
            </p>
          </div>
        </div>
      </Row>

      <Row
        node="latest"
        nodeY="calc(clamp(1.75rem, 5.5vw, 3.25rem) * 0.625 - 0.34375rem)"
      >
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`mailto:${siteConfig.email}`}
            className="link text-[clamp(1.75rem,5.5vw,3.25rem)] leading-tight font-semibold tracking-tight break-all hover:text-brand"
          >
            {siteConfig.email}
          </a>
          <CopyButton
            value={siteConfig.email}
            label={dict.contact.copy}
            copiedLabel={dict.contact.copied}
            className="border bg-surface text-muted-foreground hover:border-brand hover:text-brand"
          />
        </div>
      </Row>

      <Row className="mt-12">
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h3 className="eyebrow">{dict.contact.resumes}</h3>
            <ul className="mt-3 divide-y border-y">
              {siteConfig.resumes.map((resume) => (
                <li key={resume.language}>
                  <a
                    href={resume.href}
                    download={resume.filename}
                    type="application/pdf"
                    hrefLang={resume.language}
                    className="group flex items-center gap-3 py-3 transition-colors hover:text-brand"
                  >
                    <FilePdf
                      aria-hidden="true"
                      className="size-5 text-muted-foreground group-hover:text-brand"
                    />
                    <span className="flex-1">
                      {
                        dict.contact.resumeLanguages[
                          resume.language as keyof typeof dict.contact.resumeLanguages
                        ]
                      }
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      PDF
                    </span>
                    <DownloadSimple
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-transform group-hover:translate-y-0.5 group-hover:text-brand"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow">{dict.contact.elsewhere}</h3>
            <ul className="mt-3 divide-y border-y">
              {socialLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener me"
                    className="group flex items-center gap-3 py-3 transition-colors hover:text-brand"
                  >
                    <SocialIcon
                      name={link.key}
                      className="size-4 text-muted-foreground group-hover:text-brand"
                    />
                    <span className="flex-1">{link.label}</span>
                    <span className="hidden min-w-0 truncate font-mono text-xs text-muted-foreground lg:inline">
                      {link.href
                        .replace(/^https:\/\/(www\.)?/, "")
                        .replace(/\/$/, "")}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Row>
    </Section>
  );
}
