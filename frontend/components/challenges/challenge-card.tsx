import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

export type Challenge = { title: string; category: string; description: string; points: number; image: string; alt: string };

export function ChallengeCard({ challenge }: { challenge: Challenge }) {
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow-[0_8px_24px_rgba(22,51,42,.08)] ring-1 ring-brand-forest/8">
      <div className="relative h-48 overflow-hidden">
        <Image src={challenge.image} alt={challenge.alt} fill sizes="(min-width:768px) 33vw,100vw" className="object-cover" />
        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 font-mono text-[.65rem] uppercase tracking-wider text-brand-green">{challenge.category}</span>
      </div>
      <div className="p-5">
        <h2 className="text-lg font-semibold">{challenge.title}</h2>
        <p className="mt-2 line-clamp-3 min-h-18 text-sm leading-6 text-brand-forest/65">{challenge.description}</p>
        <div className="mt-5 flex items-center justify-between border-t border-brand-forest/10 pt-4">
          <span className="flex items-center gap-1.5 text-xs font-medium text-[#9a7410]"><Star className="size-4" />+{challenge.points} XP</span>
          <Link href="/dashboard/challenges/submit" className="rounded-lg border border-brand-green px-4 py-2 text-xs font-medium text-brand-green hover:bg-brand-green hover:text-white">View details</Link>
        </div>
      </div>
    </article>
  );
}
