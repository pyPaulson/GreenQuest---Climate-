import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageReveal } from "@/components/page-reveal";
import {
  ArrowRight,
  Banknote,
  BriefcaseBusiness,
  Building2,
  Download,
  Leaf,
  Smile,
  Trophy,
} from "lucide-react";

export const metadata: Metadata = {
  title: "The Bridge — GreenQuest",
  description:
    "Turn your Climate Town simulation results into real-world climate action across Ghana.",
};

import { impactMetrics, challenges } from "@/mock/data";

export default function TheBridgePage() {
  return (
    <PageReveal>
      <div className="bg-brand-cream text-brand-forest">
      <section className="px-5 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-12 lg:pb-24">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-green px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-white shadow-sm">
              <Trophy className="size-4" />
              Simulation complete
            </div>
            <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Your Impact Recorded
            </h1>
            <p className="mt-4 text-base leading-7 text-brand-forest/70">
              As Mayor, your decisions have reshaped the future of your city.
              See how your choices translate to real-world climate action.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[0.92fr_1.88fr]">
            <article className="flex min-h-80 flex-col items-center justify-center rounded-xl bg-white p-7 text-center shadow-[0_10px_30px_rgba(22,51,42,0.08)] ring-1 ring-black/[0.03] lg:row-span-2">
              <h2 className="text-lg font-semibold">Climate Health Score</h2>
              <div
                className="mt-7 grid size-44 place-items-center rounded-full p-4"
                style={{
                  background:
                    "conic-gradient(var(--brand-green) 0deg 295deg, rgba(22, 51, 42, 0.10) 295deg 360deg)",
                }}
                role="img"
                aria-label="Climate health score: 82 out of 100"
              >
                <div className="grid size-full place-items-center rounded-full bg-white">
                  <div>
                    <p className="text-4xl font-semibold leading-none">82</p>
                    <p className="mt-2 font-mono text-xs text-brand-forest/60">
                      / 100
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-5 rounded-full bg-brand-mint-soft px-4 py-1.5 text-xs font-medium text-brand-green">
                ↗ +15 pts from baseline
              </p>
            </article>

            <div className="grid gap-5 sm:grid-cols-2">
              {impactMetrics.map((metric) => {
                const Icon = metric.icon;

                return (
                  <article
                    key={metric.label}
                    className="rounded-xl bg-white p-6 shadow-[0_10px_30px_rgba(22,51,42,0.08)] ring-1 ring-black/[0.03]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-xs font-medium uppercase tracking-wider text-brand-forest/60">
                        {metric.label}
                      </p>
                      <Icon className="size-5 text-brand-green" />
                    </div>
                    <p className="mt-10 text-3xl font-semibold tracking-tight">
                      {metric.value}
                    </p>
                    <div
                      className="mt-5 h-2 overflow-hidden rounded-full bg-brand-forest/10"
                      role="progressbar"
                      aria-label={metric.label}
                      aria-valuenow={metric.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className={`h-full rounded-full ${metric.accentClassName}`}
                        style={{ width: `${metric.progress}%` }}
                      />
                    </div>
                  </article>
                );
              })}
            </div>

            <article className="flex flex-col gap-6 rounded-xl bg-white p-6 shadow-[0_10px_30px_rgba(22,51,42,0.08)] ring-1 ring-black/[0.03] sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-brand-forest/60">
                  Budget remaining
                </p>
                <p className="mt-2 flex items-center gap-2 text-2xl font-semibold">
                  <Banknote className="size-5 text-brand-green" />
                  GHS 450,000
                </p>
              </div>
              <div className="flex items-center gap-4 sm:text-right">
                <div>
                  <p className="font-mono text-xs tracking-widest text-brand-green">
                    Efficient spending
                  </p>
                  <p className="mt-1 text-sm text-brand-forest/60">
                    18% under budget
                  </p>
                </div>
                <Building2 className="size-8 text-brand-green" />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="border-t border-brand-forest/10 bg-white/25 px-5 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Your Path to Real-World Impact
            </h2>
            <p className="mt-4 text-base leading-7 text-brand-forest/70">
              Based on your simulation strategy prioritizing renewable energy
              and waste management, we&apos;ve unlocked three localized challenges
              in Ghana to begin your GreenQuest.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {challenges.map((challenge) => (
              <article
                key={challenge.title}
                className="group overflow-hidden rounded-xl bg-white shadow-[0_10px_28px_rgba(22,51,42,0.09)] ring-1 ring-black/[0.04]"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={challenge.image}
                    alt={challenge.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.025]"
                  />
                  <span className="absolute right-3 top-3 rounded-md bg-white/95 px-2.5 py-1 font-mono text-xs font-semibold text-brand-green shadow-sm">
                    {challenge.points}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold">{challenge.title}</h3>
                  <p className="mt-2 min-h-18 text-sm leading-6 text-brand-forest/70">
                    {challenge.description}
                  </p>
                  <div className="mt-5 flex items-center gap-2 border-t border-brand-forest/15 pt-4 text-xs text-brand-forest/70">
                    <BriefcaseBusiness className="size-5 shrink-0 text-brand-green" />
                    <span>
                      Supports: {" "}
                      <strong className="font-medium text-brand-forest">
                        {challenge.supports}
                      </strong>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-14 flex w-full max-w-sm flex-col items-stretch border-t border-brand-forest/15 pt-8">
            <Link
              href="/onboarding?path=greenquest"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-green px-7 text-base font-medium text-white shadow-md transition-colors hover:bg-brand-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
            >
              Start My GreenQuest
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="/greenquest-simulation-report.txt"
              download
              className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-brand-forest/40 bg-transparent px-6 text-sm font-medium text-brand-forest transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
            >
              <Download className="size-4" />
              Download Simulation Report
            </a>
          </div>
        </div>
      </section>
      </div>
    </PageReveal>
  );
}
