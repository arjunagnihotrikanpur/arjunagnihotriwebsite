"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

type StatCounterProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  tone?: "gold" | "blue" | "paper";
};

export function StatCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  label,
  tone = "blue",
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, value, decimals]);

  const toneClass =
    tone === "gold" ? "text-gold" : tone === "blue" ? "text-data-blue" : "text-paper";

  return (
    <motion.div ref={ref} className="flex flex-col">
      <span className={`font-display text-4xl sm:text-5xl font-bold ${toneClass}`}>
        {prefix}
        {display}
        {suffix}
      </span>
      <span className="mono-label mt-2 text-muted">{label}</span>
    </motion.div>
  );
}
