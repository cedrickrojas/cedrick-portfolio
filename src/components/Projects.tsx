"use client";

import { useState, useEffect, useRef } from "react";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  process: string;
  outcome: string;
  image: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "INDIE BAND ALBUM ART",
    category: "Music Design",
    description: "Experimental album cover with distressed typography and surreal visual effects",
    problem: "Local indie band needed album artwork that matched their raw, emotional sound and stood out on streaming platforms.",
    solution: "Created grungy, atmospheric design using distressed custom typography, photo manipulation, and bold color contrasts with red and cyan glow effects.",
    process: "Listened to album → Concept sketches → Typography experimentation → Photo editing → Texture overlay → Final production",
    outcome: "Album featured on Spotify editorial playlists. Artwork shared 2K+ times on social media by fans.",
    image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=800&q=80",
    tags: ["Music", "Typography", "Experimental"],
  },
  {
    id: 2,
    title: "Underground Film Screening",
    category: "Event Poster",
    description: "Dark, atmospheric poster for independent horror film premiere",
    problem: "Film director needed promotional materials that conveyed the film's unsettling, experimental nature to attract right audience.",
    solution: "Designed horror-inspired poster with distorted typography, ominous imagery, and unconventional layout breaking traditional design rules.",
    process: "Film screening → Mood creation → Custom lettering → Dark photography → Glitch effects → Print preparation",
    outcome: "Screening sold out. Poster requested by local cinema for permanent display. Featured in indie film blog.",
    image: "https://images.unsplash.com/photo-1616356607338-fd87169ecf1a?w=800&q=80",
    tags: ["Poster", "Film", "Dark"],
  },
  {
    id: 3,
    title: "Underground Rave Visuals",
    category: "Event Graphics",
    description: "Psychedelic visual identity and poster series for underground electronic music events",
    problem: "Event organizers needed eye-catching promotional materials that captured the raw, intense energy of underground rave culture.",
    solution: "Created trippy, high-contrast visuals with distorted typography, abstract forms, and vibrant neon color schemes that stood out on social media.",
    process: "Scene research → Visual experimentation → Typography distortion → Neon effects → Social media assets → Print posters",
    outcome: "Events consistently sold out. Visuals became signature aesthetic for the collective, gaining 10K+ followers.",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
    tags: ["Events", "Psychedelic", "Music"],
  },
  {
    id: 4,
    title: "Local Streetwear Brand",
    category: "Apparel Graphics",
    description: "Edgy graphic designs for emerging streetwear clothing line",
    problem: "New streetwear brand needed bold graphics that resonated with urban youth culture and stood out in competitive market.",
    solution: "Created series of rebellious designs mixing graffiti-style typography, urban photography, and distressed textures for t-shirts and hoodies.",
    process: "Brand immersion → Street culture research → Sketching → Digital illustration → Print testing → Production files",
    outcome: "First collection sold out in 3 weeks. Designs worn by local influencers, generating organic brand awareness.",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80",
    tags: ["Streetwear", "Urban", "Bold"],
  },
  {
    id: 5,
    title: "PORTFOLIO WEBSITE",
    category: "Web Development",
    description: "Personal portfolio website built with Next.js and modern web technologies",
    problem: "Needed a professional online presence to showcase design work and attract potential clients.",
    solution: "Built minimalist portfolio using Next.js, Tailwind CSS, and TypeScript with brutalist design aesthetic, smooth animations, and responsive layout.",
    process: "Design mockups → Component architecture → Development → Animation implementation → Deployment on Vercel",
    outcome: "Website receives 500+ monthly visitors. Led to 3 freelance project inquiries in first month.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
    tags: ["Next.js", "React", "Web"],
  },
  {
    id: 6,
    title: "CREATIVE STUDIO LANDING",
    category: "Web Development",
    description: "Interactive landing page for digital creative studio with scroll animations",
    problem: "Studio needed modern website that showcased their creative capabilities and attracted high-value clients.",
    solution: "Developed single-page site with parallax scrolling, smooth transitions, custom cursor effects, and project showcase grid.",
    process: "Client consultation → Wireframing → Design system → Development → Scroll animations → Performance optimization",
    outcome: "40% increase in client inquiries. Featured on web design inspiration galleries.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80",
    tags: ["JavaScript", "GSAP", "Web"],
  },
  {
    id: 7,
    title: "RESTAURANT BOOKING SYSTEM",
    category: "Web Development",
    description: "Full-stack reservation platform for local restaurant chain",
    problem: "Restaurant struggled with phone bookings and needed automated system to manage reservations efficiently.",
    solution: "Built responsive web app with real-time availability, email confirmations, admin dashboard, and calendar integration.",
    process: "Requirements gathering → Database design → Backend API → Frontend development → Testing → Deployment",
    outcome: "Reduced no-shows by 30%. Restaurant now handles 200+ online bookings per week.",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    tags: ["Full-Stack", "Database", "Web"],
  },
  {
    id: 8,
    title: "ARTIST SHOWCASE PLATFORM",
    category: "Web Development",
    description: "Gallery website for local artists to display and sell their work",
    problem: "Local art collective needed affordable platform to showcase members' work without expensive gallery fees.",
    solution: "Created clean, image-focused website with filtering, lightbox gallery, artist profiles, and contact forms.",
    process: "User research → UI design → React development → Image optimization → CMS integration → Launch",
    outcome: "Platform hosts 25+ artists. Generated 15 art sales in first 2 months through direct inquiries.",
    image: "https://images.unsplash.com/photo-1561998338-13ad7883b20f?w=800&q=80",
    tags: ["React", "Design", "Web"],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<"all" | "design" | "web">("all");
  const sectionRef = useRef<HTMLElement>(null);

  const designProjects = projects.filter(p => ["Music Design", "Event Poster", "Event Graphics", "Apparel Graphics"].includes(p.category));
  const webProjects = projects.filter(p => p.category === "Web Development");
  
  const displayedProjects = activeCategory === "design" ? designProjects : activeCategory === "web" ? webProjects : projects;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.project-card').forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('animate-scale-in');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-20 md:py-32 px-4 md:px-6 lg:px-8 bg-dark-light">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 md:mb-8 tracking-tight">
            [.CONTENTS]
          </h2>
          
          {/* Category Filter */}
          <div className="flex gap-3 md:gap-6 mb-6 md:mb-8 overflow-x-auto pb-2">
            <button
              onClick={() => setActiveCategory("all")}
              className={`text-xs md:text-sm font-bold uppercase tracking-widest transition-all duration-500 pb-2 border-b-2 transform hover:scale-110 whitespace-nowrap ${
                activeCategory === "all" 
                  ? "text-white border-accent" 
                  : "text-slate-500 border-transparent hover:text-slate-300"
              }`}
            >
              01. ALL WORK
            </button>
            <button
              onClick={() => setActiveCategory("design")}
              className={`text-xs md:text-sm font-bold uppercase tracking-widest transition-all duration-500 pb-2 border-b-2 transform hover:scale-110 whitespace-nowrap ${
                activeCategory === "design" 
                  ? "text-white border-accent" 
                  : "text-slate-500 border-transparent hover:text-slate-300"
              }`}
            >
              02. DESIGN
            </button>
            <button
              onClick={() => setActiveCategory("web")}
              className={`text-xs md:text-sm font-bold uppercase tracking-widest transition-all duration-500 pb-2 border-b-2 transform hover:scale-110 whitespace-nowrap ${
                activeCategory === "web" 
                  ? "text-white border-accent" 
                  : "text-slate-500 border-transparent hover:text-slate-300"
              }`}
            >
              03. WEB PROJECTS
            </button>
          </div>
          
          <p className="text-xs md:text-sm text-slate-500 uppercase tracking-wider">
            CLICK TO VIEW FULL DETAILS
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
          {displayedProjects.map((project) => (
            <div
              key={project.id}
              className="project-card group bg-dark overflow-hidden transition-all duration-500 cursor-pointer border border-slate-800 hover:border-accent/70 opacity-0 hover:shadow-2xl hover:shadow-accent/30 transform hover:-translate-y-2 sm:hover:-translate-y-3 hover:bg-dark-light"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden bg-black">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-b from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div className="p-4 sm:p-5 md:p-6">
                <span className="text-xs font-bold text-accent/80 uppercase tracking-widest group-hover:text-accent transition-colors text-[10px] sm:text-xs">{project.category}</span>
                <h3 className="text-lg sm:text-xl font-black text-white mt-2 mb-3 group-hover:text-accent transition-colors tracking-tight uppercase">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] sm:text-xs text-slate-600 uppercase tracking-wider group-hover:text-slate-400 transition-colors bg-slate-800/50 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-dark-light rounded-none max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-700 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-72">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-12 h-12 bg-dark-light border border-slate-700 rounded-lg flex items-center justify-center hover:bg-accent hover:border-accent transition-all text-white font-bold text-xl"
              >
                ✕
              </button>
            </div>

            <div className="p-10">
              <span className="text-sm font-bold text-accent uppercase tracking-widest">{selectedProject.category}</span>
              <h3 className="text-4xl font-black text-white mt-3 mb-8 tracking-tight">
                {selectedProject.title}
              </h3>

              <div className="space-y-8">
                <div>
                  <h4 className="font-bold text-white mb-3 text-lg uppercase tracking-wider">Problem</h4>
                  <p className="text-slate-300 leading-relaxed text-base">{selectedProject.problem}</p>
                </div>

                <div>
                  <h4 className="font-bold text-white mb-3 text-lg uppercase tracking-wider">Solution</h4>
                  <p className="text-slate-300 leading-relaxed text-base">{selectedProject.solution}</p>
                </div>

                <div>
                  <h4 className="font-bold text-white mb-3 text-lg uppercase tracking-wider">Process</h4>
                  <p className="text-slate-300 leading-relaxed text-base">{selectedProject.process}</p>
                </div>

                <div>
                  <h4 className="font-bold text-white mb-3 text-lg uppercase tracking-wider">Outcome</h4>
                  <p className="text-slate-300 leading-relaxed text-base">{selectedProject.outcome}</p>
                </div>

                <div className="flex flex-wrap gap-3 pt-6">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-5 py-2 bg-accent/20 text-accent rounded-lg text-sm font-bold border border-accent/30 uppercase tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
