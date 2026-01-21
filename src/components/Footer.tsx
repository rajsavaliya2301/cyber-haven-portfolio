import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Shield, Heart, ArrowUp } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-border/50 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <motion.a 
              href="#home" 
              className="flex items-center gap-2 group"
              whileHover={{ scale: 1.05 }}
            >
              <Shield className="w-5 h-5 text-primary group-hover:text-accent transition-colors" />
              <span className="font-mono font-bold text-foreground">
                <span className="text-primary">&lt;</span>
                Raj Savaliya
                <span className="text-primary">/&gt;</span>
              </span>
            </motion.a>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/raj-savaliya-a2468628b", label: "LinkedIn" },
                { icon: Mail, href: "mailto:raj23savaliya@gmail.com", label: "Email" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="p-3 rounded-xl border border-border/50 hover:border-primary hover:text-primary bg-secondary/30 transition-all"
                  aria-label={social.label}
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground font-mono">
              © {currentYear} Raj Savaliya. Built with{" "}
              <Heart className="w-4 h-4 inline text-accent" /> and security in mind.
            </p>
            
            {/* Back to top */}
            <motion.button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-mono"
              whileHover={{ y: -2 }}
            >
              Back to top
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
