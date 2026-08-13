import Image from "next/image";
import Link from "next/link";
import { MoreHorizontal, Trophy } from "lucide-react";

const citizens = [
  { rank: 1, name: "Ama Serwaa", points: "12,400", image: "/avatars/avatar-b.jpg" },
  { rank: 2, name: "Kwame Osei", points: "11,250", image: "/avatars/avatar-a.jpg" },
  { rank: 3, name: "Esi Appiah", points: "10,800", image: "/avatars/avatar-c.jpg" },
] as const;

export function CitizensLeaderboard() {
  return (
    <section className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-brand-forest">Top Citizens</h2>
        <button type="button" aria-label="More leaderboard options" className="grid size-9 place-items-center rounded-full hover:bg-brand-forest/5">
          <MoreHorizontal className="size-5" />
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col overflow-hidden rounded-xl bg-white shadow-[0_8px_24px_rgba(22,51,42,0.07)] ring-1 ring-brand-forest/8">
        <div className="border-b border-brand-forest/10 bg-brand-cream/70 px-5 py-4 text-center font-mono text-[0.65rem] uppercase tracking-[0.16em] text-brand-forest/60">
          National ranking
        </div>
        <ol className="p-3">
          {citizens.map((citizen) => (
            <li key={citizen.name} className="grid grid-cols-[1.5rem_2.25rem_1fr_auto] items-center gap-3 rounded-lg px-2 py-3">
              <span className="text-sm font-semibold text-[#ad8a12]">{citizen.rank}</span>
              <span className="relative size-9 overflow-hidden rounded-full bg-brand-forest ring-1 ring-brand-forest/10"><Image src={citizen.image} alt="" fill sizes="108px" className="object-cover" /></span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{citizen.name}</p>
                <p className="font-mono text-[0.65rem] text-brand-forest/55">{citizen.points} pts</p>
              </div>
              {citizen.rank === 1 ? <Trophy className="size-4 text-[#c8a01d]" /> : null}
            </li>
          ))}
          <li className="mt-2 grid grid-cols-[1.5rem_2.25rem_1fr] items-center gap-3 rounded-lg border border-brand-green/20 bg-brand-mint-soft/60 px-2 py-3 shadow-[inset_3px_0_0_var(--brand-green)]">
            <span className="text-sm font-semibold">42</span>
            <span className="relative size-9 overflow-hidden rounded-full bg-brand-cream ring-1 ring-brand-green">
              <Image
                src="/avatars/avatar-a.jpg"
                alt="Kofi Mensah"
                fill
                sizes="36px"
                className="object-cover"
              />
            </span>
            <div>
              <p className="text-sm font-semibold">Kofi Mensah (You)</p>
              <p className="font-mono text-[0.65rem] text-brand-green">4,500 pts</p>
            </div>
          </li>
        </ol>
        <Link href="/dashboard/leaderboard" className="mt-auto flex min-h-14 items-center justify-center border-t border-brand-forest/10 text-sm font-medium text-brand-green hover:bg-brand-cream/70">
          View full leaderboard
        </Link>
      </div>
    </section>
  );
}
