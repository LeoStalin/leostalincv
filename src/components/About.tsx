import { Award, GraduationCap, Plane, Users } from "lucide-react";
const highlights = [{
  icon: Award,
  title: "PMP® Certified",
  description: "Project Management Professional"
}, {
  icon: GraduationCap,
  title: "Gold Medalist",
  description: "M.Sc Geo-Informatics"
}, {
  icon: Plane,
  title: "Licensed Drone Pilot",
  description: "Commercial UAV License - UAE & India"
}, {
  icon: Users,
  title: "Agisoft Metashape Instructor at Udemy",
  description: "4.3/5 Rating - Photogrammetry Course"
}];
export const About = () => {
  return <section id="about" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">A Geospatial Engineer, Drone Pilot, Instructor, and PMI Certified Project Manager with 13+ years of experience in building end-to-end Drone and GIS Solutions. Expert in Drone as a Service Project Management, Process Optimization, QC/QA governance, Team Management, and Training. Successfully managed cross-functional teams delivering Scalable Geospatial Solutions across diverse industries.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => <div key={item.title} className="bg-card-gradient border border-border rounded-xl p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 shadow-card" style={{
          animationDelay: `${index * 100}ms`
        }}>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2 text-primary-foreground">{item.title}</h3>
              <p className="text-sm text-primary-foreground/80">{item.description}</p>
            </div>)}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          <div>
            <p className="font-heading text-4xl md:text-5xl font-bold text-gradient mb-2">13+</p>
            <p className="text-muted-foreground">Years Experience</p>
          </div>
          <div>
            <p className="font-heading text-4xl md:text-5xl font-bold text-gradient mb-2">150+</p>
            <p className="text-muted-foreground">Projects Delivered</p>
          </div>
          <div>
            <p className="font-heading text-4xl md:text-5xl font-bold text-gradient mb-2">10+</p>
            <p className="text-muted-foreground">Research Publications</p>
          </div>
        </div>
      </div>
    </section>;
};