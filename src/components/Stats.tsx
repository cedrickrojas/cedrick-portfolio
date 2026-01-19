"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  id: number;
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

const stats: Stat[] = [
  { id: 1, label: "Projects Completed", value: 50, suffix: "+", icon: "📁" },
  { id: 2, label: "Happy Clients", value: 30, suffix: "+", icon: "😊" },
  { id: 3, label: "Years in Design", value: 5, suffix: "", icon: "⭐" },
  { id: 4, label: "Social Reach", value: 25, suffix: "K+", icon: "🚀" }
];

export default function Stats() {
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            animateCounts();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCounts = () => {
    stats.forEach((stat, index) => {
      let currentCount = 0;
      const increment = Math.ceil(stat.value / 30);
      const interval = setInterval(() => {
        currentCount += increment;
        if (currentCount >= stat.value) {
          currentCount = stat.value;
          clearInterval(interval);
        }
        setCounts(prev => {
          const newCounts = [...prev];
          newCounts[index] = currentCount;
          return newCounts;
        });
      }, 30);
    });
  };

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-dark relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className="text-center p-6 sm:p-8 rounded-lg border border-slate-700/50 hover:border-accent/50 transition-all duration-300 bg-dark-light/50 hover:shadow-lg hover:shadow-accent/20 group"
            >
              <div className="text-4xl sm:text-5xl mb-4">{stat.icon}</div>
              <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-accent mb-2">
                {counts[index]}{stat.suffix}
              </p>
              <p className="text-slate-400 text-xs sm:text-sm uppercase tracking-wider font-semibold">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
