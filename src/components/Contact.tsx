import { Button } from "./ui/button";
import { Mail, Phone, MapPin, Linkedin, Send } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Open to discussing new projects, consulting opportunities, or partnerships 
            in geospatial technology and UAV mapping.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-card-gradient border border-border rounded-xl p-6 shadow-card">
                <h3 className="font-heading font-semibold text-xl mb-6 text-primary-foreground">Get in Touch</h3>
                
                <div className="space-y-5">
                  <a
                    href="mailto:leostalin91@gmail.com"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-primary-foreground/70">Email</p>
                      <p className="font-medium text-primary-foreground group-hover:text-primary transition-colors">
                        leostalin91@gmail.com
                      </p>
                    </div>
                  </a>

                  <a href="tel:+971529911052" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-primary-foreground/70">Phone (UAE)</p>
                      <p className="font-medium text-primary-foreground group-hover:text-primary transition-colors">
                        +971-529911052
                      </p>
                    </div>
                  </a>

                  <a href="tel:+918344791714" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-primary-foreground/70">Phone (India)</p>
                      <p className="font-medium text-primary-foreground group-hover:text-primary transition-colors">
                        +91-8344791714
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-primary-foreground/70">Location</p>
                      <p className="font-medium text-primary-foreground">Building 55, Ewans, DIP-1, Dubai, UAE</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-card-gradient border border-border rounded-xl p-6 shadow-card flex flex-col justify-between">
              <div>
                <h3 className="font-heading font-semibold text-xl mb-4 text-primary-foreground">
                  Ready to Start a Project?
                </h3>
                <p className="text-primary-foreground/80 mb-6">
                  Whether you need UAV mapping services, GIS consulting, or geospatial 
                  automation solutions, I'm here to help bring your vision to life.
                </p>
                
                <div className="space-y-4">
                  <Button variant="hero" size="lg" className="w-full" asChild>
                    <a href="mailto:leostalin91@gmail.com">
                      <Send size={18} />
                      Send Email
                    </a>
                  </Button>
                  
                  <Button variant="hero" size="lg" className="w-full" asChild>
                    <a
                      href="https://www.linkedin.com/in/leo-stalin/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin size={18} />
                      Connect on LinkedIn
                    </a>
                  </Button>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-primary-foreground/70 text-center">
                  Available for full-time positions, consulting, and project-based work
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
