import { Button } from "./ui/button";
import { MapPin, Mail, Phone, Linkedin, Download } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

export const Hero = () => {
  return <section className="min-h-screen bg-hero grid-pattern relative overflow-hidden flex items-center">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-primary font-medium mb-4 animate-fade-up text-xl">Geo-Spatial Solution Engineer</p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-up delay-100">
              Leo Stalin{" "}
              <span className="text-gradient">M.Sc</span>
            </h1>
            <p className="text-muted-foreground mb-4 animate-fade-up delay-200 text-lg">Project Manager PMP® | GIS Engineer | Automation Expert | Drone Pilot | Pix4D, DJI, Drone Deploy, FME & Bentley Certified Professional | GIS Tool Developer | Thermal Inspection Engineer | Metashape Instructor at Udemy | GeoAI Practitioner</p>
            <p className="text-muted-foreground mb-8 max-w-lg leading-relaxed animate-fade-up delay-300 text-sm">13+ years of experience in building end-to-end Drone and GIS Solutions. Expert in Drone as a Service Project Management, Process Optimization, QC/QA governance, Team Management, and Training across AEC, Inspection, Oil & Gas, Mining, Agriculture, Disaster Management, Renewable Energy, Utilities and Construction Management.</p>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4 mb-8 animate-fade-up delay-400">
              <a href="mailto:leostalin91@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail size={16} />
                leostalin91@gmail.com
              </a>
              <a href="tel:+971529911052" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone size={16} />
                +971-529911052
              </a>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={16} />
                Dubai, UAE
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 animate-fade-up delay-500">
              <Button variant="hero" size="lg" asChild>
                <a href="#contact">
                  Get In Touch
                </a>
              </Button>
              <Button variant="hero" size="lg" asChild>
                <a href="https://www.linkedin.com/in/leo-stalin/" target="_blank" rel="noopener noreferrer">
                  <Linkedin size={18} />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center animate-fade-in delay-300">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/20 shadow-glow animate-float">
                <img src={profilePhoto} alt="Leo Stalin" className="w-full h-full object-cover" />
              </div>
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-full border border-primary/10" />
              <div className="absolute -inset-8 rounded-full border border-primary/5" />
            </div>
          </div>
        </div>
      </div>
    </section>;
};