import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Changelog"
          title="Build log"
          description="Career, framed the way he'd frame a release: what shipped, in order."
        />

        <div className="relative">
          {/* Timeline spine */}
          <div
            aria-hidden="true"
            className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan/40 via-cyan/15 to-transparent"
          />

          <ul className="space-y-10">
            {experience.map((entry, i) => (
              <li key={entry.version} className="relative pl-16">
                <Reveal delay={i * 0.1}>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-xl border border-cyan/30 bg-panel font-mono text-xs font-medium text-cyan"
                  >
                    {entry.version}
                  </span>

                  <div className="panel-border rounded-2xl bg-panel p-6 sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {entry.title}
                      </h3>
                      <span className="font-mono text-xs text-muted">{entry.dates}</span>
                    </div>
                    <p className="mt-1 text-sm text-cyan">{entry.company}</p>

                    <ul className="mt-4 space-y-2">
                      {entry.changes.map((change) => (
                        <li key={change} className="flex gap-3 text-sm text-muted leading-relaxed">
                          <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-amber" />
                          <span>{change}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
