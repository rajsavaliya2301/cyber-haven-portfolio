import { Github, Linkedin, Mail, Shield, Heart, ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

const socials = [
  { icon: Github, href: profile.github, label: "GitHub" },
  { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-background py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <a href="#home" className="scan-link flex items-center gap-2 focus-visible:outline-none">
              <Shield aria-hidden="true" className="h-5 w-5 text-primary" />
              <span className="font-mono font-bold text-foreground">
                <span className="text-primary">&lt;</span>
                {profile.name}
                <span className="text-primary">/&gt;</span>
              </span>
            </a>

            <div className="flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="hud-frame border border-border p-3 text-muted-foreground focus-visible:text-primary focus-visible:outline-none"
                  aria-label={social.label}
                >
                  <social.icon aria-hidden="true" className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
            <p className="text-center font-mono text-sm text-muted-foreground sm:text-left">
              © {currentYear} {profile.name}. Built with{" "}
              <Heart role="img" aria-label="love" className="inline h-4 w-4 text-warn" /> and security in mind.
            </p>

            <a
              href="#home"
              className="scan-link flex items-center gap-2 font-mono text-sm text-muted-foreground focus-visible:outline-none"
            >
              Back to top
              <ArrowUp aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
