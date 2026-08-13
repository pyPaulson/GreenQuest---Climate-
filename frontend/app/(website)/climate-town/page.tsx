import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageReveal } from "@/components/page-reveal";
import {
  ArrowRight,
  Bolt,
  Factory,
  Leaf,
  Map,
  Recycle,
  Sprout,
  Trophy,
  Tractor,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Choose Your Path — Climate Town",
  description:
    "Build a sustainable Ghanaian town in the simulation or take real-world climate action with GreenQuest.",
};

const paths = [
  {
    eyebrow: "Simulation",
    title: "Climate Town Mayor",
    description:
      "Govern a growing Ghanaian town. Make critical decisions on energy, waste, and farming to balance the budget and protect the climate.",
    image: "/images/climate-town-simulation.png",
    imageAlt:
      "Illustrated sustainable Ghanaian town with solar energy and a busy market",
    href: "/onboarding?path=climate-town",
    cta: "Launch simulation",
    badgeIcon: Factory,
    buttonClassName: "bg-brand-green hover:bg-brand-forest-dark",
    features: [
      { label: "Energy", icon: Bolt },
      { label: "Waste", icon: Recycle },
      { label: "Farming", icon: Tractor },
    ],
  },
  {
    eyebrow: "Real-world action",
    title: "GreenQuest Champion",
    description:
      "Turn awareness into impact. Take on real-world challenges like tree planting and recycling to earn rewards and climb the leaderboard.",
    image: "/images/greenquest-real-world.png",
    imageAlt: "Ghanaian community members planting trees beside a local recycling hub",
    href: "/onboarding?path=greenquest",
    cta: "Start GreenQuest",
    badgeIcon: Leaf,
    buttonClassName: "bg-brand-green hover:bg-brand-forest-dark",
    features: [
      { label: "Planting", icon: Sprout },
      { label: "Local", icon: Map },
      { label: "Rewards", icon: Trophy },
    ],
  },
] as const;

export default function ClimateTownPage() {
  return (
    <PageReveal>
      <section className="bg-brand-cream px-5 py-12 sm:px-6 sm:py-16 lg:py-14">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-brand-forest sm:text-4xl">
            Choose Your Path
          </h1>
          <p className="mt-4 text-base leading-7 text-brand-forest/70">
            Welcome back. Are you ready to manage the big picture in the
            simulation, or take direct action in the real world today?
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-14">
          {paths.map((path) => {
            const BadgeIcon = path.badgeIcon;

            return (
              <article
                key={path.title}
                className="group overflow-hidden rounded-2xl bg-white shadow-[0_14px_40px_rgba(22,51,42,0.10)] ring-1 ring-brand-forest/5"
              >
                <div className="relative h-52 overflow-hidden sm:h-56">
                  <Image
                    src={path.image}
                    alt={path.imageAlt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.025]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-forest-dark via-brand-forest/20 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-[0.68rem] font-medium uppercase tracking-[0.14em] backdrop-blur-sm">
                      <BadgeIcon className="size-3.5" />
                      {path.eyebrow}
                    </div>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                      {path.title}
                    </h2>
                  </div>
                </div>

                <div className="flex min-h-72 flex-col p-6">
                  <p className="text-sm leading-6 text-brand-forest/70">
                    {path.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-3 gap-3" aria-label={`${path.title} features`}>
                    {path.features.map((feature) => {
                      const FeatureIcon = feature.icon;

                      return (
                        <li
                          key={feature.label}
                          className="flex min-h-16 flex-col items-center justify-center rounded-lg bg-brand-cream px-2 py-3 text-center"
                        >
                          <FeatureIcon className="size-5 text-brand-green" />
                          <span className="mt-1 text-[0.68rem] font-medium uppercase tracking-wider text-brand-forest/70">
                            {feature.label}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <Link
                    href={path.href}
                    className={`mt-6 flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium text-white shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 ${path.buttonClassName}`}
                  >
                    {path.cta}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      </section>
    </PageReveal>
  );
}
