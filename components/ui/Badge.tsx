type BadgeProps = {
  children: React.ReactNode;
  tone?: "cyan" | "amber";
};

export default function Badge({ children, tone = "cyan" }: BadgeProps) {
  const toneClasses =
    tone === "amber"
      ? "border-amber/30 text-amber bg-amber/10"
      : "border-cyan/30 text-cyan bg-cyan/10";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] tracking-wide ${toneClasses}`}
    >
      {children}
    </span>
  );
}
