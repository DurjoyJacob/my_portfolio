import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { education } from "@/lib/data";
import { GraduationCap } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Character Bio" title="About" />

        <Reveal>
          <div className="panel-border rounded-2xl bg-panel p-8 sm:p-10">
            <p className="text-ink/90 leading-relaxed text-lg">
              Durjoy builds software on two very different maps: enterprise
              systems where correctness and architecture matter, and 2D game
              worlds where feel and timing matter. That split shows up as an
              engineer who cares about how a n-tier backend is structured{" "}
              <span className="text-cyan">and</span> how a jump feels one
              frame off. He's currently deep in the business logic layer of a
              microfinance platform, shipping React/TypeScript interfaces on
              top of a C#/.NET backend.
            </p>

            <div className="mt-8 flex items-start gap-4 border-t border-cyan/10 pt-6">
              <div className="rounded-lg bg-amber/10 p-2.5 text-amber">
                <GraduationCap size={20} />
              </div>
              <div>
                <p className="font-medium text-ink">{education.degree}</p>
                <p className="text-sm text-muted">
                  {education.school} &middot; {education.dates}
                </p>
                <p className="mt-1 text-sm text-muted">{education.note}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
