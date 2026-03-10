import { MapPin, Ruler } from "lucide-react";

const projects = [
  {
    title: "Powerline Visual Clearance Analysis - TAQA",
    location: "Abu Dhabi, UAE",
    area: "400 km",
    description: "Powerline hazard analysis using DJI L2 LiDAR drone",
    category: "Utilities",
  },
  {
    title: "Forest Mapping Dashboard - DMT",
    location: "Abu Dhabi, UAE",
    area: "800 sq.km",
    description: "Dashboard creation using ArcGIS Online and PowerBI",
    category: "Environment",
  },
  {
    title: "Farm Audit & Multi-Spectral Mapping - ADAFSA",
    location: "Abu Dhabi, UAE",
    area: "1,200 sq.km",
    description: "Multi-Spectral drone mapping for Abu Dhabi Agriculture and Food Safety Authority",
    category: "Agriculture",
  },
  {
    title: "Flood Preparedness Mapping",
    location: "Tamil Nadu, India",
    area: "5,560 sq.km",
    description: "UAV-based mapping for TN Disaster Management Agency",
    category: "Disaster",
  },
  {
    title: "Smart City Mapping - Jaipur & Raipur",
    location: "India",
    area: "166 sq.km",
    description: "Comprehensive drone-based smart city mapping - Jaipur (110 sq.km) and Raipur (56 sq.km)",
    category: "Urban",
  },
  {
    title: "LiDAR Volume Calculation - Coal India Ltd",
    location: "Ranchi, India",
    area: "18 sq.km",
    description: "Drone LiDAR volume calculations for coal mine",
    category: "Mining",
  },
  {
    title: "Road Construction Design - Parsons",
    location: "Madina Zyed, Abu Dhabi",
    area: "55 sq.km",
    description: "Pre-construction mapping for Parsons Engineering",
    category: "Construction",
  },
  {
    title: "Oil & Gas Pipeline Inspection - KNPC",
    location: "Kuwait",
    area: "18 km",
    description: "Pipeline inspection for Kuwait National Petroleum Company",
    category: "Oil & Gas",
  },
  {
    title: "Powerline Inspection - 110 to 440KV",
    location: "Kuwait",
    area: "400 km",
    description: "Multi-voltage powerline inspection using Phase One and H20T cameras",
    category: "Utilities",
  },
  {
    title: "Solar Panel Thermal Inspection - Expo 2020",
    location: "Dubai, UAE",
    area: "-",
    description: "Rotative solar panel tree thermal inspection following IEC-62446-3 Standard",
    category: "Energy",
  },
  {
    title: "Road Condition Assessment - AI",
    location: "Kuwait",
    area: "1,200 km",
    description: "AI-based road defect detection using drone imagery",
    category: "Infrastructure",
  },
  {
    title: "Sand Quarry Volumetric Audit",
    location: "Tamil Nadu, India",
    area: "10 sq.km",
    description: "Award-winning project - Best Geospatial Policy Implementation 2019",
    category: "Mining",
  },
  {
    title: "Burj Park Topography - Dubai Watch Week",
    location: "Dubai, UAE",
    area: "0.5 sq.km",
    description: "Topography mapping using drone and DGPS for Dubai Watch Week Event",
    category: "Urban",
  },
  {
    title: "Road Survey for NESAC (ISRO)",
    location: "Manipur & Nagaland, India",
    area: "58 km",
    description: "Survey and mapping for proposed road construction using drone remote sensing",
    category: "Construction",
  },
  {
    title: "Building Facade Inspection",
    location: "Dubai, UAE",
    area: "-",
    description: "Phase One and H30T Thermal inspection of One Za'abeel Building",
    category: "Infrastructure",
  },
  {
    title: "Archaeological Mapping - Kodumanal",
    location: "Erode, Tamil Nadu",
    area: "2 sq.km",
    description: "Archaeological site mapping using drone technology",
    category: "Heritage",
  },
];

const categoryColors: Record<string, string> = {
  Utilities: "bg-blue-500/10 text-blue-400",
  Environment: "bg-green-500/10 text-green-400",
  Disaster: "bg-red-500/10 text-red-400",
  Urban: "bg-purple-500/10 text-purple-400",
  Construction: "bg-orange-500/10 text-orange-400",
  Mining: "bg-yellow-500/10 text-yellow-400",
  Agriculture: "bg-emerald-500/10 text-emerald-400",
  "Oil & Gas": "bg-amber-500/10 text-amber-400",
  Energy: "bg-cyan-500/10 text-cyan-400",
  Infrastructure: "bg-indigo-500/10 text-indigo-400",
  Heritage: "bg-rose-500/10 text-rose-400",
};

export const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Large-scale geospatial projects delivered across multiple industries and regions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-card-gradient border border-border rounded-xl p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 shadow-card"
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className={`px-3 py-1 text-xs rounded-full font-medium ${
                    categoryColors[project.category] || "bg-gray-500/10 text-gray-400"
                  }`}
                >
                  {project.category}
                </span>
                {project.area !== "-" && (
                  <div className="flex items-center gap-1 text-sm text-primary-foreground/70">
                    <Ruler size={14} />
                    {project.area}
                  </div>
                )}
              </div>

              <h3 className="font-heading font-semibold text-lg mb-2 text-primary-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              
              <p className="text-sm text-primary-foreground/80 mb-4">{project.description}</p>

              <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <MapPin size={14} className="text-primary" />
                {project.location}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
