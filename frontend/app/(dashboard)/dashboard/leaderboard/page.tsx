import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { LeaderboardView } from "@/components/leaderboard/leaderboard-view";

export const metadata: Metadata = { title: "National Leaderboard — GreenQuest" };

export default function LeaderboardPage() {
  return (
    <DashboardShell>
      <LeaderboardView />
    </DashboardShell>
  );
}
