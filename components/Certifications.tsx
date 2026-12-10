import { Award } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Certifications() {
  const { certifications } = portfolioData;
  const totalCount = String(certifications.items.length).padStart(2, "0");

  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-[var(--surface-page)] py-20 sm:py-24 transition-colors duration-300"
    >
      <AmbientBackground variant="learning" />
      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-4">
            <SectionHeader
              number={certifications.sectionNumber}
              label={certifications.sectionLabel}
              title={certifications.heading}
            />

            <div className="mt-8 rounded-2xl border border-[var(--border-hairline)] border-t-4 border-t-[var(--accent-marigold)] bg-[var(--surface-paper)] p-5 shadow-xs">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                  Credential Ledger
                </span>
                <Award
                  className="h-4 w-4 text-[var(--accent-coral-ink)]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3 font-[family-name:var(--font-dm-serif)] text-4xl text-[var(--ink-primary)]">
                {totalCount}
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-[0.08em] uppercase text-[var(--accent-olive)]">
                Completed Courses &amp; Foundations
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 bg-[var(--surface-recessed)] border-b border-[var(--border-hairline)]">
                <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
                  Academic &amp; Self-Directed Courses
                </span>
                <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                  01 — {totalCount}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y divide-[var(--border-hairline)] sm:divide-y-0">
                {certifications.items.map((cert, index) => {
                  const isLeftCol = index % 2 === 0;
                  const totalRows = Math.ceil(
                    (certifications.items.length +
                      (certifications.items.length % 2 !== 0 ? 1 : 0)) /
                      2
                  );
                  const currentRow = Math.floor(index / 2) + 1;
                  const isLastRow = currentRow === totalRows;

                  return (
                    <div
                      key={cert}
                      className={`group flex items-start justify-between gap-4 bg-[var(--surface-paper)] px-5 py-4.5 transition-colors duration-200 hover:bg-[var(--surface-muted)] ${
                        isLeftCol ? "sm:border-r sm:border-[var(--border-hairline)]" : ""
                      } ${
                        !isLastRow
                          ? "sm:border-b sm:border-[var(--border-hairline)]"
                          : ""
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--surface-page)] font-mono text-[11px] font-semibold text-[var(--accent-coral-ink)] transition-colors duration-200 group-hover:border-[var(--accent-coral)]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm sm:text-[15px] font-medium text-[var(--ink-primary)] leading-snug">
                          {cert}
                        </span>
                      </div>

                      <Award
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--border-strong)] transition-colors duration-200 group-hover:text-[var(--accent-coral)]"
                        aria-hidden="true"
                      />
                    </div>
                  );
                })}

                {certifications.items.length % 2 !== 0 && (
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex items-center justify-between bg-[var(--surface-recessed)]/60 px-5 py-4.5 font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--ink-muted)]"
                  >
                    <span>Continuous Study</span>
                    <span className="h-2 w-2 rounded-full bg-[var(--accent-sage)]" />
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
