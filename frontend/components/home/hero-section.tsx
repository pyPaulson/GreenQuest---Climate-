"use client";

import Image from "next/image";
import Link from "next/link";
import { Gamepad2, Leaf, Target } from "lucide-react";
import { motion } from "framer-motion";
import { slideUp, slideInFromRight, slideInFromLeft, staggerContainer, fadeIn } from "@/lib/animation";

export function HeroSection() {
  return (
    <motion.section 
      className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20 lg:py-24"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        <motion.div variants={slideInFromLeft}>
          <h1 className="max-w-md text-4xl font-semibold leading-[1.08] tracking-tight text-brand-forest sm:text-5xl">
            Turn Climate Awareness Into Climate Action
          </h1>
          <p className="mt-6 max-w-md text-sm leading-6 text-brand-forest/65 sm:text-base sm:leading-7">
            Experience the future of sustainability in Ghana. Build
            sustainable cities in Climate Town, then take on real-world
            challenges through GreenQuest to earn verifiable impact badges.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm font-medium">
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
        </motion.div>

        <motion.div className="relative" variants={slideInFromRight}>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-2xl shadow-brand-forest/15">
            <Image
              src="/images/makola-solar-canopy.png"
              alt="Ghanaian produce market shaded by solar-panel canopies"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={95}
              className="object-cover object-center"
            />
          </div>

          <motion.div 
            className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 shadow-xl backdrop-blur-sm sm:right-auto sm:w-auto"
            variants={slideUp}
          >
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
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
