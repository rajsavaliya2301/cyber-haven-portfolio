import { Github, Linkedin, Mail, Shield, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2 group">
              <Shield className="w-5 h-5 text-primary group-hover:animate-pulse" />
              <span className="font-mono font-bold text-foreground">
                <span className="text-primary">&lt;</span>
                Raj Savaliya
                <span className="text-primary">/&gt;</span>
              </span>
            </a>

            {/* Social links */}
            <div className="flex items-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-border hover:border-primary hover:text-primary transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/raj-savaliya-a2468628b"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-border hover:border-primary hover:text-primary transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:raj23savaliya@gmail.com"
                className="p-2 rounded-lg border border-border hover:border-primary hover:text-primary transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-8 border-t border-border text-center">
            <p className="text-sm text-muted-foreground font-mono">
              © {currentYear} Raj Savaliya. Built with{" "}
              <Heart className="w-4 h-4 inline text-primary" /> and security in mind.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
