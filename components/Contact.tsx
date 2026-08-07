import { Mail, Phone, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <SectionHeading eyebrow="Continue?" title="Let's build something" />

        <Reveal>
          <p className="mx-auto max-w-xl text-muted leading-relaxed">
            Open to full stack roles where enterprise systems and thoughtful
            UI work meet. Insert coin, or just send an email — either works.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href={`mailto:${profile.email}`} icon={<Mail size={16} />}>
              Email me
            </Button>
            <Button href={`tel:${profile.phone.replace(/\s/g, "")}`} variant="ghost" icon={<Phone size={16} />}>
              {profile.phone}
            </Button>
          </div>

          <div className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
            <MapPin size={13} />
            {profile.location}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
