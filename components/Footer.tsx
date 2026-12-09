"use client";

import { ArrowUp } from "lucide-react";
import { useSyncExternalStore } from "react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

const emptySubscribe = () => () => {};

export function Footer() {
  const { person, navItems, footer } = portfolioData;
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#141714] text-[#F5F3EC] border-t border-[#262B26]">
      <div className="mx-auto max-w-[1080px] px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-12 border-b border-[#262B26]">
          <div>
            <p className="font-[family-name:var(--font-manrope)] text-sm font-semibold tracking-[0.16em] uppercase text-[#F5F3EC]">
              {person.brandName}
            </p>
            <p className="mt-3 font-[family-name:var(--font-dm-serif)] italic text-lg text-[#C7CBC2]">
              &ldquo;{footer.tagline}&rdquo;
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.12em] uppercase text-[#9DA39A]">
              {person.location}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-7 gap-y-3"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-sm text-[#A7ACA3] hover:text-[#F5F3EC] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Siddhi Chitroda LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#2E332E] bg-[#1D211D] text-[#D4D3CA] hover:border-[#77836F] hover:text-[#F5F3EC] transition-colors"
            >
              <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={person.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Siddhi Chitroda GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#2E332E] bg-[#1D211D] text-[#D4D3CA] hover:border-[#77836F] hover:text-[#F5F3EC] transition-colors"
            >
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#9DA39A]">
            © {currentYear} {person.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase text-[#C7CBC2] hover:text-[#B77B61] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#77836F]"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
