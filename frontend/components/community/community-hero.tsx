import Image from "next/image";
import { Leaf, Sprout } from "lucide-react";

import { communityHeroMetrics as metrics } from "@/mock/data";

export function CommunityHero() {
  return (
    <section className="relative isolate min-h-56 overflow-hidden sm:min-h-64">
      <Image src="/forest.png" alt="Aerial view of Ghana's green forest landscape" fill priority sizes="100vw" className="object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-cream/90 via-brand-cream/60 to-brand-cream/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-cream via-transparent to-transparent" />
      <div className="relative mx-auto flex min-h-56 w-full max-w-6xl flex-col justify-center px-5 py-8 sm:min-h-64 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-mint-soft/95 px-3 py-1.5 font-mono text-xs font-medium text-brand-green shadow-sm"><Sprout className="size-3.5" />Top 100 Team</span>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-brand-forest sm:text-4xl">Accra Canopy Project</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-brand-forest/70 sm:text-base">Urban afforestation initiative focused on restoring green spaces across Greater Accra.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {metrics.map((metric) => { const Icon = metric.icon; return (
              <article key={metric.label} className="min-w-28 rounded-xl bg-white/90 p-3.5 text-center shadow-lg backdrop-blur-sm ring-1 ring-white/60 sm:min-w-32">
                <Icon className="mx-auto size-4 text-brand-green" />
                <p className="mt-2 font-mono text-[.65rem] uppercase tracking-wider text-brand-forest/55">{metric.label}</p>
                <p className="mt-1 text-2xl font-semibold">{metric.value}</p>
                <p className="text-xs text-brand-forest/55">{metric.suffix}</p>
              </article>
            ); })}
          </div>
        </div>
      </div>
    </section>
  );
}
