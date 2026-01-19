"use client";

import { useEffect, useRef } from "react";

interface Service {
  id: number;
  title: string;
  description: string;
  features: string[];
  icon: string;
}

const services: Service[] = [
  {
    id: 1,
    title: "BRANDING & IDENTITY",
    description: "Create powerful visual identities that define your brand",
    features: ["Logo Design", "Brand Guidelines", "Color Strategy", "Typography"],
    icon: ""
  },
  {
    id: 2,
    title: "WEB DESIGN & DEVELOPMENT",
    description: "Modern, responsive websites that bring your vision to life",
    features: ["UI/UX Design", "Responsive Development", "Landing Pages", "E-commerce"],
    icon: ""
  },
  {
    id: 3,
    title: "POSTER & PRINT DESIGN",
    description: "Eye-catching promotional materials that demand attention",
    features: ["Event Posters", "Concert Artwork", "Print Production", "Social Media"],
    icon: ""
  },
  {
    id: 4,
    title: "MUSIC & ALBUM ART",
    description: "Sonic visual experiences that enhance musical storytelling",
    features: ["Album Covers", "Single Artwork", "Playlist Design", "Vinyl Art"],
    icon: ""
  },
  {
    id: 5,
    title: "EXPERIMENTAL DESIGN",
    description: "Bold, unconventional designs that push creative boundaries",
    features: ["3D Design", "Motion Graphics", "Digital Art", "Visual Effects"],
    icon: ""
  },
  {
    id: 6,
    title: "FULL-STACK DEVELOPMENT",
    description: "Complete web applications from backend to frontend",
    features: ["RESTful APIs", "Database Design", "Authentication", "Deployment"],
    icon: ""
  },
  {
    id: 7,
    title: "MOBILE APP DEVELOPMENT",
    description: "Native and cross-platform mobile applications",
    features: ["React Native", "iOS & Android", "App Store Deploy", "Push Notifications"],
    icon: ""
  },
  {
    id: 8,
    title: "AUTOMATION & SCRIPTING",
    description: "Custom tools and scripts to optimize your workflow",
    features: ["Python Scripts", "Task Automation", "Data Processing", "CLI Tools"],
    icon: ""
  }
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('animate-fade-in');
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
    <section
      ref={sectionRef}
      id="services"
      className="py-12 sm:py-16 md:py-24 lg:py-32 px-3 sm:px-4 md:px-6 lg:px-8 bg-dark-light relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-3 sm:mb-4 md:mb-6 tracking-tight animate-on-scroll opacity-0">
          [.SERVICES]
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm md:text-base mb-8 sm:mb-10 md:mb-16 lg:mb-20 animate-on-scroll opacity-0">
          WHAT I CAN CREATE FOR YOU
        </p>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="animate-on-scroll opacity-0 bg-dark rounded-lg p-3 sm:p-4 md:p-6 lg:p-8 border border-slate-700/50 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group hover:translate-y-[-8px]"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-3 md:mb-4 transition-transform duration-300 group-hover:scale-110">
                {service.icon}
              </div>
              <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-white mb-2 md:mb-3 uppercase tracking-wider">
                {service.title}
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm md:text-base mb-3 md:mb-4 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-1.5 sm:space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-slate-300 text-xs sm:text-sm">
                    <span className="text-accent">→</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
