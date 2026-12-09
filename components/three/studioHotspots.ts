export type StudioHotspotId =
  | "workstation"
  | "ai-neural"
  | "web-window"
  | "database"
  | "code-block";

export interface StudioHotspotMeta {
  id: StudioHotspotId;
  shortLabel: string;
  title: string;
  stackSummary: string;
}

export const STUDIO_HOTSPOTS: readonly StudioHotspotMeta[] = [
  {
    id: "workstation",
    shortLabel: "Workstation",
    title: "Web Dev Workstation",
    stackSummary: "Next.js · React · WordPress",
  },
  {
    id: "ai-neural",
    shortLabel: "AI Graph",
    title: "AI Workflow Pipeline",
    stackSummary: "LangGraph · Groq API · FastAPI",
  },
  {
    id: "web-window",
    shortLabel: "Browser UI",
    title: "Responsive Interfaces",
    stackSummary: "HTML5 · CSS3 · Tailwind · Bootstrap",
  },
  {
    id: "database",
    shortLabel: "Databases",
    title: "Relational Data Store",
    stackSummary: "MySQL · PostgreSQL · Oracle",
  },
  {
    id: "code-block",
    shortLabel: "Code",
    title: "Core Languages & Logic",
    stackSummary: "Python · Java · PHP · JavaScript",
  },
] as const;

export function getHotspotMeta(id: StudioHotspotId | null): StudioHotspotMeta {
  return (
    STUDIO_HOTSPOTS.find((item) => item.id === id) ?? STUDIO_HOTSPOTS[0]
  );
}
