import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ProgressBar from "@/components/ui/ProgressBar";
import { skillTree } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Ability Tree"
          title="Skills"
          description="Self-rated, not padded — the numbers reflect a junior engineer's real proficiency, not a job-ad wishlist."
        />

        <div className="grid gap-6 sm:grid-cols-3">
          {skillTree.map((group, gi) => (
            <Reveal key={group.category} delay={gi * 0.12}>
              <div className="panel-border h-full rounded-2xl bg-panel p-6">
                <h3 className="font-mono text-xs uppercase tracking-wide text-amber mb-5">
                  {group.category}
                </h3>
                <div className="space-y-5">
                  {group.skills.map((skill, si) => (
                    <ProgressBar
                      key={skill.name}
                      label={skill.name}
                      level={skill.level}
                      delay={gi * 0.12 + si * 0.06}
                    />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
