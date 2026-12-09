"use client";

import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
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
      className="relative bg-[var(--surface-page)] border-t border-[var(--border-hairline)] py-20 sm:py-28 transition-colors duration-300"
    >
      <AmbientBackground variant="contact" />

      <div className="relative z-10 mx-auto max-w-[1080px] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left Heading, CTAs & Direct Email */}
          <Reveal className="lg:col-span-6">
            <SectionHeader
              number={contact.sectionNumber}
              label={contact.sectionLabel}
              title={contact.heading}
              subtitle={contact.subtitle}
            />

            {/* Primary Contact CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${person.email}`}
                className="group inline-flex items-center gap-2.5 bg-[var(--ink-primary)] text-[var(--surface-page)] px-5 py-3 text-sm font-medium transition-colors duration-200 hover:bg-[var(--accent-olive)] hover:text-[#F5F3EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-sage)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Directly</span>
              </a>

              <a
                href={person.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface-paper)] px-4 py-3 text-sm font-medium text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent-sage)] hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-sage)]"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface-paper)] px-4 py-3 text-sm font-medium text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent-terracotta)] hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-sage)]"
              >
                <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>

            {/* Copyable Email Box */}
            <div className="mt-8 border border-[var(--border-hairline)] bg-[var(--surface-paper)] px-5 py-4">
              <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                Direct Email Address
              </span>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${person.email}`}
                  className="font-[family-name:var(--font-manrope)] text-base sm:text-lg font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-terracotta)] transition-colors break-all"
                >
                  {person.email}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--surface-page)] px-3 py-1.5 font-mono text-[11px] text-[var(--ink-secondary)] hover:border-[var(--accent-sage)] cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3 w-3 text-[var(--accent-olive)]"
                        aria-hidden="true"
                      />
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

          {/* Right Framed Channel Ledger */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="border border-[var(--border-hairline)] border-t-2 border-t-[var(--accent-terracotta)] bg-[var(--surface-paper)]">
              <div className="flex items-center justify-between gap-2 px-5 py-3 bg-[var(--surface-recessed)] border-b border-[var(--border-hairline)]">
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-secondary)]">
                  Direct Channels
                </span>
                <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                  {person.location}
                </span>
              </div>

              <div className="divide-y divide-[var(--border-hairline)]">
                <a
                  href={`mailto:${person.email}`}
                  className="group flex items-center justify-between px-5 py-5 transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-[var(--surface-page)] text-[var(--accent-terracotta-ink)] group-hover:border-[var(--accent-terracotta)] transition-colors">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-[family-name:var(--font-manrope)] text-base font-semibold text-[var(--ink-primary)]">
                        Send an Email
                      </span>
                      <span className="block text-sm text-[var(--ink-muted)] truncate">
                        {person.email}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-5 py-5 transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-[var(--surface-page)] text-[var(--accent-olive)] group-hover:border-[var(--accent-sage)] transition-colors">
                      <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-[family-name:var(--font-manrope)] text-base font-semibold text-[var(--ink-primary)]">
                        Visit LinkedIn
                      </span>
                      <span className="block text-sm text-[var(--ink-muted)] truncate">
                        linkedin.com/in/siddhichitroda
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={person.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-5 py-5 transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-[var(--surface-page)] text-[var(--ink-primary)] group-hover:border-[var(--accent-sage)] transition-colors">
                      <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-[family-name:var(--font-manrope)] text-base font-semibold text-[var(--ink-primary)]">
                        Explore GitHub
                      </span>
                      <span className="block text-sm text-[var(--ink-muted)] truncate">
                        github.com/siddhichitroda
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={person.resumePath}
                  download="Siddhi_Chitroda_Resume.pdf"
                  className="group flex items-center justify-between px-5 py-5 bg-[var(--surface-recessed)]/50 transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-[var(--surface-page)] text-[var(--accent-olive)] group-hover:border-[var(--accent-sage)] transition-colors">
                      <Download className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-[family-name:var(--font-manrope)] text-base font-semibold text-[var(--ink-primary)]">
                        Download Resume
                      </span>
                      <span className="block font-mono text-xs text-[var(--ink-muted)] truncate">
                        Siddhi_Chitroda_Resume.pdf
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
