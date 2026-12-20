import { Download } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";

import { SocialIcon } from "@/components/icons";
import { Container } from "@/components/layout/container";
import { resumeFor, siteConfig, socialLinks } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

const delay = (seconds: number) =>
  ({ "--delay": `${seconds}s` }) as CSSProperties;

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const resume = resumeFor(locale);
  const { facts } = dict.hero;
  const factList = [
    { term: facts.based, value: facts.basedValue },
    { term: facts.main, value: facts.mainValue },
    { term: facts.server, value: facts.serverValue },
    { term: facts.languages, value: facts.languagesValue },
  ];

  return (
    <section id="top" aria-labelledby="name" className="pt-8 pb-16 md:pt-16">
      <Container>
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-20">
          <div>
            <p
              className="fade-in flex items-center gap-3 text-sm font-medium text-brand sm:text-base"
              style={delay(0.2)}
            >
              <span aria-hidden="true" className="h-px w-8 bg-brand" />
              {pick(siteConfig.role, locale)}
            </p>

            <h1
              id="name"
              className="mt-5 text-[clamp(3rem,9vw,5.75rem)] leading-[0.95] font-bold tracking-[-0.035em]"
            >
              <span className="mask">
                <span style={delay(0.1)}>{siteConfig.givenName}</span>
              </span>{" "}
              <span className="mask">
                <span style={delay(0.2)}>{siteConfig.familyName}</span>
              </span>
            </h1>

            <p
              className="fade-in mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed"
              style={delay(0.5)}
            >
              {dict.hero.intro}
            </p>

            <div
              className="fade-in mt-8 flex flex-wrap items-center gap-3"
              style={delay(0.65)}
            >
              <a
                href={resume.href}
                download={resume.filename}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-5 text-[0.9375rem] font-medium text-white transition-colors hover:bg-brand-strong"
              >
                <Download
                  aria-hidden="true"
                  className="nudge nudge-down size-4"
                />
                {dict.hero.resume}
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center rounded-full border border-foreground/15 bg-surface px-5 text-[0.9375rem] font-medium transition-colors hover:border-foreground/40"
              >
                {dict.hero.contact}
              </a>
              <ul className="flex items-center">
                {socialLinks.map((link) => (
                  <li key={link.key}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener me"
                      aria-label={link.label}
                      className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <SocialIcon name={link.key} className="size-[1.1rem]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className="-order-1 md:order-none">
            <div className="shutter relative aspect-square w-28 rounded-[1.75rem] bg-muted sm:w-36 md:aspect-[4/5] md:w-full">
              <Image
                src={siteConfig.portrait}
                alt={dict.hero.portraitAlt}
                fill
                priority
                sizes="(min-width: 1024px) 24rem, (min-width: 768px) 18rem, 9rem"
                className="object-cover object-[50%_25%]"
              />
            </div>
          </figure>
        </div>

        <dl
          className="fade-in mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border md:mt-20 lg:grid-cols-4"
          style={delay(0.8)}
        >
          {factList.map((fact) => (
            <div key={fact.term} className="bg-surface p-5 md:p-6">
              <dt className="text-sm text-muted-foreground">{fact.term}</dt>
              <dd className="mt-1 font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
