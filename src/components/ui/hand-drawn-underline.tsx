"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/hooks/use-reduced-motion-safe";

export function HandDrawnUnderline({ className = "text-accent" }: { className?: string }) {
  const reduceMotion = useReducedMotionSafe();

  return (
    <svg
      viewBox="0 0 260 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute -bottom-2.5 left-0 w-full overflow-visible pointer-events-none h-4 ${className}`}
      aria-hidden="true"
    >
      <motion.path
        d="M 4,12 C 50,4 130,16 200,6 C 225,2 245,9 256,6"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
          delay: 0.2,
        }}
      />
    </svg>
  );
}
