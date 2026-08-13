"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ChallengeCard, type Challenge } from "@/components/challenges/challenge-card";

const filters = ["All", "Physical", "Community", "Energy", "Policy"];
const challenges: Challenge[] = [
  { title: "Makola Market Cleanup", category: "Community", description: "Join local traders in sorting waste and setting up permanent recycling stations in central Accra.", points: 350, image: "/images/Background.png", alt: "Volunteers sorting plastic, metal, and other waste at Makola Market" },
  { title: "Solar Grid Maintenance", category: "Energy", description: "Assist technicians in cleaning panels and logging output metrics for the community micro-grid.", points: 500, image: "/images/Background(1).png", alt: "Technician connecting rooftop solar panels in a Ghanaian community" },
  { title: "Coastal Mangrove Planting", category: "Physical", description: "Help restore the coastal ecosystem by planting native mangrove saplings with local volunteers.", points: 450, image: "/images/Background(2).png", alt: "Volunteers planting mangrove saplings along Ghana's coast" },
];

export default function ChallengesPage() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleChallenges = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return challenges.filter((challenge) => {
      const matchesFilter = activeFilter === "All" || challenge.category === activeFilter;
      const matchesQuery =
        normalizedQuery === "" ||
        challenge.title.toLowerCase().includes(normalizedQuery) ||
        challenge.description.toLowerCase().includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    });
  }, [query, activeFilter]);

  return (
    <DashboardShell>
      <header className="flex items-start justify-between gap-5">
        <div>
          <h1 className="text-3xl font-semibold">Challenges Hub</h1>
          <p className="mt-2 text-sm text-brand-forest/60">Discover and join local sustainability initiatives.</p>
        </div>
        <Link href="/dashboard/challenges/submit" className="hidden min-h-11 items-center gap-2 rounded-lg bg-brand-green px-5 text-sm font-medium text-white sm:flex">
          <Plus className="size-4" />New Quest
        </Link>
      </header>

      <section className="mt-8 flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-brand-forest/8 lg:flex-row lg:items-center lg:gap-6 lg:p-7">
        <label className="relative min-w-0 lg:w-84 lg:shrink-0">
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-brand-forest/40" />
          <input
            type="search"
            placeholder="Search challenges..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-11 w-full rounded-lg border border-brand-forest/15 bg-brand-cream pl-11 pr-4 text-sm outline-none focus:ring-2 focus:ring-brand-green/30"
          />
        </label>
        <div className="flex min-w-0 flex-1 justify-start gap-2 overflow-x-auto pb-1 lg:justify-between lg:overflow-visible lg:pb-0">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={filter === activeFilter}
              className={`min-h-10 shrink-0 rounded-full px-5 text-xs font-medium lg:flex-1 ${
                filter === activeFilter
                  ? "bg-brand-forest text-white"
                  : "border border-brand-forest/20 hover:border-brand-green"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {visibleChallenges.length > 0 ? (
        <section className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleChallenges.map((challenge) => (
            <ChallengeCard key={challenge.title} challenge={challenge} />
          ))}
        </section>
      ) : (
        <p className="mt-10 text-center text-sm text-brand-forest/50">
          No challenges match your search.
        </p>
      )}
    </DashboardShell>
  );
}
