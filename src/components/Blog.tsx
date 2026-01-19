"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  content: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "The Art of Experimental Typography",
    excerpt: "Exploring how distorted and unconventional typography can communicate raw emotion and capture attention in cluttered visual spaces.",
    date: "January 15, 2026",
    category: "Design Process",
    readTime: "5 min",
    image: "https://picsum.photos/seed/typography/800/600",
    content: "Typography is more than just choosing fonts—it's about creating emotional resonance through letterforms. In experimental design, breaking traditional rules allows typography to become a visceral, expressive medium.\n\nWhen working with distorted type, I focus on maintaining legibility while pushing boundaries. The key is finding the balance between chaos and communication. Each distortion should serve a purpose: conveying energy, emotion, or tension.\n\nTools like variable fonts and custom type manipulation in design software enable unprecedented creative freedom. But the real magic happens when you understand the fundamentals deeply enough to break them intentionally.\n\nExperimental typography works best when it aligns with the content's message. A punk concert poster demands different treatment than a tech startup's brand. Context is everything."
  },
  {
    id: 2,
    title: "Creating Impact with Limited Color Palettes",
    excerpt: "How to maximize visual impact by strategically using color contrast, psychology, and restraint in design work.",
    date: "January 10, 2026",
    category: "Color Theory",
    readTime: "7 min",
    image: "https://picsum.photos/seed/colors/800/600",
    content: "Color restraint is a superpower in design. While it might seem counterintuitive, limiting your palette often creates more impactful work than using every color available.\n\nI typically start with 2-3 core colors: a dominant tone, a contrast color, and an accent. This constraint forces intentionality—every color choice must earn its place. The accent color becomes incredibly powerful when used sparingly.\n\nContrast is your best friend. High contrast between elements creates visual hierarchy and guides the viewer's eye. Whether it's dark vs. light, warm vs. cool, or saturated vs. muted, contrast creates energy and readability.\n\nColor psychology plays a huge role. Red evokes urgency and passion, blue suggests trust and calm, yellow brings optimism. Understanding these associations helps create designs that resonate on a subconscious level.\n\nMy workflow: Start in grayscale to nail composition and hierarchy. Then introduce color strategically, testing how each addition affects the overall impact."
  },
  {
    id: 3,
    title: "From Concept to Final: Album Art Process",
    excerpt: "Breaking down my complete workflow for creating album artwork, from initial conceptualization to final production-ready files.",
    date: "January 5, 2026",
    category: "Case Study",
    readTime: "8 min",
    image: "https://picsum.photos/seed/album/800/600",
    content: "Creating album artwork is a unique challenge—you're designing a visual companion to music, something that needs to work at thumbnail size on streaming platforms and full-scale on vinyl.\n\nPhase 1: Discovery\nI start by listening to the music extensively. Not just once, but repeatedly in different contexts. I take notes on emotions, imagery, and themes that emerge. I discuss the artist's vision, their influences, and what they want the artwork to communicate.\n\nPhase 2: Concept Development\nWith insights gathered, I create 3-5 distinct visual directions. These might range from photographic to illustrative to abstract. Each concept gets a mood board and rough sketch. This is where experimentation happens—trying unexpected combinations and pushing creative boundaries.\n\nPhase 3: Refinement\nOnce a direction is chosen, I refine relentlessly. Typography selection, color adjustments, composition tweaks—every element is scrutinized. I test the design at multiple sizes to ensure it works everywhere.\n\nPhase 4: Production\nFinal files are prepared for all use cases: streaming platforms (3000x3000px), CD packaging, vinyl (12x12 inches at 300dpi), and promotional materials. Each format may need slight adjustments to optimize impact.\n\nThe goal is always creating something that enhances the listening experience and becomes inseparable from the music itself."
  }
];

export default function Blog() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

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
              onClick={() => setSelectedPost(post)}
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
            href="#blog"
            className="inline-block px-8 py-3 bg-accent text-white font-bold uppercase tracking-wider rounded hover:bg-sky-400 transition-all duration-300 hover:shadow-lg hover:shadow-accent/40 text-sm sm:text-base"
          >
            View All Articles
          </Link>
        </div>
      </div>

      {/* Blog Post Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="bg-dark-light border border-slate-700 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-80 overflow-hidden rounded-t-lg bg-dark">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-full object-cover"
                loading="eager"
                crossOrigin="anonymous"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-dark/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-accent transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-8 sm:p-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs uppercase tracking-wider font-bold text-accent bg-accent/10 px-3 py-1 rounded">
                  {selectedPost.category}
                </span>
                <span className="text-xs text-slate-500">{selectedPost.readTime}</span>
                <span className="text-xs text-slate-500">•</span>
                <span className="text-xs text-slate-500">{selectedPost.date}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-6">
                {selectedPost.title}
              </h2>
              <div className="prose prose-invert prose-slate max-w-none">
                {selectedPost.content.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="text-slate-300 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
