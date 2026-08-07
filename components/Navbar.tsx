"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { profile } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Log" },
  { href: "#projects", label: "Builds" },
  { href: "#skills", label: "Abilities" },
  { href: "#contact", label: "Contact" },
];

/** Fixed nav whose bottom edge is a scroll-progress "XP bar" -- the signature motion element. */
export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const xpWidth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-cyan/10 bg-base/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display font-semibold text-ink tracking-tight">
          D<span className="text-cyan">.</span>Mrong
        </a>
        <ul className="hidden sm:flex items-center gap-7 font-mono text-xs tracking-wide text-muted">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-cyan transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`mailto:${profile.email}`}
          className="hidden sm:inline-block font-mono text-xs text-cyan border border-cyan/30 rounded-md px-3 py-1.5 hover:bg-cyan/10 transition-colors"
        >
          Say hi
        </a>
      </nav>
      {/* XP bar: fills as the visitor reads through the page */}
      <motion.div
        style={{ scaleX: xpWidth }}
        className="h-[2px] origin-left bg-gradient-to-r from-cyan via-cyan to-amber"
      />
    </header>
  );
}
