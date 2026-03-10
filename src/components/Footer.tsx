import { Linkedin, Mail, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-8 border-t border-border bg-card">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-heading font-bold text-xl text-gradient">LS</span>
            <span className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Leo Stalin. All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="mailto:leostalin91@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/leo-stalin/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin size={14} />
              Dubai, UAE
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
