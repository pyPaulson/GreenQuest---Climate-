import { Flame, Leaf, ShieldCheck, Trophy } from "lucide-react";

const stats = [
  {
    label: "CO₂ avoided",
    value: "120",
    suffix: "kg",
    icon: Leaf,
    detail: "68% of monthly goal",
    progress: 68,
    color: "bg-brand-forest/70",
  },
  {
    label: "Total points",
    value: "4,500",
    suffix: null,
    icon: Trophy,
    detail: "+350 this week",
    progress: null,
    color: "bg-[#c7a62b]",
  },
  {
    label: "Current badge",
    value: "GreenGuard",
    suffix: null,
    icon: ShieldCheck,
    detail: "Top 18% of citizens",
    progress: null,
    color: "bg-brand-green",
  },
  {
    label: "Action streak",
    value: "12",
    suffix: "days",
    icon: Flame,
    detail: "Personal best: 16 days",
    progress: 75,
    color: "bg-[#c46d32]",
  },
] as const;

export function ImpactStats() {
  return (
    <section className="mt-8" aria-label="Impact overview">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <article
              key={stat.label}
              className="min-h-44 rounded-xl bg-white p-5 shadow-[0_8px_24px_rgba(22,51,42,0.07)] ring-1 ring-brand-forest/8"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.13em] text-brand-forest/60">
                  {stat.label}
                </p>
                <span className="grid size-9 place-items-center rounded-full bg-brand-cream">
                  <Icon className="size-4 text-brand-green" />
                </span>
              </div>
              <p className={`mt-6 flex items-center gap-2 font-semibold tracking-tight ${stat.label === "Current badge" ? "text-xl" : "text-3xl"}`}>
                {stat.label === "Current badge" ? <ShieldCheck className="size-8 text-brand-green" /> : null}
                {stat.value}
                {stat.suffix ? (
                  <span className="text-xs font-medium uppercase text-brand-forest/60">{stat.suffix}</span>
                ) : null}
              </p>
              {stat.label === "Action streak" ? (
                <div className="mt-5 flex gap-1.5" aria-label="12 day action streak">
                  {Array.from({ length: 7 }, (_, index) => <span key={index} className={`h-2 flex-1 rounded-sm ${index < 5 ? "bg-[#c46d32]" : "bg-brand-forest/10"}`} />)}
                </div>
              ) : stat.progress !== null ? (
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-brand-forest/10">
                  <div className={`h-full rounded-full ${stat.color}`} style={{ width: `${stat.progress}%` }} />
                </div>
              ) : null}
              {stat.label !== "Current badge" ? <p className="mt-3 text-xs text-brand-green">{stat.detail}</p> : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
