import type { LucideIcon } from "lucide-react";

interface StatCardProps { title: string; value: string | number; subtext?: string; trend?: string; icon: LucideIcon; iconBgColor?: string; iconColor?: string }

export function StatCard({ title, value, subtext, trend, icon: Icon, iconColor = "text-brand-green" }: StatCardProps) {
  return (
    <article className="flex items-start gap-4 px-7 py-1 first:pl-0 last:pr-0">
      <Icon className={`mt-1 size-5 shrink-0 ${iconColor}`} />
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-forest/45">{title}</p>
        <p className="mt-5 text-4xl font-semibold tracking-tight text-brand-forest">{value}</p>
        <p className={`mt-2 text-sm ${trend ? "text-brand-green" : "text-brand-forest/45"}`}>
          {trend ?? subtext}
        </p>
      </div>
    </article>
  );
}
