import { Github, Linkedin, Instagram, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: "https://github.com/avi-i05", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/in/avi-sharma-4189b1278", label: "LinkedIn" },
    { icon: Instagram, href: "https://instagram.com/__avisharma_18", label: "Instagram" },
  ];

  return (
    <footer className="bg-surface py-12 border-t border-border/50">
      <div className="container-wide mx-auto px-4">
        <div className="text-center space-y-6">
          {/* Logo and tagline */}
          <div>
            <h3 className="text-2xl font-jakarta font-semibold text-gradient-minimal mb-2">
              Avi Sharma
            </h3>
            <p className="text-text-secondary">
              Full Stack Developer crafting digital experiences
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-card rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover-scale-minimal"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="pt-6 border-t border-border/30">
            <p className="text-text-secondary text-sm flex items-center justify-center gap-2">
              © {currentYear} Avi Sharma. Made with 
              <Heart className="h-4 w-4 text-red-500 animate-pulse" />
              and lots of coffee.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
