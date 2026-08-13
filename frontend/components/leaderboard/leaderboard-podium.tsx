import Image from "next/image";
import { Leaf, Trophy } from "lucide-react";

const winners = [
  { rank: 2, name: "Ama Osei", group: "Accra Tech Hub", points: "12,450", image: "/avatars/avatar-a.jpg" },
  { rank: 1, name: "Kofi Annan Jr.", group: "Kumasi Eco-Alliance", points: "15,800", image: "/avatars/avatar-b.jpg" },
  { rank: 3, name: "Yao Mensah", group: "KNUST Green Club", points: "11,200", image: "/avatars/avatar-c.jpg" },
] as const;

export function LeaderboardPodium() {
  return (
    <section className="mt-10 grid items-end gap-5 md:grid-cols-3" aria-label="Top three champions">
      {winners.map((winner) => (
        <article key={winner.rank} className={`relative flex flex-col items-center rounded-xl bg-white p-6 text-center shadow-[0_8px_24px_rgba(22,51,42,.07)] ${winner.rank === 1 ? "min-h-72 border-2 border-[#d9ac20] md:order-none" : "min-h-64 ring-1 ring-brand-forest/8"}`}>
          <span className={`absolute -top-5 grid size-11 place-items-center rounded-full border-4 border-brand-cream font-semibold ${winner.rank === 1 ? "bg-[#d9ac20] text-white" : "bg-white text-brand-forest/55"}`}>{winner.rank === 1 ? <Trophy className="size-5" /> : winner.rank}</span>
          <span className={`relative mt-5 overflow-hidden rounded-full bg-brand-green ring-4 ${winner.rank === 1 ? "size-24 ring-[#d9ac20]" : "size-20 ring-brand-forest/10"}`}>
            <Image src={winner.image} alt={`${winner.name}, ${winner.group}`} fill sizes="288px" className="object-cover" />
          </span>
          <h2 className="mt-5 text-xl font-semibold">{winner.name}</h2><p className="mt-1 text-sm text-brand-forest/60">{winner.group}</p>
          <p className="mt-5 flex items-center gap-2 rounded-full bg-brand-cream px-5 py-2 font-mono text-sm font-semibold tracking-wider"><Leaf className="size-4 text-[#d0a51d]" />{winner.points} pts</p>
        </article>
      ))}
    </section>
  );
}
