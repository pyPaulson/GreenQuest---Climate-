import Link from "next/link";
import { Trophy } from "lucide-react";

const teams = [
  { rank: 1, name: "Kumasi Green", points: "15.2k" },
  { rank: 2, name: "Eco Volta", points: "14.8k" },
  { rank: 3, name: "Tamale Sun", points: "12.1k" },
  { rank: 4, name: "Accra Canopy", points: "11.5k", current: true },
  { rank: 5, name: "Cape Coast Clean", points: "10.9k" },
] as const;

export function NationalRanking() {
  return (
    <aside className="rounded-xl bg-white p-6 shadow-[0_8px_24px_rgba(22,51,42,.07)] ring-1 ring-brand-forest/5 lg:sticky lg:top-6">
      <h2 className="flex items-center gap-2 text-lg font-semibold"><Trophy className="size-5 text-[#b58c0a]" />National Ranking</h2>
      <div className="mx-auto mt-6 grid size-32 place-items-center rounded-full border-4 border-[#e9b924]"><div className="text-center"><p className="font-mono text-[.65rem] uppercase tracking-wider text-brand-forest/50">Rank</p><p className="text-4xl font-semibold text-[#8c6c08]">#4</p></div></div>
      <ol className="mt-7 space-y-2">
        {teams.map((team) => (
          <li key={team.name} className={`grid grid-cols-[1.5rem_1fr_auto] items-center gap-2 rounded-lg px-3 py-3 text-xs ${"current" in team && team.current ? "bg-brand-mint-soft text-brand-green" : "bg-brand-cream/70"}`}>
            <span>{team.rank}</span><span className="font-medium">{team.name}</span><span className="font-mono text-[.65rem]">{team.points}</span>
          </li>
        ))}
      </ol>
      <Link href="/dashboard/leaderboard" className="mt-6 flex min-h-11 items-center justify-center text-sm font-medium text-brand-green underline underline-offset-4">View Full Leaderboard</Link>
    </aside>
  );
}
