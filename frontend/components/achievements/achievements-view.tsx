import {
  ArrowLeft,
  Award,
  Building2,
  Leaf,
  LockKeyhole,
  Trees,
  Trophy,
} from "lucide-react";
import Link from "next/link";

const badges = [
  {
    level: 1,
    title: "Seedling",
    description: "Complete your first 5 foundational quests in Climate Town.",
    progress: 100,
    status: "Unlocked",
    icon: Leaf,
    tone: "green",
  },
  {
    level: 2,
    title: "Sapling",
    description: "Reduce personal carbon emissions by 15% over a 30-day period.",
    progress: 65,
    status: "In Progress (13/20 Days)",
    icon: Trees,
    tone: "gold",
  },
  {
    level: 3,
    title: "GreenGuard",
    description: "Organize a community cleanup event in your local district.",
    progress: 8,
    status: "Requires Sapling Badge",
    icon: Building2,
    tone: "locked",
  },
  {
    level: 4,
    title: "EcoChampion",
    description: "Achieve top 10 status on the regional leaderboard for 3 consecutive weeks.",
    progress: 0,
    status: "Requires GreenGuard Badge",
    icon: Trophy,
    tone: "locked",
  },
  {
    level: 5,
    title: "Climate Warrior",
    description: "Spearhead a major verifiable sustainability project recognized by local authorities.",
    progress: 0,
    status: "Requires EcoChampion Badge",
    icon: Award,
    tone: "locked",
  },
] as const;

export function AchievementsView() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <header>
        <Link
          href="/dashboard/profile"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-brand-green hover:text-brand-forest"
        >
          <ArrowLeft className="size-4" /> Back to Profile
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight text-brand-forest">
          Achievements &amp; Badges
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-brand-forest/65">
          Track your progress and unlock exclusive badges as you complete sustainability
          challenges across Ghana. Every action counts towards a greener future.
        </p>
      </header>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {badges.map((badge) => {
          const Icon = badge.icon;
          const isLocked = badge.tone === "locked";
          const isGold = badge.tone === "gold";

          return (
            <article
              key={badge.title}
              className={`flex min-h-[29rem] flex-col rounded-xl bg-[#f9f8f4] p-5 text-center shadow-[0_10px_28px_rgba(22,51,42,0.08)] ring-1 ${
                isGold ? "ring-[#d7c681]" : "ring-brand-forest/8"
              }`}
            >
              <div
                className={`mx-auto grid size-24 place-items-center rounded-full ${
                  isLocked
                    ? "bg-brand-forest/7 text-brand-forest/25"
                    : isGold
                      ? "bg-[#fff1bd] text-[#e2a900]"
                      : "bg-brand-mint-soft text-[#44b652]"
                }`}
              >
                <Icon className="size-12" />
              </div>

              <span
                className={`mx-auto -mt-2 rounded-full px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-wider text-white ${
                  isLocked ? "bg-brand-forest/35" : isGold ? "bg-[#d5a400]" : "bg-brand-green"
                }`}
              >
                Level {badge.level}
              </span>

              <h2 className="mt-4 text-base font-semibold text-brand-forest">{badge.title}</h2>
              <p className={`mt-2 text-xs leading-5 ${isLocked ? "text-brand-forest/40" : "text-brand-forest/65"}`}>
                {badge.description}
              </p>

              <div className="mt-auto pt-8">
                <div className="flex justify-between font-mono text-[0.58rem] uppercase tracking-wider text-brand-forest/45">
                  <span>Progress</span>
                  <span>{badge.progress}%</span>
                </div>
                <div
                  className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-forest/10"
                  role="progressbar"
                  aria-label={`${badge.title} progress`}
                  aria-valuenow={badge.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={`h-full rounded-full ${isGold ? "bg-[#d5a400]" : "bg-brand-green"}`}
                    style={{ width: `${badge.progress}%` }}
                  />
                </div>
                <p
                  className={`mt-4 flex min-h-8 items-start justify-center gap-1 text-[0.6rem] font-medium leading-4 ${
                    isLocked ? "text-brand-forest/45" : isGold ? "text-[#b88c00]" : "text-brand-green"
                  }`}
                >
                  {isLocked ? <LockKeyhole className="mt-0.5 size-3 shrink-0" /> : null}
                  {badge.status}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
