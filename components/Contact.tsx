"use client";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Contact() {
  const { contact, person } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <section
      id="contact"
      className="bg-[var(--surface-page)] border-t border-[var(--border-hairline)] py-20 sm:py-28 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Heading & Direct Email */}
          <Reveal className="lg:col-span-6">
            <SectionHeader
              number={contact.sectionNumber}
              label={contact.sectionLabel}
              title={contact.heading}
              subtitle={contact.subtitle}
            />

            <div className="mt-9 border-t border-[var(--border-hairline)] pt-6">
              <span className="block font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                Direct Email
              </span>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${person.email}`}
                  className="font-[family-name:var(--font-manrope)] text-lg sm:text-xl font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-terracotta)] transition-colors"
                >
                  {person.email}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--surface-paper)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)] hover:border-[var(--accent-sage)] cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--accent-olive)]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right Action Links */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="flex flex-col border-t border-[var(--border-strong)]">
              <a
                href={`mailto:${person.email}`}
                className="group flex items-center justify-between border-b border-[var(--border-hairline)] py-6 px-2 transition-colors hover:bg-[var(--surface-paper)]"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--surface-paper)] text-[var(--accent-terracotta-ink)] group-hover:border-[var(--accent-terracotta)] transition-colors">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-[family-name:var(--font-manrope)] text-base sm:text-lg font-semibold text-[var(--ink-primary)]">
                      Send an Email
                    </span>
                    <span className="block text-sm text-[var(--ink-muted)]">
                      {person.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-[var(--border-hairline)] py-6 px-2 transition-colors hover:bg-[var(--surface-paper)]"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--surface-paper)] text-[var(--accent-olive)] group-hover:border-[var(--accent-sage)] transition-colors">
                    <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-[family-name:var(--font-manrope)] text-base sm:text-lg font-semibold text-[var(--ink-primary)]">
                      Visit LinkedIn
                    </span>
                    <span className="block text-sm text-[var(--ink-muted)]">
                      linkedin.com/in/siddhichitroda
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={person.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-[var(--border-hairline)] py-6 px-2 transition-colors hover:bg-[var(--surface-paper)]"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--surface-paper)] text-[var(--ink-primary)] group-hover:border-[var(--accent-sage)] transition-colors">
                    <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-[family-name:var(--font-manrope)] text-base sm:text-lg font-semibold text-[var(--ink-primary)]">
                      Explore GitHub
                    </span>
                    <span className="block text-sm text-[var(--ink-muted)]">
                      github.com/siddhichitroda
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
