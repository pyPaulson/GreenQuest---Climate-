import type { Metadata } from "next";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { ImpactStats } from "@/components/dashboard/impact-stats";
import { ActiveChallenges } from "@/components/dashboard/active-challenges";
import { CitizensLeaderboard } from "@/components/dashboard/citizens-leaderboard";

export const metadata: Metadata = {
  title: "Dashboard — GreenQuest",
  description: "Track your GreenQuest challenges, points, and climate impact.",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-[1440px] bg-brand-cream shadow-2xl">
      <DashboardSidebar />

      <div className="min-w-0 flex-1">
        <DashboardHeader />
        <main className="px-5 pb-10 pt-5 sm:px-8 lg:px-10 lg:pb-12 lg:pt-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-brand-forest sm:text-3xl">
              Welcome back, Kofi!
            </h1>
            <p className="mt-2 text-sm text-brand-forest/65">
              Your sustainability impact is growing. Here is your dashboard overview.
            </p>
          </div>

          <ImpactStats />

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(15rem,1fr)] xl:grid-cols-[minmax(0,2.2fr)_minmax(17rem,1fr)]">
            <ActiveChallenges />
            <CitizensLeaderboard />
          </div>
        </main>
      </div>
    </div>
  );
}
