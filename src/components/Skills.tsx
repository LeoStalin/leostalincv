const skillCategories = [
  {
    title: "Drone Platforms",
    skills: ["DJI Pilot", "senseFly (eMotion)", "Elios (Flyability)", "Phase One Camera Integration"],
  },
  {
    title: "Drone Image Processing",
    skills: ["Pix4D Mapper", "Pix4D Matic", "Pix4D Fields", "Agisoft Metashape", "Context Capture", "Photomesh", "WebODM", "SimActive Correlator 3D", "SURE", "Get3D Mapper", "DJI Terra"],
  },
  {
    title: "Cloud Processing",
    skills: ["Pix4D Cloud", "Metashape Cloud", "Propeller", "Drone Deploy", "Optelos", "Scopito", "Skyeer", "Skylark Drones Spectra", "Vimmanna", "SiteWorks", "OpenSpace"],
  },
  {
    title: "GIS Software",
    skills: ["ArcMap", "ArcGIS Pro", "ArcGIS Online", "ArcGIS Enterprise", "QGIS", "Global Mapper", "FME"],
  },
  {
    title: "Satellite & Image Processing",
    skills: ["ERDAS", "Google Earth Pro", "SAS Planet", "Trimble e-Cognition (AI/ML)", "Adobe Photoshop", "Capture One"],
  },
  {
    title: "LiDAR & CAD",
    skills: ["TerraSolid", "LiDAR360", "LASTools", "Quick Terrain Modeler", "MicroStation", "AutoCAD Map"],
  },
  {
    title: "Orthophoto Processing",
    skills: ["ImageStation OrthoPro", "ERDAS LPS"],
  },
  {
    title: "WebGIS & Servers",
    skills: ["OpenLayers", "Leaflet", "Cesium Globe", "ArcGIS Online", "PowerBI", "GeoServer", "MapTiler Server", "MapStore", "PostGIS"],
  },
  {
    title: "DGPS Equipment",
    skills: ["Trimble SP80", "Leica GS16", "Emlid RS3+"],
  },
  {
    title: "Programming & Automation",
    skills: ["Python (Agisoft API, Pandas, GIS Automation)", "ExifTool", "Potree", "Py3DTiles", "ArcGIS ModelBuilder"],
  },
  {
    title: "High-Performance Computing",
    skills: ["HPC Architecture", "Network Processing Config", "Metashape HPC", "DJI Terra HPC", "Context Capture HPC", "WebODM HPC"],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Technical <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive proficiency in cutting-edge geospatial technologies and tools.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-card-gradient border border-border rounded-xl p-6 hover:border-primary/30 transition-all duration-300 shadow-card"
            >
              <h3 className="font-heading font-semibold text-lg mb-4 text-gradient">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
