"use client";

import { motion, useReducedMotion } from "framer-motion";

export function PageReveal({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="min-h-full bg-brand-cream"
      initial={reduceMotion ? false : { opacity: 0.72, scale: 0.995 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
