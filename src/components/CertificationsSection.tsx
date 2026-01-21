import { Award, ExternalLink, CheckCircle } from "lucide-react";

const certifications = [
  {
    title: "EC-Council Certified Ethical Hacker (CEH) Training",
    issuer: "EC-Council",
    badge: true,
    verifyUrl: "https://aspen.eccouncil.org/VerifyBadge?type=training&a=WsyA6Ocx7jiJetkk42d+3g==",
    icon: "🎯",
  },
  {
    title: "Google Cloud Cybersecurity Career Launchpad",
    issuer: "Google Cloud",
    badge: false,
    icon: "☁️",
  },
  {
    title: "Cisco Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    badge: false,
    icon: "🔒",
  },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-heading text-foreground mb-4 fade-in-up">
            Certifications
          </h2>
          <p className="text-muted-foreground mb-12 max-w-2xl fade-in-up" style={{ animationDelay: '0.1s' }}>
            Professional certifications and training programs completed.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={cert.title}
                className="cyber-card rounded-xl border border-border p-6 fade-in-up group"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">{cert.icon}</div>
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                </div>

                <h3 className="font-mono font-bold text-foreground mb-2 leading-tight">
                  {cert.title}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-4">
                  Issued by <span className="text-primary">{cert.issuer}</span>
                </p>

                <div className="flex items-center gap-2 text-sm text-primary">
                  <CheckCircle className="w-4 h-4" />
                  <span>Completed</span>
                </div>

                {cert.badge && cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 btn-cyber-outline px-4 py-2 rounded-lg text-xs"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Verify Badge
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
