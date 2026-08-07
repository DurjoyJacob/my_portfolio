"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "ghost";
  icon?: ReactNode;
};

/** Anchor-styled as a button. Presses down like a game button on click. */
export default function Button({ children, href, variant = "primary", icon }: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 rounded-lg px-5 py-3 font-medium text-sm transition-colors";
  const styles =
    variant === "primary"
      ? "bg-cyan text-base hover:bg-cyan-dim shadow-glow"
      : "border border-cyan/30 text-ink hover:border-cyan/60 hover:bg-cyan/5";

  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ y: 1, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`${base} ${styles}`}
    >
      {children}
      {icon}
    </motion.a>
  );
}
