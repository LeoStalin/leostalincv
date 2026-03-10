import { BookOpen, ExternalLink, Award, Wrench, ShieldCheck, Users } from "lucide-react";

const publications = [
  {
    title: "Application of UAV Remote Sensing Technology for Sand Quarry Volumetric Audit and Environmental Impact Assessment",
    journal: "Journal of Indian Society of Remote Sensing",
    year: "2020",
    url: "https://link.springer.com/article/10.1007/s12524-020-01160-1",
  },
  {
    title: "Application of Unmanned Aerial Vehicle for Mapping and Modelling of Indian Mines",
    journal: "Journal of Indian Society of Remote Sensing",
    year: "2020",
    url: "https://link.springer.com/article/10.1007/s12524-020-01118-3",
  },
  {
    title: "Mapping and Electronic Publishing of Shoreline Changes using UAV Remote Sensing and GIS",
    journal: "Journal of Indian Society of Remote Sensing",
    year: "2021",
    url: "https://link.springer.com/article/10.1007/s12524-020-01287-1",
  },
  {
    title: "Comparison and Validation of DEMs through Topographic Parameters: A Case Study for Micro Watershed of Cauvery River Basin",
    journal: "Journal of Geomatics",
    year: "2021",
    url: "https://www.researchgate.net/publication/352730642_Comparison_and_Validation_of_DEMs_through_Topographic_Parameters_A_Case_Study_for_Micro_Watershed_of_Cauvery_River_Basinv",
  },
  {
    title: "Assessment of Urban Growth using Shannon's Entropy Index: A Case Study of Chennai, Detroit of India",
    journal: "Journal of Applied and Natural Science",
    year: "2019",
    url: "https://journals.ansfoundation.org/index.php/jans/article/view/2037",
  },
  {
    title: "Evaluation and Implementation of Precision Agriculture using Unmanned Aerial System",
    journal: "International Journal of Agricultural Science",
    year: "2020",
    url: "https://www.iaras.org/iaras/filedownloads/ijas/2020/014-0013(2020).pdf",
  },
  {
    title: "A Study on Combating COVID-19 Aerosol Transmission by way of Spraying Organic Solution using Hybrid Approach of Drones and Mist Blower",
    journal: "The American Journal of Humanities and Social Sciences Research",
    year: "2020",
    url: "https://www.researchgate.net/publication/365374273_A_Study_on_Combating_COVID-19_Aerosol_Transmission_by_way_of_Spraying_Organic_Solution_using_hybrid_Approach_of_Drones_and_Mist_Blower",
  },
  {
    title: "Evaluation and Implementation of High Performance Computing for Massive Image Processing - A Performance Review",
    journal: "Research Report",
    year: "2020",
    url: "https://www.researchgate.net/publication/382452914_Implementation_and_Evaluation_of_High_Performance_Computing_HPC_for_Massive_UAV_Aerial_Data_Processing_A_Performance_Review",
  },
  {
    title: "Combined Geospatial Approach to Extract Spatial Data from UAV Imageries",
    journal: "IJERT",
    year: "2017",
    url: "https://www.ijert.org/research/combined-geospatial-approch-to-extract-spatial-data-from-uav-imageries-IJERTV6IS030433.pdf",
  },
  {
    title: "Volume Calculation from UAV based DEM",
    journal: "IJERT",
    year: "2017",
    url: "https://www.researchgate.net/publication/317367447_Volume_Calculation_form_UAV_based_DEM",
  },
];

const certifications = [
  { title: "Certified Project Management Professional (PMP®) - PMI", url: "https://www.pmi.org/certifications/certification-resources/registry" },
  { title: "Commercial Drone Pilot - Dubai Civil Aviation Authority", url: "https://drive.google.com/file/d/1K0S2A3hS8uc4u50PCp9u59__IuBuXcbJ/view" },
  { title: "Certified Geospatial Solution Engineer - DJI", url: "https://www.linkedin.com/posts/leo-stalin_dji-djienterprise-geospatialsolutions-activity-7406594724318539778-gK1O/" },
  { title: "Agisoft Metashape Instructor - Udemy", url: "https://www.udemy.com/course/drone-photogrammetric-image-processing-beginner-to-expert/" },
  { title: "Pix4D Matic Certified Instructor - Pix4D", url: "https://training.pix4d.com/certificates/sjtbyoletr" },
  { title: "Pix4D Mapper Essential Certified - Pix4D", url: "https://training.pix4d.com/certificates/pvjubqmqln" },
  { title: "Reality Modeling Workflow - Bentley Systems", url: "https://drive.google.com/file/d/1tQKWI8tBgQN7QNS-sIHRuDk2E96k1Buk/view" },
  { title: "Global Mapper Certified - Blue Marble Geographics", url: "https://drive.google.com/file/d/1-oufqiGB9mccvSorP3otxsi6lvjDQeQm/view" },
  { title: "Drone Deploy Zero to Hero Certified - DroneDeploy", url: "https://verify.skilljar.com/c/rbt269qgxaws" },
  { title: "Certified Agriculture Analyst - DroneDeploy", url: "https://verify.skilljar.com/c/gddch6zqnqdw" },
  { title: "Certified Construction Analyst - DroneDeploy", url: "https://verify.skilljar.com/c/nsf3jc8zut3j" },
  { title: "Certified Oil and Gas Analyst - DroneDeploy", url: "https://verify.skilljar.com/c/ggdvy6kbaa4a" },
  { title: "Certified Solar Analyst - DroneDeploy", url: "https://verify.skilljar.com/c/ywk6iri8j4rt" },
  { title: "Certified Drone Pilot - DroneDeploy", url: "https://verify.skilljar.com/c/39rfj9p292mg" },
  { title: "Pix4D Mapper Certified Instructor - Pix4D", url: "https://training.pix4d.com/certificates/zlmrj0waph" },
  { title: "Pix4D Fields Certified Instructor - Pix4D", url: "https://training.pix4d.com/certificates/hfkajfexwo" },
];

const awards = [
  {
    title: "University Gold Medal",
    description: "First Rank in M.Sc Geoinformatics, Gandhigram Rural Institute (2013)",
    url: "https://photos.app.goo.gl/6xv6F8H8NMtbWfnX6",
  },
  {
    title: "Best Geospatial Policy Implementation Award 2019",
    description: "GeoSmart India - for TNAGA Sand Quarry Volume Calculation Project",
    url: "https://www.flickr.com/photos/geospatialworld/49226064153/",
  },
  {
    title: "Udemy Instructor",
    description: "Rating: 4/5 - Trained 850+ Students across 95+ countries on Drone Photogrammetric Image Processing",
    url: "https://www.udemy.com/course/drone-photogrammetric-image-processing-beginner-to-expert/?couponCode=36F01739866BE86099EE",
  },
];

export const Publications = () => {
  return (
    <section id="publications" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Publications */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold">
                Research <span className="text-gradient">Publications</span>
              </h2>
            </div>

            <div className="space-y-4">
              {publications.map((pub, index) => (
                <div
                  key={index}
                  className="bg-card-gradient border border-border rounded-lg p-4 hover:border-primary/30 transition-all duration-300"
                >
                  <h3 className="font-medium text-sm mb-2 leading-relaxed text-primary-foreground">{pub.title}</h3>
                  <div className="flex items-center justify-between text-xs text-primary-foreground/70">
                    <span>{pub.journal}</span>
                    <div className="flex items-center gap-3">
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary font-medium hover:underline flex items-center gap-1"
                      >
                        View Article <ExternalLink className="w-3 h-3" />
                      </a>
                      <span className="text-primary font-medium">{pub.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            {/* Certifications */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold">
                Professional <span className="text-gradient-gold">Certifications</span>
              </h2>
            </div>

            <div className="space-y-3">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-3 p-4 bg-card-gradient border border-border rounded-lg hover:border-accent/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                    <span className="text-sm text-primary-foreground">{cert.title}</span>
                  </div>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary font-medium hover:underline shrink-0 flex items-center gap-1"
                  >
                    View <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>

            {/* Proprietary Tools Developed */}
            <div className="mt-10" id="tools">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Wrench className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl">
                  Proprietary <span className="text-gradient">Tools Developed</span>
                </h3>
              </div>
              <div className="space-y-3">
                {[
                  { title: "List Generator and Missing File Finder for Project Management", url: "https://youtu.be/tO04buuGCRg?si=_IjB5qpJ0dJGaZAy" },
                  { title: "DMS to Decimal Converter and UTM Zone Finder for Coordinate Processing", url: "https://youtu.be/Ic5KAFuY71w?si=PKMhuul11tsP_fYU" },
                  { title: "Exif Tool Extractor for Image Coordinate Extractor", url: "https://youtu.be/bijCDsdyTdc?si=UQMUaSSEDD-TYHoF" },
                  { title: "Single Image Geo-tagger for Panorama/Image Exif Header Edit", url: "https://youtu.be/8Gnb6fOeyXg?si=n2cSygDyZcfpllv4" },
                  { title: "GCP Planner for Ground Control Point Planning", url: "https://youtu.be/8Gnb6fOeyXg?si=n2cSygDyZcfpllv4" },
                  { title: "DJI RC KML Splitter for Flight Planning", url: "https://youtu.be/1pUkNCCz1fY?si=IUVBh4lgvLI6KBx6" },
                  { title: "Bulk Image Enable/Disable Tools for Agisoft Metashape", url: "https://youtu.be/fTAAEiDxUlM?si=3vC2pe7f_WVekKiA" },
                ].map((tool, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-3 p-4 bg-card-gradient border border-border rounded-lg hover:border-primary/30 transition-all duration-300"
                  >
                    <span className="text-sm text-primary-foreground">{tool.title}</span>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary font-medium hover:underline shrink-0 flex items-center gap-1"
                    >
                      View tool <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Awards */}
            <div className="mt-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl">
                  Awards & <span className="text-gradient">Recognition</span>
                </h3>
              </div>
              <div className="space-y-3">
                {awards.map((award, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-3 p-4 bg-card-gradient border border-border rounded-lg hover:border-primary/30 transition-all duration-300"
                  >
                    <div>
                      <h4 className="font-medium text-sm text-primary mb-1">{award.title}</h4>
                      <p className="text-xs text-primary-foreground/70">{award.description}</p>
                    </div>
                    <a
                      href={award.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary font-medium hover:underline shrink-0 flex items-center gap-1"
                    >
                      View <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Memberships */}
            <div className="mt-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl">
                  Professional <span className="text-gradient">Memberships</span>
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "American Society for Photogrammetry and Remote Sensing (ASPRS) - ID: 73535",
                  "The Emirati Society of GIS and Remote Sensing (ESGRS) - ID: 25535779",
                  "Indian Society of Remote Sensing (ISRS) - ID: L-5061",
                  "Indian Society of Geomatics (ISG) - ID: L-2188",
                  "International Society of Photogrammetry and Remote Sensing (ISPRS) - ID: 60583",
                ].map((org) => (
                  <span
                    key={org}
                    className="px-4 py-2 bg-secondary text-secondary-foreground text-sm rounded-full font-medium"
                  >
                    {org}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
