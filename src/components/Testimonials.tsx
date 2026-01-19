"use client";

import { useEffect, useRef } from "react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Alex Rivera",
    role: "Creative Director",
    company: "Urban Records",
    content: "Cedrick's work on our album cover was exceptional. The design captured our vision perfectly and resonated with our audience immediately.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "Event Organizer",
    company: "Culture Underground",
    content: "The poster designs for our events consistently bring incredible turnout. Cedrick understands how to create visuals that stand out.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
  },
  {
    id: 3,
    name: "Marcus Thompson",
    role: "Brand Manager",
    company: "Indie Collective",
    content: "Working with Cedrick was transformative. The design work elevated our brand identity and opened doors we didn't expect.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"
  },
  {
    id: 4,
    name: "Jessica Park",
    role: "Film Producer",
    company: "Independent Cinema Co.",
    content: "The promotional materials Cedrick created for our film screening were stunning. Professional, creative, and exactly what we needed.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
  }
];

export default function Testimonials() {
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
      id="testimonials"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-dark-light relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 sm:mb-6 tracking-tight animate-on-scroll opacity-0">
          [.TESTIMONIALS]
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mb-12 sm:mb-16 lg:mb-20 animate-on-scroll opacity-0">
          WHAT CLIENTS SAY ABOUT MY WORK
        </p>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="animate-on-scroll opacity-0 bg-dark rounded-lg p-6 sm:p-8 border border-slate-700/50 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group"
            >
              <div className="flex items-start gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                />
                <div>
                  <p className="text-white font-bold text-sm sm:text-base">{testimonial.name}</p>
                  <p className="text-slate-400 text-xs sm:text-sm">{testimonial.role}</p>
                  <p className="text-accent text-xs font-semibold">{testimonial.company}</p>
                </div>
              </div>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="mt-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-accent text-lg">★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
