"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "The Art of Experimental Typography",
    excerpt: "Exploring how distorted and unconventional typography can communicate raw emotion and capture attention in cluttered visual spaces.",
    date: "January 15, 2026",
    category: "Design Process",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Creating Impact with Limited Color Palettes",
    excerpt: "How to maximize visual impact by strategically using color contrast, psychology, and restraint in design work.",
    date: "January 10, 2026",
    category: "Color Theory",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1564322033453-8efb461f3f7a?w=500&h=300&fit=crop"
  },
  {
    id: 3,
    title: "From Concept to Final: Album Art Process",
    excerpt: "Breaking down my complete workflow for creating album artwork, from initial conceptualization to final production-ready files.",
    date: "January 5, 2026",
    category: "Case Study",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&h=300&fit=crop"
  }
];

export default function Blog() {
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
      id="blog"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-dark relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 sm:mb-6 tracking-tight animate-on-scroll opacity-0">
          [.INSIGHTS & ARTICLES]
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mb-12 sm:mb-16 lg:mb-20 animate-on-scroll opacity-0">
          THOUGHTS ON DESIGN, CREATIVITY & PROCESS
        </p>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="animate-on-scroll opacity-0 group cursor-pointer overflow-hidden rounded-lg border border-slate-700/50 hover:border-accent/50 transition-all duration-300"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden bg-dark-light">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6 sm:p-8 bg-dark-light">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs uppercase tracking-wider font-bold text-accent bg-accent/10 px-3 py-1 rounded">
                    {post.category}
                  </span>
                  <span className="text-xs text-slate-500">{post.readTime}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-3 group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">{post.date}</span>
                  <span className="text-accent group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 text-center">
          <Link
            href="#"
            className="inline-block px-8 py-3 bg-accent text-white font-bold uppercase tracking-wider rounded hover:bg-sky-400 transition-all duration-300 hover:shadow-lg hover:shadow-accent/40 text-sm sm:text-base"
          >
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  );
}
