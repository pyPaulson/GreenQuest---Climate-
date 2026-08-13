import type { Metadata } from "next";
import { CommunityHero } from "@/components/community/community-hero";
import { TeamSummary } from "@/components/community/team-summary";
import { ActivityFeed } from "@/components/community/activity-feed";
import { NationalRanking } from "@/components/community/national-ranking";
import { PageReveal } from "@/components/page-reveal";

export const metadata: Metadata = {
  title: "GreenQuest — Accra Canopy Project",
  description: "Follow local sustainability teams and real-world climate action across Ghana.",
};

export default function QuestsPage() {
  return (
    <PageReveal>
      <div className="bg-brand-cream">
      <CommunityHero />
      <div className="mx-auto grid w-full max-w-6xl items-start gap-6 px-5 pb-16 pt-8 sm:px-6 lg:grid-cols-[minmax(0,2.15fr)_minmax(17rem,1fr)] lg:pb-24">
        <div className="min-w-0">
          <TeamSummary />
          <ActivityFeed />
        </div>
        <NationalRanking />
      </div>
      </div>
    </PageReveal>
  );
}
