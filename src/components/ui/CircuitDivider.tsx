"use client";

import { motion } from "framer-motion";

// The site's recurring signature motion: a thin gold trace that draws itself
// left-to-right when scrolled into view, like current finding a path through
// a circuit. Used at section boundaries instead of a plain <hr>.
export function CircuitDivider({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox="0 0 100 8"
        preserveAspectRatio="none"
        className="h-2 w-full overflow-visible"
      >
        <motion.line
          x1="0"
          y1="4"
          x2="100"
          y2="4"
          stroke="var(--line)"
          strokeWidth="0.5"
          vectorEffect="non-scaling-stroke"
        />
        <motion.line
          x1="0"
          y1="4"
          x2="100"
          y2="4"
          stroke="var(--gold)"
          strokeWidth="0.6"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
        <motion.circle
          cy="4"
          r="1.4"
          fill="var(--gold)"
          initial={{ cx: 0, opacity: 0 }}
          whileInView={{ cx: 100, opacity: [0, 1, 1, 0] }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}
