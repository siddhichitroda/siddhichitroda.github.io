"use client";

import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

const emptySubscribe = () => () => {};

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";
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
    <footer className="bg-[#1A1818] dark:bg-[#0F0E0E] text-[#E8E4E0] border-t border-[#302A2A] dark:border-[#E8E4E0]/10">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-12 border-b border-[#302A2A]">
          <div>
            <p className="font-[family-name:var(--font-manrope)] text-sm font-bold tracking-[0.16em] uppercase text-[#E8E4E0]">
              {person.brandName}
            </p>
            <p className="mt-3 font-[family-name:var(--font-dm-serif)] italic text-lg text-[#C4B0B0]">
              &ldquo;{footer.tagline}&rdquo;
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.12em] uppercase text-[#9E9090]">
              {person.location}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-7 gap-y-3"
          >
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={isHome ? item.href : `/${item.href}`}
                prefetch={false}
                className="text-sm text-[#C4B0B0] hover:text-[#E8E4E0] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Siddhi Chitroda LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C4B0B0]/25 bg-[#252121] text-[#E8E4E0] hover:border-[#C4B0B0] hover:text-[#F0ECE9] transition-colors"
            >
              <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={person.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Siddhi Chitroda GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C4B0B0]/25 bg-[#252121] text-[#E8E4E0] hover:border-[#C4B0B0] hover:text-[#F0ECE9] transition-colors"
            >
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#9E9090]">
            © {currentYear} {person.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase text-[#E8E4E0] hover:text-[#C4B0B0] transition-colors cursor-pointer"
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
