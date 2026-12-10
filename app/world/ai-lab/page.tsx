import type { Metadata } from "next";
import { DomainRoomPage } from "@/components/domain/DomainRoomPage";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "AI Lab · Siddhi Chitroda",
  description:
    "Applied AI workflows, Python, FastAPI, LangGraph, Groq API, and MedIntel AI Pharmaceutical Complaint Management System.",
  alternates: {
    canonical: "/world/ai-lab/",
  },
};

export default function AILabPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <DomainRoomPage domainId="ai-lab" />
      <Footer />
    </div>
  );
}
