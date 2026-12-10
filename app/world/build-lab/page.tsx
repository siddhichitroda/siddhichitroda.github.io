import type { Metadata } from "next";
import { DomainRoomPage } from "@/components/domain/DomainRoomPage";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Build Lab · Siddhi Chitroda",
  description:
    "Frontend development, responsive interfaces, React, Next.js, PHP, MySQL, and full-stack web applications including Smart Canteen and Food Donation.",
  alternates: {
    canonical: "/world/build-lab/",
  },
};

export default function BuildLabPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <DomainRoomPage domainId="build-lab" />
      <Footer />
    </div>
  );
}
