import { Mail, Linkedin, MapPin, Send } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 md:py-32 relative bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-heading text-foreground mb-4 fade-in-up inline-block">
            Get In Touch
          </h2>
          <p className="text-muted-foreground mb-12 max-w-xl mx-auto fade-in-up" style={{ animationDelay: '0.1s' }}>
            Interested in collaborating on security projects or have an opportunity? 
            Let's connect and discuss how we can work together.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Email */}
            <a
              href="mailto:raj23savaliya@gmail.com"
              className="cyber-card p-6 rounded-xl border border-border flex flex-col items-center gap-4 group fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              <div className="p-4 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-mono font-bold text-foreground mb-1">Email</h3>
                <p className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                  raj23savaliya@gmail.com
                </p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/raj-savaliya-a2468628b"
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-card p-6 rounded-xl border border-border flex flex-col items-center gap-4 group fade-in-up"
              style={{ animationDelay: '0.3s' }}
            >
              <div className="p-4 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Linkedin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-mono font-bold text-foreground mb-1">LinkedIn</h3>
                <p className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                  Connect with me
                </p>
              </div>
            </a>

            {/* Location */}
            <div
              className="cyber-card p-6 rounded-xl border border-border flex flex-col items-center gap-4 sm:col-span-2 lg:col-span-1 fade-in-up"
              style={{ animationDelay: '0.4s' }}
            >
              <div className="p-4 rounded-xl bg-primary/10">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-mono font-bold text-foreground mb-1">Location</h3>
                <p className="text-sm text-muted-foreground">
                  Jamnagar, Gujarat, India
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="fade-in-up" style={{ animationDelay: '0.5s' }}>
            <a
              href="mailto:raj23savaliya@gmail.com"
              className="btn-cyber-primary inline-flex items-center gap-2 px-8 py-4 rounded-lg text-sm"
            >
              <Send className="w-4 h-4" />
              Send Message
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
