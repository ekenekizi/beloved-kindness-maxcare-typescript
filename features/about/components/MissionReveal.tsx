"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type MissionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function MissionReveal({
  children,
  className,
  delay = 0,
}: MissionRevealProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={
        reducedMotion
          ? { opacity: 1, y: 0 }
          : { opacity: [0, 1], y: [10, 0] }
      }
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: reducedMotion ? 0 : 0.85,
        delay: reducedMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
