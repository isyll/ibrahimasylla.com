import Image from "next/image";

import { Container } from "@/components/layout/container";
import { resumeFor, siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const resume = resumeFor(locale);

  return (
    <section id="top" aria-labelledby="name">
      <Container className="pt-12">
        <div className="flex items-center gap-5">
          <Image
            src={siteConfig.portrait}
            alt={dict.hero.portraitAlt}
            width={960}
            height={960}
            priority
            sizes="6rem"
            className="size-20 shrink-0 rounded-full object-cover sm:size-24"
          />
          <div>
            <h1 id="name" className="text-3xl font-semibold sm:text-4xl">
              {siteConfig.name}
            </h1>
            <p className="mt-1 text-muted-foreground">
              {pick(siteConfig.role, locale)}
              <br />
              {pick(siteConfig.location, locale)}
            </p>
          </div>
        </div>

        <p className="mt-6">{dict.hero.intro}</p>

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
          <li>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </li>
          <li>
            <a href={resume.href} download={resume.filename}>
              {dict.hero.resume}
            </a>
          </li>
          <li>
            <a href={siteConfig.social.github} rel="me">
              GitHub
            </a>
          </li>
          <li>
            <a href={siteConfig.social.linkedin} rel="me">
              LinkedIn
            </a>
          </li>
        </ul>
      </Container>
    </section>
  );
}
