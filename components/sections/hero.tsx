import { DownloadSimple, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { SocialIcon } from "@/components/icons";
import { Container } from "@/components/layout/container";
import { TechIcon, techLabel } from "@/components/tech";
import { resumeFor, siteConfig, socialLinks } from "@/config/site";
import type { TechKey } from "@/content/tech";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

const delay = (seconds: number) =>
  ({ "--rise-delay": `${seconds}s` }) as CSSProperties;

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="border-t pt-3">
      <dt className="eyebrow">{term}</dt>
      <dd className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem]">
        {children}
      </dd>
    </div>
  );
}

function TechInline({ items, locale }: { items: TechKey[]; locale: Locale }) {
  return items.map((key) => (
    <span key={key} className="inline-flex items-center gap-1.5">
      <TechIcon name={key} className="size-3.5 text-muted-foreground" />
      {techLabel(key, locale)}
    </span>
  ));
}

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const resume = resumeFor(locale);

  return (
    <section id="top" aria-label={siteConfig.name}>
      <Container className="pt-10 pb-6 md:pt-20 md:pb-10">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-12">
          <div>
            <p
              className="rise flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase"
              style={delay(0)}
            >
              {siteConfig.available ? (
                <span className="inline-flex items-center gap-2.5 text-foreground">
                  <span aria-hidden="true" className="pulse" />
                  {dict.hero.available}
                </span>
              ) : null}
              <span>{pick(siteConfig.location, locale)}</span>
              <span className="hidden sm:inline">
                {pick(siteConfig.coordinates, locale)}
              </span>
            </p>

            <h1
              className="rise mt-6 text-[clamp(3rem,10vw,6.25rem)] leading-[0.92] font-semibold tracking-[-0.035em]"
              style={delay(0.06)}
            >
              <span className="block">{siteConfig.givenName}</span>{" "}
              <span className="block">{siteConfig.familyName}</span>
            </h1>

            <p
              className="rise mt-5 font-mono text-sm tracking-[0.08em] text-brand uppercase sm:text-[0.9375rem]"
              style={delay(0.12)}
            >
              {pick(siteConfig.role, locale)}
            </p>

            <p
              className="rise mt-6 max-w-[40rem] text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed"
              style={delay(0.18)}
            >
              {dict.hero.statement}
            </p>

            <div
              className="rise mt-8 flex flex-wrap items-center gap-3"
              style={delay(0.24)}
            >
              <a
                href={resume.href}
                download={resume.filename}
                type="application/pdf"
                className="group inline-flex h-11 items-center gap-2.5 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-brand hover:text-brand-foreground"
              >
                <DownloadSimple
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-y-0.5"
                />
                {dict.hero.resume}
                <span className="font-mono text-[0.6875rem] opacity-70">
                  {dict.hero.resumeMeta}
                </span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex h-11 items-center gap-2 rounded-md border bg-surface px-4 text-sm transition-colors hover:border-brand hover:text-brand"
              >
                <EnvelopeSimple aria-hidden="true" className="size-4" />
                {siteConfig.email}
              </a>
              <ul className="flex items-center gap-1">
                {socialLinks.map((link) => (
                  <li key={link.key}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener me"
                      aria-label={link.label}
                      className="inline-flex size-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <SocialIcon name={link.key} className="size-[1.05rem]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure
            className="rise relative order-first justify-self-start md:order-none md:justify-self-end"
            style={delay(0.1)}
          >
            <div className="rounded-full p-1.5 ring-1 ring-brand/50">
              <Image
                src={siteConfig.portrait}
                alt={dict.hero.portraitAlt}
                width={960}
                height={960}
                priority
                sizes="(min-width: 1024px) 18rem, (min-width: 768px) 15rem, 6rem"
                className="size-24 rounded-full bg-muted object-cover md:size-60 lg:size-72"
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute top-[14%] right-[6%] size-3 rounded-full bg-signal ring-4 ring-background md:size-4"
            />
          </figure>
        </div>

        <dl
          className="rise mt-14 grid grid-cols-2 gap-x-6 gap-y-5 sm:gap-x-8 md:mt-20 lg:grid-cols-4"
          style={delay(0.3)}
        >
          <Fact term={dict.hero.facts.based}>{dict.hero.facts.basedValue}</Fact>
          <Fact term={dict.hero.facts.main}>
            <TechInline items={["flutter", "nextjs"]} locale={locale} />
          </Fact>
          <Fact term={dict.hero.facts.server}>
            <TechInline
              items={["go", "springboot", "nodejs"]}
              locale={locale}
            />
          </Fact>
          <Fact term={dict.hero.facts.languages}>
            {dict.hero.facts.languagesValue}
          </Fact>
        </dl>
      </Container>
    </section>
  );
}
