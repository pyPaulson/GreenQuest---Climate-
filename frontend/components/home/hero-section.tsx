import Image from "next/image";
import Link from "next/link";
import { Gamepad2, Leaf, Target } from "lucide-react";

export function HeroSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-brand-forest sm:text-5xl">
            Turn Climate Awareness Into Climate Action
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-brand-forest/60">
            Experience the future of sustainability in Ghana. Build
            sustainable cities in Climate Town, then take on real-world
            challenges through GreenQuest to earn verifiable impact badges.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-8 text-sm font-medium">
            <Link
              href="/climate-town"
              className="flex items-center gap-2 text-brand-forest transition-colors hover:text-brand-green"
            >
              <Gamepad2 className="size-4" />
              Play Climate Town
            </Link>
            <Link
              href="/quests"
              className="flex items-center gap-2 text-brand-forest transition-colors hover:text-brand-green"
            >
              <Target className="size-4" />
              Start GreenQuest
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-xl shadow-brand-forest/10">
            <Image
              src="/hero-market.svg"
              alt="Solar canopies shading a bustling Ghanaian market"
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur sm:right-auto sm:w-auto">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-mint-soft text-brand-green">
              <Leaf className="size-5" />
            </span>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-brand-forest/50">
                Community Initiative
              </p>
              <p className="text-sm font-semibold text-brand-forest">
                Makola Solar Canopy
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
