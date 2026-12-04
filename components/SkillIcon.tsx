import {
  Bug,
  CheckSquare,
  ClipboardCheck,
  Database,
  MonitorSmartphone,
} from "lucide-react";
import {
  siBootstrap,
  siCss,
  siHtml5,
  siJavascript,
  siMysql,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siWoocommerce,
  siWordpress,
} from "simple-icons";

interface SkillIconProps {
  skill: string;
}

interface SimpleIconEntry {
  path: string;
  hex: string;
  title: string;
  /** Light-mode / dark-mode accessible overrides or backing plate for cutout icons */
  plateBg?: string;
  customHex?: string;
}

const SIMPLE_ICON_MAP: Record<string, SimpleIconEntry> = {
  Python: {
    path: siPython.path,
    hex: siPython.hex,
    title: "Python",
  },
  "Core Java": {
    path: siOpenjdk.path,
    hex: siOpenjdk.hex,
    title: "Java",
    customHex: "C76D3B",
  },
  PHP: {
    path: siPhp.path,
    hex: siPhp.hex,
    title: "PHP",
  },
  JavaScript: {
    path: siJavascript.path,
    hex: siJavascript.hex,
    title: "JavaScript",
    plateBg: "#171A18",
  },
  HTML5: {
    path: siHtml5.path,
    hex: siHtml5.hex,
    title: "HTML5",
  },
  CSS3: {
    path: siCss.path,
    hex: siCss.hex,
    title: "CSS3",
    plateBg: "#FBFAF6",
  },
  Bootstrap: {
    path: siBootstrap.path,
    hex: siBootstrap.hex,
    title: "Bootstrap",
  },
  MySQL: {
    path: siMysql.path,
    hex: siMysql.hex,
    title: "MySQL",
  },
  PostgreSQL: {
    path: siPostgresql.path,
    hex: siPostgresql.hex,
    title: "PostgreSQL",
  },
  WordPress: {
    path: siWordpress.path,
    hex: siWordpress.hex,
    title: "WordPress",
  },
  WooCommerce: {
    path: siWoocommerce.path,
    hex: siWoocommerce.hex,
    title: "WooCommerce",
  },
};

export function SkillIcon({ skill }: SkillIconProps) {
  const simpleEntry = SIMPLE_ICON_MAP[skill];

  if (simpleEntry) {
    const fillHex = `#${simpleEntry.customHex ?? simpleEntry.hex}`;

    return (
      <span
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105"
        style={
          simpleEntry.plateBg
            ? { backgroundColor: simpleEntry.plateBg }
            : undefined
        }
        aria-hidden="true"
      >
        <svg
          role="img"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill={fillHex}
        >
          <path d={simpleEntry.path} />
        </svg>
      </span>
    );
  }

  // Brand emblems not distributed in current simple-icons package
  if (skill === "Oracle") {
    return (
      <span
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <svg
          role="img"
          viewBox="0 0 24 24"
          className="h-5 w-5 text-[#C74634] dark:text-[#E55B48]"
          fill="none"
          stroke="currentColor"
          strokeWidth={3.1}
        >
          <rect x="2.5" y="7" width="19" height="10" rx="5" />
        </svg>
      </span>
    );
  }

  if (skill === "Power BI") {
    return (
      <span
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <svg
          role="img"
          viewBox="0 0 24 24"
          className="h-5 w-5 text-[#C8960A] dark:text-[#F2C811]"
          fill="currentColor"
        >
          <rect x="3" y="12" width="4.5" height="9" rx="1" opacity={0.75} />
          <rect x="9.75" y="7" width="4.5" height="14" rx="1" opacity={0.9} />
          <rect x="16.5" y="3" width="4.5" height="18" rx="1" />
        </svg>
      </span>
    );
  }

  // Non-brand technical concepts rendered via Lucide icons
  const iconClass =
    "h-5 w-5 text-[var(--accent-olive)] transition-transform duration-200 group-hover:scale-105";

  return (
    <span
      className="inline-flex h-6 w-6 shrink-0 items-center justify-center"
      aria-hidden="true"
    >
      {skill === "Responsive Web Design" && (
        <MonitorSmartphone className={iconClass} strokeWidth={1.75} />
      )}
      {skill === "RDBMS" && (
        <Database className={iconClass} strokeWidth={1.75} />
      )}
      {skill === "Manual Testing" && (
        <ClipboardCheck className={iconClass} strokeWidth={1.75} />
      )}
      {skill === "Functional Testing" && (
        <CheckSquare className={iconClass} strokeWidth={1.75} />
      )}
      {skill === "Bug Identification" && (
        <Bug className={iconClass} strokeWidth={1.75} />
      )}
    </span>
  );
}
