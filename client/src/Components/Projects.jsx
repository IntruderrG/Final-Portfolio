import { FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

// Note: Import your actual images at the top here, e.g.:
// import hackathonImg from "/hackathon-banner.jpg";

const projects = [
  {
    id: 1,
    title: "E A S Y",
    tagline: "Champion Award Winner",
    summary: "An innovative health and safety platform dedicated to elderly care, featuring real-time AI-driven Fall Detection and automated emergency notification tools.",
    link: "/project/hackathon",
    image: "/project-1.jpg", // <--- Replace with your actual image path/import
    pattern: "M0 0h20v20H0V0zm10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm0-2a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"
  },
  {
    id: 3,
    title: "CYBERWARDEN",
    tagline: "Cloud-Native Crowd Analysis",
    summary: "Monitors density, predicts bottlenecks, and ensures safety protocols are maintained in high-traffic environments utilizing advanced AWS cloud processing.",
    link: "/project/cyberwarden",
    image: "/cyberwardenimg.png", // <--- Replace with your actual image path/import
    pattern: "M10 20L0 10 10 0l10 10-10 10zm0-3.5L16.5 10 10 3.5 3.5 10 10 16.5zm0-3L13.5 10 10 6.5 6.5 10 10 13.5z"
  },
  {
    id: 4,
    title: "H A P P Y",
    tagline: "WebRTC Video Conferencing",
    summary: "A streamlined, low-latency one-to-one video tool built to provide reliable and secure direct communication with optimized data transfer.",
    link: "/project/happy",
    image: "/happyimg.png", // <--- Replace with your actual image path/import
    pattern: "M0 0h40v40H0V0zm20 35a15 15 0 1 0 0-30 15 15 0 0 0 0 30zm0-4a11 11 0 1 1 0-22 11 11 0 0 1 0 22z"
  },
  {
    id: 5,
    title: "D H U A N",
    tagline: "ML Emission Predictor",
    summary: "The foundational project of my engineering journey. Utilizes machine learning models, specifically Linear Regression, to analyze and predict CO2 emissions from various vehicles.",
    link: "/project/dhuan",
    image: "/project-4.jpg", // <--- Replace with your actual image path/import
    pattern: "M0 0h10v10H0V0zm10 10h10v10H10V10zm10 10h10v10H20V20zm10-20h10v10H30V0z"
  },
  {
    id: 7,
    title: "Engineering Handbook",
    tagline: "AWS Comprehensive Study Guide",
    summary: "A comprehensive technical handbook detailing critical architectural problems encountered and breaking down their fixes into easily maintainable steps.",
    link: "/handbook",
    image: "/engineeringhandbook.png", // <--- Replace with your actual image path/import
    pattern: "M0 0h20v20H0V0zm10 10l10-10H0l10 10zm0 2L0 20h20L10 12z"
  }
];

const ProjectsGallery = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-[#fcfbf9] text-stone-800 font-sans py-20 border-t border-stone-200">
      
      <div className="w-[90%] mx-auto">
        
        {/* Left Aligned Section Header */}
        <div className="mb-14">
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 pb-4 relative inline-block">
            Featured Works
            <span className="absolute bottom-0 left-0 w-24 h-[3px] bg-[#800000]"></span>
          </h2>
          <p className="mt-5 text-[17px] text-stone-600 max-w-2xl leading-relaxed">
            A curated collection of cloud-native applications, machine learning integrations, and engineering documentation I have authored. Hover over any project to expand its details.
          </p>
        </div>

        {/* ========================================
            Y-AXIS GRID (Vertical Spread)
            ======================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-10 items-start">
          
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="relative w-full bg-white  border border-stone-200 p-6 md:p-8 flex flex-col group shadow-[4px_4px_0px_rgba(0,0,0,0.04)] hover:shadow-[12px_12px_0px_rgba(128,0,0,0.12)] transition-shadow duration-500"
            >
              
              {/* Background Vector Art (Faded in Bottom Right) */}
              <div 
                className="absolute bottom-0 right-0 w-40 h-40 opacity-5 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none"
                style={{ 
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='${project.pattern}' fill='%23800000' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                  maskImage: 'radial-gradient(circle at bottom right, black, transparent)',
                  WebkitMaskImage: 'radial-gradient(circle at bottom right, black, transparent)'
                }}
              ></div>

              {/* ========================================
                  EDITORIAL IMAGE BANNER
                  ======================================== */}
              <div className="relative w-full h-40 md:h-48 mb-8 border border-stone-200 overflow-hidden bg-stone-100 rounded-lg">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </div>

              {/* Bottom: Text & Expandable Content */}
              <div className="relative z-10 flex flex-col ">
                <p className="text-xs font-bold uppercase tracking-widest text-[#800000] mb-2">
                  {project.tagline}
                </p>
                <h3 className="text-2xl lg:text-3xl font-serif font-bold text-stone-900 leading-tight">
                  {project.title}
                </h3>

                {/* ========================================
                    SMOOTH DOWNWARD EXPANSION MECHANISM
                    ======================================== */}
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]">
                  <div className="overflow-hidden">
                    <div className="pt-5 border-t border-stone-100 mt-5">
                      <p className="text-stone-600 leading-relaxed text-[15px]">
                        {project.summary}
                      </p>
                      
                      <button 
                        onClick={() => navigate(project.link)}
                        className="mt-6 flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-stone-900 hover:text-[#800000] transition-colors group/btn"
                      >
                        Explore Project 
                        <FaArrowRight className="transform group-hover/btn:translate-x-2 transition-transform duration-300" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ProjectsGallery;