"use client";

import { useState } from "react";
import { LeaderboardPodium } from "@/components/leaderboard/leaderboard-podium";
import { RankingsTable } from "@/components/leaderboard/rankings-table";
import { ComingSoonPanel } from "@/components/leaderboard/coming-soon-panel";

const tabs = ["Individual", "Teams", "Region", "Institution"] as const;
type Tab = (typeof tabs)[number];

export function LeaderboardView() {
  const [activeTab, setActiveTab] = useState<Tab>("Individual");

  return (
    <>
      <header className="flex flex-col gap-6 border-b border-brand-forest/10 pb-7 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">National Leaderboard</h1>
          <p className="mt-2 max-w-lg text-base leading-7 text-brand-forest/65">See how you rank among Ghana&apos;s top sustainability champions this month.</p>
        </div>
        <div className="grid w-full grid-cols-4 rounded-xl bg-brand-cream p-1 ring-1 ring-brand-forest/10 xl:w-lg">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              aria-pressed={activeTab === tab}
              className={`h-11 w-full rounded-lg px-3 text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "bg-white text-brand-forest shadow-sm"
                  : "text-brand-forest/65 hover:text-brand-forest"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {activeTab === "Individual" ? (
        <>
          <LeaderboardPodium />
          <RankingsTable />
        </>
      ) : (
        <ComingSoonPanel label={activeTab} />
      )}
    </>
  );
}
