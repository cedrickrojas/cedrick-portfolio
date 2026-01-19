"use client";

import { useEffect, useRef } from "react";

const skills = [
  {
    category: "Design",
    items: ["Branding & Identity", "Print Design", "Digital Design", "Typography", "Color Theory", "Layout Design"]
  },
  {
    category: "Software",
    items: ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Figma", "After Effects", "Procreate"]
  },
  {
    category: "Specialties",
    items: ["Logo Design", "Packaging Design", "Social Media Graphics", "Marketing Materials", "Illustration", "Motion Graphics"]
  },
];

const process = [
  {
    step: "01",
    title: "Discovery",
    description: "Understanding your brand, audience, and objectives through research and consultation."
  },
  {
    step: "02",
    title: "Concept",
    description: "Exploring creative directions and developing initial design concepts."
  },
  {
    step: "03",
    title: "Design",
    description: "Refining chosen concepts into polished, production-ready designs."
  },
  {
    step: "04",
    title: "Delivery",
    description: "Providing final files with brand guidelines and ongoing support."
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-card').forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('animate-slide-up');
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
    <section ref={sectionRef} id="skills" className="py-12 sm:py-16 md:py-24 lg:py-32 px-3 sm:px-4 md:px-6 lg:px-8 bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 sm:mb-10 md:mb-16 lg:mb-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-3 md:mb-4 tracking-tight">
            [.SKILLS]
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8 mb-8 sm:mb-12 md:mb-16 lg:mb-20">
          {skills.map((skill) => (
            <div
              key={skill.category}
              className="skill-card bg-gradient-to-br from-dark-light/50 to-dark/30 rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-8 hover:shadow-2xl hover:shadow-accent/20 transition-all duration-500 border border-slate-700/50 hover:border-accent/80 opacity-0 transform hover:scale-105 hover:bg-gradient-to-br hover:from-dark-light hover:to-dark"
            >
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 sm:mb-4 md:mb-6 tracking-tight uppercase group-hover:text-accent transition-colors">{skill.category}</h3>
              <ul className="space-y-2 sm:space-y-3 md:space-y-4">
                {skill.items.map((item) => (
                  <li key={item} className="flex items-center text-slate-300 text-xs sm:text-sm md:text-base hover:text-white transition-colors">
                    <svg
                      className="w-4 sm:w-5 h-4 sm:h-5 text-accent mr-2 sm:mr-3 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Process Timeline */}
        <div className="mt-24">
          <h3 className="text-4xl font-black text-white mb-16 text-center tracking-tight uppercase">My Process</h3>
          <div className="grid md:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={item.step} className="relative group">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-accent via-sky-400 to-sky-300 text-dark rounded-xl text-2xl font-black mb-6 shadow-lg shadow-accent/50 hover:shadow-accent/80 transition-all duration-300 hover:scale-125 animate-pulse-glow">
                    {item.step}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-4 tracking-tight uppercase group-hover:text-accent transition-colors">{item.title}</h4>
                  <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-slate-700 via-accent/30 to-slate-700 group-hover:via-accent/60 transition-all duration-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
