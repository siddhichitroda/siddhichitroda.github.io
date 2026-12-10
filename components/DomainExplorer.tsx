"use client";

import { Camera, Code2, Cpu, PenTool } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { DOMAIN_DOORS, type DomainDoorId } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { PortfolioCanvas } from "./three/PortfolioCanvas";

const DOOR_ROUTE_MAP: Record<DomainDoorId, string> = {
  "build-lab": "/world/build-lab/",
  "ai-lab": "/world/ai-lab/",
  "experience-lab": "/world/experience-lab/",
  "creative-corner": "/world/creative-corner/",
};

export function DomainExplorer() {
  const router = useRouter();
  const [hoveredDoor, setHoveredDoor] = useState<DomainDoorId | null>(null);
  const [enteringDoor, setEnteringDoor] = useState<DomainDoorId | null>(null);
  const [fadingOut, setFadingOut] = useState(false);

  const navTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (navTimeoutRef.current !== null) {
        window.clearTimeout(navTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && enteringDoor) {
        if (navTimeoutRef.current !== null) {
          window.clearTimeout(navTimeoutRef.current);
          navTimeoutRef.current = null;
        }
        setFadingOut(false);
        setEnteringDoor(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enteringDoor]);

  const enterDoor = useCallback(
    (id: DomainDoorId) => {
      if (enteringDoor) return;
      setHoveredDoor(null);
      setEnteringDoor(id);
    },
    [enteringDoor]
  );

  const handleEnterComplete = useCallback(
    (id: DomainDoorId) => {
      setFadingOut(true);
      const targetRoute = DOOR_ROUTE_MAP[id];
      if (navTimeoutRef.current !== null) {
        window.clearTimeout(navTimeoutRef.current);
      }
      navTimeoutRef.current = window.setTimeout(() => {
        router.push(targetRoute);
      }, 170);
    },
    [router]
  );

  const domainIcons: Record<DomainDoorId, typeof Code2> = {
    "build-lab": Code2,
    "ai-lab": Cpu,
    "experience-lab": PenTool,
    "creative-corner": Camera,
  };

  return (
    <section
      id="worlds"
      className="relative bg-[var(--surface-page)] py-20 sm:py-28 transition-colors duration-300"
    >
      <AmbientBackground variant="about" />

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Reveal>
            <SectionHeader
              number="01"
              label="INTERACTIVE ARCHITECTURAL GALLERY"
              title="Open a Door to Explore My Work"
              subtitle="Each architectural doorway leads into its own room and dedicated showcase—spanning web engineering, applied AI workflows, UI/UX interface craft, and visual storytelling."
            />
          </Reveal>

          {/* Accessible Quick Portal Pills */}
          <Reveal delay={0.06}>
            <nav
              aria-label="Domain doorway portals"
              className="flex flex-wrap gap-2"
            >
              {DOMAIN_DOORS.map((door) => {
                const Icon = domainIcons[door.id];
                const isActive =
                  hoveredDoor === door.id || enteringDoor === door.id;
                return (
                  <button
                    key={door.id}
                    type="button"
                    disabled={Boolean(enteringDoor)}
                    onClick={() => enterDoor(door.id)}
                    onMouseEnter={() => setHoveredDoor(door.id)}
                    onMouseLeave={() => setHoveredDoor(null)}
                    data-testid={`nav-door-${door.id}`}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200 cursor-pointer disabled:cursor-wait ${
                      isActive
                        ? "border-[var(--accent-coral)] bg-[var(--ink-primary)] text-[var(--surface-page)] shadow-sm"
                        : "border-[var(--border-strong)] bg-[var(--surface-paper)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)] hover:bg-[var(--surface-muted)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{door.title}</span>
                  </button>
                );
              })}
            </nav>
          </Reveal>
        </div>

        {/* Full Unobstructed 3D Gallery Stage */}
        <div className="relative mt-10">
          <PortfolioCanvas
            hoveredDoor={hoveredDoor}
            enteringDoor={enteringDoor}
            fadingOut={fadingOut}
            onHoverDoor={setHoveredDoor}
            onSelectDoor={enterDoor}
            onEnterComplete={handleEnterComplete}
          />
        </div>
      </div>
    </section>
  );
}
