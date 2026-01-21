import { Terminal, Shield, Download, Mail } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center cyber-grid overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      {/* Scanline overlay */}
      <div className="absolute inset-0 scanlines pointer-events-none" />

      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center stagger-children">
          {/* Terminal-style intro */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-border bg-secondary/50 backdrop-blur-sm">
            <Terminal className="w-4 h-4 text-primary pulse-glow" />
            <span className="font-mono text-sm text-muted-foreground">
              <span className="text-primary">root@security</span>:~$ whoami
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            <span className="text-foreground">Hi, I'm </span>
            <span className="gradient-text text-glow-intense">Raj Savaliya</span>
          </h1>

          {/* Role */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <Shield className="w-6 h-6 text-primary pulse-glow" />
            <h2 className="font-mono text-xl md:text-2xl text-muted-foreground">
              Aspiring <span className="text-primary">Penetration Tester</span> | Cybersecurity Enthusiast
            </h2>
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Breaking systems to make them stronger. Passionate about ethical hacking, 
            application security, and protecting digital assets.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="btn-cyber-primary px-8 py-4 rounded-lg flex items-center gap-2 text-sm"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cyber-outline px-8 py-4 rounded-lg flex items-center gap-2 text-sm"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </div>

          {/* Location badge */}
          <div className="mt-12 font-mono text-sm text-muted-foreground">
            <span className="text-primary">📍</span> Jamnagar, Gujarat, India
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-fade-in" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
