"use client";

import { motion } from "framer-motion";
import { scaleUp, staggerContainer } from "@/lib/animation";

const stats = [
  { value: "25k", label: "Virtual Trees Planted" },
  { value: "1.2M", label: "Liters Water Saved" },
  { value: "45", label: "Solar Grids Active" },
];

export function StatsSection() {
  return (
    <section className="bg-brand-forest-dark">
      <motion.div 
        className="mx-auto grid w-full max-w-6xl grid-cols-1 divide-y divide-white/10 px-6 py-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={scaleUp}
            className="flex flex-col items-center gap-1 py-6 text-center sm:py-0"
          >
            <p className="text-4xl font-semibold text-brand-mint">
              {stat.value}
            </p>
            <p className="text-sm text-white/70">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
