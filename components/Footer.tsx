import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-cyan/10 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-mono text-[11px] text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js, Tailwind, Framer Motion.
        </p>
        <p className="font-mono text-[11px] text-muted">
          <span className="text-cyan">GAME</span> SAVED &middot; NO BUGS FOUND{" "}
          <span className="text-amber">(probably)</span>
        </p>
      </div>
    </footer>
  );
}
