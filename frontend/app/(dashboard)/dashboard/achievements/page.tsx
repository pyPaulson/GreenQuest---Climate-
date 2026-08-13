import type { Metadata } from "next";

import { AchievementsView } from "@/components/achievements/achievements-view";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export const metadata: Metadata = { title: "Achievements & Badges — GreenQuest" };

export default function AchievementsPage() {
  return (
    <DashboardShell>
      <AchievementsView />
    </DashboardShell>
  );
}
