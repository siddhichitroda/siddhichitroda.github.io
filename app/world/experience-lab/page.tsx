import type { Metadata } from "next";
import { DomainRoomPage } from "@/components/domain/DomainRoomPage";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Experience Lab · Siddhi Chitroda",
  description:
    "UI/UX design thinking, Figma prototyping, responsive grid craft, typography hierarchy, and digital user experience exploration.",
  alternates: {
    canonical: "/world/experience-lab/",
  },
};

export default function ExperienceLabPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <DomainRoomPage domainId="experience-lab" />
      <Footer />
    </div>
  );
}
