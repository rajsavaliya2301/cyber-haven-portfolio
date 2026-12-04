import { motion } from "framer-motion";
import { Mail, Linkedin, MapPin, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";
import { HudCard } from "@/components/HudCard";
import { Magnetic } from "@/components/motion/Magnetic";
import { reveal, revealItem } from "@/components/motion/reveal";

const contactItems = [
  { icon: Mail, title: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, title: "LinkedIn", value: "Connect with me", href: profile.linkedin },
  { icon: MapPin, title: "Location", value: profile.location, href: null },
];

const cell = "flex items-start gap-4 p-6";

const ContactSection = () => {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            index="06"
            label="Contact"
            title="Get In Touch"
            subtitle="Interested in collaborating on security projects or have an opportunity? Let's connect and discuss how we can work together."
          />

          <motion.div {...reveal()}>
            <HudCard className="grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {contactItems.map(({ icon: Icon, title, value, href }) => {
                const body = (
                  <>
                    <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="min-w-0">
                      <span className="block font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {title}
                      </span>
                      <span className="mt-1 block break-words text-foreground">{value}</span>
                    </span>
                  </>
                );
                const external = href?.startsWith("http");
                return href ? (
                  <a
                    key={title}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className={`${cell} scan-link focus-visible:outline-none`}
                  >
                    {body}
                  </a>
                ) : (
                  <div key={title} className={cell}>
                    {body}
                  </div>
                );
              })}
            </HudCard>

            <motion.div variants={revealItem} className="mt-10">
              <Magnetic>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 bg-primary px-8 py-4 font-mono text-sm font-semibold uppercase tracking-wider text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Send aria-hidden="true" className="h-4 w-4" />
                  Send Message
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
