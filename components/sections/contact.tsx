import { Download } from "lucide-react";

import { CopyButton } from "@/components/copy-button";
import { SocialIcon } from "@/components/icons";
import { Container } from "@/components/layout/container";
import { siteConfig, socialLinks } from "@/config/site";
import type { Dictionary } from "@/i18n/get-dictionary";

export function Contact({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="pb-16 md:pb-24"
    >
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-strong px-6 py-12 text-white sm:px-10 md:px-14 md:py-16">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="pointer-events-none absolute right-4 -bottom-10 size-64 text-white/[0.07] md:right-10 md:size-80"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 19h8" />
            <path d="m4 17 6-6-6-6" />
          </svg>

          <div className="relative">
            <h2
              id="contact-title"
              className="text-3xl font-bold tracking-tight md:text-5xl"
            >
              {dict.contact.title}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-white/80">
              {dict.contact.lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="link text-xl font-semibold break-all sm:text-2xl md:text-3xl"
              >
                {siteConfig.email}
              </a>
              <CopyButton
                value={siteConfig.email}
                label={dict.contact.copy}
                copiedLabel={dict.contact.copied}
                className="bg-white/10 text-white hover:bg-white/20"
              />
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-2 text-sm text-white/70">
                  {dict.contact.resume}
                </span>
                {siteConfig.resumes.map((resume) => (
                  <a
                    key={resume.href}
                    href={resume.href}
                    download={resume.filename}
                    className="group inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-brand-strong transition-colors hover:bg-brand-soft"
                  >
                    <Download
                      aria-hidden="true"
                      className="nudge nudge-down size-4"
                    />
                    {
                      dict.contact.resumeLanguages[
                        resume.language as keyof typeof dict.contact.resumeLanguages
                      ]
                    }
                  </a>
                ))}
              </div>
              <ul className="flex items-center gap-2">
                {socialLinks.map((link) => (
                  <li key={link.key}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener me"
                      aria-label={link.label}
                      className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                    >
                      <SocialIcon name={link.key} className="size-[1.1rem]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
