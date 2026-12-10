import type { Metadata } from "next";
import { DomainRoomPage } from "@/components/domain/DomainRoomPage";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Creative Corner · Siddhi Chitroda",
  description:
    "Visual storytelling, Canva design layouts, poster composition, photo framing, and video editing as a complementary creative interest.",
  alternates: {
    canonical: "/world/creative-corner/",
  },
};

export default function CreativeCornerPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <DomainRoomPage domainId="creative-corner" />
      <Footer />
    </div>
  );
}
