import { HeroSection } from "@/components/home/hero-section";
import { FeaturesSection } from "@/components/home/features-section";
import { StatsSection } from "@/components/home/stats-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GreenQuest — Climate Action",
  description: "Turn Climate Awareness Into Climate Action in Ghana.",
};

export default function HomePage() {
  return (
    <main className="bg-brand-cream">
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
    </main>
  );
}
