"use client";

import { motion } from "framer-motion";

type ProgressBarProps = {
  label: string;
  level: number; // 0-100
  delay?: number;
};

/** Ability-bar style skill indicator. Animates its fill once in view. */
export default function ProgressBar({ label, level, delay = 0 }: ProgressBarProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-1.5">
        <span className="text-sm text-ink/90">{label}</span>
        <span className="font-mono text-[11px] text-muted">{level}%</span>
      </div>
      <div
        className="h-2 w-full rounded-full bg-panel2 overflow-hidden"
        role="progressbar"
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-cyan-dim to-cyan shadow-glow"
        />
      </div>
    </div>
  );
}
