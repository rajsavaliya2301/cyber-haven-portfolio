export type Project = {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  repoUrl?: string;
  featured: boolean;
};

const gh = (repo: string) => `https://github.com/rajsavaliya2301/${repo}`;

export const projects: Project[] = [
  {
    title: "DarkTrace",
    subtitle: "Dark Web Threat Intelligence",
    description:
      "Dark web surveillance and threat intelligence tool, built for KANADSHIELD26 (Cyber Crime Branch, Ahmedabad City Police).",
    highlights: [
      "Dark web surveillance and monitoring",
      "Threat intelligence gathering",
      "Python and FastAPI backend with a React frontend",
      "Dockerized deployment",
    ],
    tags: ["Python", "FastAPI", "React", "Docker"],
    repoUrl: gh("DarkTrace"),
    featured: true,
  },
  {
    title: "SentinelHive",
    subtitle: "SOC-Ready Honeypot",
    description:
      "A honeypot that simulates SSH, HTTP, FTP and Telnet services, with a real-time SOC dashboard.",
    highlights: [
      "Simulates SSH, HTTP, FTP and Telnet services",
      "MITRE ATT&CK mapping of observed activity",
      "AI-based attack classification",
      "Real-time SOC dashboard",
    ],
    tags: ["Python", "Honeypot", "MITRE ATT&CK", "SOC"],
    repoUrl: gh("Honeypot"),
    featured: true,
  },
  {
    title: "Sentinel",
    subtitle: "Personal Firewall for Windows",
    description:
      "A personal firewall for Windows with real-time packet capture and YAML-defined rules.",
    highlights: [
      "Real-time packet capture",
      "Rules defined in YAML",
      "Both CLI and GUI interfaces",
      "69 passing tests",
    ],
    tags: ["Python", "Firewall", "Networking", "Windows"],
    repoUrl: gh("Sentinal---Personal-Firewall-for-Windows"),
    featured: true,
  },
  {
    title: "Security Vulnerability Management Portal",
    subtitle: "Vulnerability Tracking",
    description:
      "A portal for tracking security vulnerabilities, available through CLI and web interfaces.",
    highlights: [
      "Vulnerability tracking",
      "Audit logging",
      "Integrity checksums",
      "CLI and web interfaces",
    ],
    tags: ["Python", "Vulnerability Management", "Audit Logging"],
    repoUrl: gh("Security-Vulnerability-Management-Portal"),
    featured: true,
  },
  {
    title: "D-OSINT",
    subtitle: "Dark Web Threat Intelligence",
    description:
      "AI-powered dark web surveillance and threat intelligence platform built with Python and Streamlit.",
    highlights: ["Runs on Kali Linux with Tor", "Streamlit interface"],
    tags: ["Python", "Streamlit", "Tor", "Kali Linux"],
    repoUrl: gh("D-OSINT"),
    featured: false,
  },
  {
    title: "DARKTRACKER",
    subtitle: "Dark Web Tracking",
    description: "A Python tool for tracking dark web activity.",
    highlights: ["Python-based", "Dark web monitoring"],
    tags: ["Python", "Dark Web"],
    repoUrl: gh("DARKTRACKER"),
    featured: false,
  },
  {
    title: "NetWatch",
    subtitle: "Packet Tracking",
    description: "A packet tracking app for networking.",
    highlights: ["Python-based", "Network packet tracking"],
    tags: ["Python", "Networking"],
    repoUrl: gh("NetWatch"),
    featured: false,
  },
  {
    title: "PENTEST-Toolkit",
    subtitle: "Penetration Testing Modules",
    description:
      "A toolkit with multiple modules (e.g., port scanner, brute-forcer) for penetration testing.",
    highlights: ["Multiple modules", "Built during the CODTECH internship"],
    tags: ["Python", "Pentesting"],
    repoUrl: gh("PENTEST-Toolkit"),
    featured: false,
  },
  {
    title: "Common Vulnerability Scanner",
    subtitle: "Web Vulnerability Scanner",
    description:
      "A tool to identify common vulnerabilities (e.g., SQL injection, XSS) in web applications.",
    highlights: ["Targets web application flaws", "Built during the CODTECH internship"],
    tags: ["Python", "Web Security", "SQLi", "XSS"],
    repoUrl: gh("Common-Vulnerability-scanner"),
    featured: false,
  },
  {
    title: "Robust Encryption Application",
    subtitle: "File Encryption Tool",
    description:
      "A tool to encrypt and decrypt files using advanced algorithms like AES-256.",
    highlights: ["File encryption and decryption", "Built during the CODTECH internship"],
    tags: ["Python", "AES-256", "Cryptography"],
    repoUrl: gh("ROBUST-ENCRYPTION-APPLICATION"),
    featured: false,
  },
  {
    title: "File Integrity Checker",
    subtitle: "Hash-Based Change Detection",
    description: "Checks for file updates or changes in a folder via hash values.",
    highlights: ["Hash-based change detection", "Built during the CODTECH internship"],
    tags: ["Python", "Hashing", "Integrity"],
    repoUrl: gh("File_Intigrity_check"),
    featured: false,
  },
  {
    title: "HackSpeak",
    subtitle: "Cybersecurity Voice Assistant",
    description:
      "An AI-powered voice-based security assistant designed to streamline penetration testing workflows.",
    highlights: [
      "Voice-based phishing detection",
      "Automated Wi-Fi auditing",
      "Nmap scanning with voice commands",
      "Python-based recon automation",
    ],
    tags: ["Python", "Speech Recognition", "Nmap", "Security"],
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
