import { Building2, Calendar } from "lucide-react";

const experiences = [
  {
    company: "FEDS (Falcon Eye Drones Solution)",
    location: "Dubai, UAE",
    role: "Head - GIS Operations",
    period: "March 2024 - Present",
    highlights: [
      "Lead GIS operations for complex drone mapping projects across UAE including powerline inspection (400 km), forest mapping (800 sq.km), farm mapping (1200 sq.km) and AEC initiatives by UAE's Vision 2031",
      "Developed Enterprise WebGIS solutions using ArcGIS Online, MapStore, GeoServer, and PowerBI dashboards",
      "Implement GeoAI for automatic spatial data detection in drone orthomosaics and automate geospatial workflows using Python",
      "Manage quality control for drone data products including orthophotos, DSM, DTM, and point cloud classification",
      "Conducted visual clearance analysis of powerline hazards using drone-based LiDAR point clouds",
      "Performed visual and thermal inspection for solar by following IEC-62446-3 standards",
      "Direct custom GIS tool development using AI video coding and python-based GIS automation",
      "500+ Hours of Drone Piloting Experience with 2000+ successful takeoff and landing",
    ],
  },
  {
    company: "ZainTech",
    location: "Kuwait & UAE",
    role: "Senior Drone Pilot",
    period: "March 2022 - May 2023",
    highlights: [
      "Oversaw end-to-end drone data acquisition, processing, and delivery for Oil & Gas, construction, and infrastructure projects",
      "Executed oil and gas pipeline inspection (18 km), construction progress monitoring, and volume calculations for quarries (2 sq.km)",
      "Performed specialized inspections using Elios 3 drone for indoor stockpiles and confined space assessments at EQUATE Petrochemicals",
      "Developed automated tree detection using Trimble e-Cognition AI for 42 sq.km environmental project (PAFF Project - KOC)",
      "Created Road Condition Assessment dashboards using ArcGIS Dashboard",
      "Conducted Telephone Tower Inspections with Trendspek online platform reporting",
      "Integrated BIM data with Propeller for preconstruction mapping and 3D mesh integration using Matterport outputs",
      "Drone data integration with Scopito, Propeller, Optelos, DroneDeploy, MapTiler Server",
    ],
  },
  {
    company: "CASR - Anna University",
    location: "Chennai, India",
    role: "Team Lead - GIS & Drone",
    period: "July 2017 - February 2022",
    highlights: [
      "Headed a team of 8 GIS professionals managing drone mapping projects totaling 2000+ sq.km across India",
      "Directed drone-based photogrammetric mapping for Tamil Nadu Flood Preparedness covering 5,560 sq.km",
      "Implemented HPC configuration and network processing for massive drone image processing operations",
      "Executed survey and mapping for proposed road construction using drone remote sensing for NESAC (ISRO centre) (58 km in Manipur & Nagaland)",
      "Delivered Smart City mapping project in Raipur (56 sq.km) and Jaipur (110 sq.km)",
      "Conducted LiDAR drone-based volume calculations for Coal India Ltd covering 18 sq.km",
      "Installed, hosted, and supervised WebODM for enterprise drone image processing",
      "Project recognized with Best Geospatial Policy Implementation Award 2019 by GeoSmart India",
    ],
  },
  {
    company: "GeoAdithya Technologies",
    location: "Chennai, India",
    role: "Technical Manager - R&D",
    period: "January 2016 - June 2017",
    highlights: [
      "Managed GIS team of 6 members responsible for drone/DGPS data acquisition, processing, and delivery",
      "Developed GIS workflow automation using Python scripting and ArcGIS Model Builder",
      "Led drone-based volume calculations for rough stone quarries",
      "Tax plan mapping for Electronic City Bangalore using drone (16 sq.km)",
      "Executed 3D city modeling projects (LOD1, LOD2, LOD3) from WorldView stereo satellite imagery covering 3,000 sq.km",
      "Established workflow for drone-based stereo photogrammetric mapping",
    ],
  },
  {
    company: "Lotus Geosolution",
    location: "Bangalore, India",
    role: "Senior Orthophoto Executive",
    period: "January 2015 - December 2015",
    highlights: [
      "Created project setups for aerial, satellite, and drone imagery processing",
      "Performed aerial triangulation, block adjustment, and generated Automatic Terrain Extraction and DTM",
      "Conducted orthophoto generation, seamline editing, color balancing, and edge matching",
      "Executed LiDAR classification, 3D mapping, and mobile mapping projects",
      "Performed accuracy assessments per ASPRS Standard 2014 and ISO 19157:2013",
    ],
  },
  {
    company: "GeoAdithya Technologies",
    location: "Chennai, India",
    role: "Orthophoto Technician",
    period: "July 2013 - December 2014",
    highlights: [
      "Generated orthophotos for entire Ireland at 1:1000 scale and conducted planimetric mapping for Ghana",
      "Performed 3D city modeling (LOD1) at 1:5000 scale for various UK cities",
      "Generated DEM from CartoSAT stereo satellite images using ERDAS LPS (30 sq.km)",
      "Integration of DJI Phantom 4 drone with traditional Photogrammetry workflow",
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A journey through leading geospatial organizations across India, UAE, and Kuwait.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 z-10" />

                {/* Content */}
                <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="bg-card-gradient border border-border rounded-xl p-6 hover:border-primary/30 transition-all duration-300 shadow-card">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-heading font-semibold text-lg text-primary-foreground">{exp.role}</h3>
                        <div className="flex items-center gap-2 text-primary mt-1">
                          <Building2 size={14} />
                          <span className="text-sm font-medium">{exp.company}</span>
                        </div>
                        <p className="text-sm text-primary-foreground/70">{exp.location}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-primary-foreground/70 mb-4">
                      <Calendar size={14} />
                      {exp.period}
                    </div>

                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="text-sm text-primary-foreground/80 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
