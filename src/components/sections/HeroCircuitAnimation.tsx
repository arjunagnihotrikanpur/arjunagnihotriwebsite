"use client";

import { motion, useReducedMotion } from "framer-motion";

// Three right-angled trace paths (waypoint arrays), each with a small dot
// traveling along it on a loop — like current finding its way through a
// circuit board. Purely decorative, sits behind the hero text content.
const traces = [
  {
    id: "trace-a",
    path: "M -40 90 H 220 V 40 H 480",
    dot: { cx: [-40, 220, 220, 480], cy: [90, 90, 40, 40] },
    duration: 9,
    delay: 0,
  },
  {
    id: "trace-b",
    path: "M 860 360 H 600 V 260 H 320",
    dot: { cx: [860, 600, 600, 320], cy: [360, 360, 260, 260] },
    duration: 11,
    delay: 1.5,
  },
  {
    id: "trace-c",
    path: "M -40 300 H 160 V 420 H 520",
    dot: { cx: [-40, 160, 160, 520], cy: [300, 300, 420, 420] },
    duration: 13,
    delay: 3,
  },
];

export function HeroCircuitAnimation() {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 820 460"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35]"
      aria-hidden="true"
    >
      {traces.map((trace) => (
        <path
          key={trace.id}
          d={trace.path}
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1"
          opacity="0.4"
        />
      ))}
      {!reduceMotion &&
        traces.map((trace) => (
          <motion.circle
            key={`${trace.id}-dot`}
            r="3.5"
            fill="var(--gold)"
            initial={{ cx: trace.dot.cx[0], cy: trace.dot.cy[0], opacity: 0 }}
            animate={{
              cx: trace.dot.cx,
              cy: trace.dot.cy,
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: trace.duration,
              delay: trace.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
    </svg>
  );
}
