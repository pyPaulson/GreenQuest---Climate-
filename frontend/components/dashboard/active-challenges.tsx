import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bike, Star } from "lucide-react";

const challenges = [
  {
    title: "Makola Market Cleanup Initiative",
    description: "Join the community effort to segregate waste and promote recycling around the central market.",
    image: "/images/Urban Garden.png",
    imageAlt: "Community members tending an urban garden in central Accra",
    badge: "Ends in 3 days",
    points: 500,
    action: "Log progress",
  },
  {
    title: "Zero-Emission Commute",
    description: "Cycle or walk to work for 5 days this week and reduce your personal emissions.",
    image: null,
    imageAlt: "",
    badge: "Weekly goal",
    points: 300,
    action: "Update",
  },
] as const;

export function ActiveChallenges() {
  return (
    <section className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-brand-forest">Active Challenges</h2>
        <Link href="/dashboard/challenges" className="flex items-center gap-1 text-sm font-medium text-brand-green hover:underline">
          View all <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="mt-4 grid flex-1 grid-rows-2 gap-4">
        {challenges.map((challenge) => (
          <article key={challenge.title} className="grid min-h-44 overflow-hidden rounded-xl bg-white shadow-[0_8px_24px_rgba(22,51,42,0.07)] ring-1 ring-brand-forest/8 sm:grid-cols-[10.5rem_1fr] xl:grid-cols-[12rem_1fr]">
            <div className="relative min-h-44 overflow-hidden bg-[#d9e1bc]">
              {challenge.image ? (
                <Image src={challenge.image} alt={challenge.imageAlt} fill sizes="192px" className="object-cover" />
              ) : (
                <div className="grid h-full min-h-44 place-items-center bg-[radial-gradient(circle_at_top_left,#dce8bf,#bfcf9e)]">
                  <Bike className="size-16 text-[#739b38]" />
                </div>
              )}
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-brand-forest shadow-sm">
                {challenge.badge}
              </span>
            </div>
            <div className="flex min-w-0 flex-col p-5">
              <h3 className="text-base font-semibold text-brand-forest">{challenge.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-brand-forest/65 xl:line-clamp-none">{challenge.description}</p>
              <div className="mt-auto flex items-center justify-between gap-4 border-t border-brand-forest/10 pt-4">
                <span className="flex items-center gap-1.5 text-xs font-medium"><Star className="size-4 text-[#b18d0d]" />{challenge.points} pts</span>
                <Link href="/dashboard/challenges" className="rounded-lg bg-brand-green px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-brand-forest">
                  {challenge.action}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
