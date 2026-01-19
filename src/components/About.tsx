"use client";

import { useEffect, useRef } from "react";

export default function About() {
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
    <section ref={sectionRef} id="about" className="py-12 sm:py-16 md:py-24 lg:py-32 px-3 sm:px-4 md:px-6 lg:px-8 bg-dark relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 sm:mb-8 md:mb-12 tracking-tight animate-on-scroll opacity-0">
          [.ABOUT ME]
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-16 items-start">
          <div className="animate-on-scroll opacity-0">
            <div className="space-y-3 sm:space-y-4 md:space-y-6 text-slate-300 leading-relaxed text-xs sm:text-sm md:text-base uppercase">
              <p className="text-base sm:text-lg lg:text-xl font-bold mb-6 sm:mb-8">
                I&apos;M A GRAPHIC DESIGNER WHO COMBINES CREATIVITY AND BOLD EXPRESSION TO CREATE STRIKING, EXPERIMENTAL, AND FUNCTIONAL VISUAL EXPERIENCES.
              </p>
              <p className="text-sm">
                I FOCUS ON CRAFTING DESIGNS THAT ARE VISUALLY POWERFUL AND CONCEPTUALLY STRONG. MY GOAL IS TO CREATE WORK THAT NOT ONLY LOOKS BOLD BUT ALSO DELIVERS A MEANINGFUL IMPACT.
              </p>
            </div>
          </div>

          <div className="space-y-12 animate-on-scroll opacity-0">
            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <p className="text-slate-500 uppercase tracking-wider mb-2">DESIGN PHILOSOPHY</p>
                <p className="text-white font-bold">Bold, Experimental, Purposeful</p>
              </div>
              <div>
                <p className="text-slate-500 uppercase tracking-wider mb-2">APPROACH</p>
                <p className="text-white font-bold">Concept-First, Detail-Oriented</p>
              </div>
              <div>
                <p className="text-slate-500 uppercase tracking-wider mb-2">WORKFLOW</p>
                <p className="text-white font-bold">Research {'->'} Design {'->'} Iterate {'->'} Deliver</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-6 tracking-tight uppercase">SOFTWARE</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {["Illustrator", "Photoshop", "InDesign", "After Effects", "Figma", "Procreate", "Lightroom", "Premiere Pro"].map((tool) => (
                  <div
                    key={tool}
                    className="p-3 bg-dark-light text-slate-300 text-xs font-medium hover:text-white hover:bg-slate-800 transition-all duration-300 border border-slate-800 hover:border-slate-600 cursor-default transform hover:scale-105"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
