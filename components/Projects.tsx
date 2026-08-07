"use client";

import { motion } from "framer-motion";
import { Gamepad2, Globe } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Badge from "@/components/ui/Badge";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Level Select"
          title="Builds"
          description="Pick a build to inspect. Each one taught him something the next one used."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                style={{ transformPerspective: 800 }}
                className="group relative h-full rounded-2xl border border-cyan/15 bg-panel p-7 transition-shadow hover:shadow-glow"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      project.kind === "game"
                        ? "bg-amber/10 text-amber"
                        : "bg-cyan/10 text-cyan"
                    }`}
                    aria-hidden="true"
                  >
                    {project.kind === "game" ? <Gamepad2 size={18} /> : <Globe size={18} />}
                  </span>
                  <span className="font-mono text-[11px] text-muted">{project.period}</span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.summary}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech} tone={project.kind === "game" ? "amber" : "cyan"}>
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Corner accent that brightens on hover -- the "controller press" cue */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-5 h-2 w-2 rounded-full bg-cyan/30 transition-all group-hover:bg-cyan group-hover:shadow-glow"
                />
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
