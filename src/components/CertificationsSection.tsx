import { motion } from "framer-motion";
import { BadgeCheck, CheckCircle, Cloud, Crosshair, Lock } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { HudCard } from "@/components/HudCard";
import { reveal } from "@/components/motion/reveal";

const certifications = [
  {
    title: "EC-Council Certified Ethical Hacker (CEH) Training",
    issuer: "EC-Council",
    verifyUrl: "https://aspen.eccouncil.org/VerifyBadge?type=training&a=WsyA6Ocx7jiJetkk42d+3g==",
    icon: Crosshair,
  },
  {
    title: "Google Cloud Cybersecurity Career Launchpad",
    issuer: "Google Cloud",
    icon: Cloud,
  },
  {
    title: "Cisco Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    icon: Lock,
  },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            index="05"
            label="Certifications"
            title="Certifications"
            subtitle="Professional certifications and training programs completed."
          />

          <motion.div {...reveal()} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <HudCard key={cert.title} className="flex flex-col p-6">
                <cert.icon aria-hidden="true" className="mb-5 h-6 w-6 text-primary" />

                <h3 className="mb-2 font-mono text-sm font-bold leading-tight text-foreground">{cert.title}</h3>

                <p className="mb-5 text-sm text-muted-foreground">
                  Issued by <span className="text-primary">{cert.issuer}</span>
                </p>

                <div className="mt-auto flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary">
                  <CheckCircle aria-hidden="true" className="h-4 w-4" />
                  <span>Completed</span>
                </div>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="scan-link mt-5 inline-flex items-center gap-2 self-start font-mono text-xs uppercase tracking-wider text-foreground focus-visible:outline-none"
                  >
                    <BadgeCheck aria-hidden="true" className="h-4 w-4" />
                    Verify Badge
                  </a>
                )}
              </HudCard>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
