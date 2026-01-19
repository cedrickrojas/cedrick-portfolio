"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="min-h-screen flex items-center justify-center px-3 sm:px-4 md:px-6 lg:px-8 pt-16 sm:pt-20 md:pt-24 bg-gradient-to-br from-dark via-dark-light to-dark relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(14,165,233,0.15),transparent_50%)] animate-pulse" style={{ animationDuration: "4s" }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(14,165,233,0.08),transparent_50%)] animate-pulse" style={{ animationDuration: "6s" }} />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-2 h-2 bg-accent rounded-full animate-float" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-sky-400 rounded-full animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-40 left-1/4 w-1.5 h-1.5 bg-accent rounded-full animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-20 right-1/3 w-1 h-1 bg-sky-300 rounded-full animate-float" style={{ animationDelay: "0.5s" }} />
      </div>
      
      <div className="max-w-6xl mx-auto text-center opacity-0 relative z-10 px-2 sm:px-3" style={{ animation: "fadeIn 1s ease-out forwards" }}>
        <p className="text-[10px] sm:text-xs md:text-sm text-accent mb-1.5 sm:mb-3 uppercase tracking-widest font-bold animate-text-reveal" style={{ animationDelay: "0.2s", opacity: 0 }}>
          CEDRICK
        </p>
        
        <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white via-accent to-white mb-3 sm:mb-6 md:mb-10 lg:mb-16 uppercase tracking-tight animate-text-reveal" style={{ animationDelay: "0.4s", opacity: 0 }}>
          GRAPHIC DESIGNER
        </h1>

        <h2 className="text-lg sm:text-xl md:text-3xl lg:text-5xl font-black text-white mb-4 sm:mb-6 md:mb-10 lg:mb-12 tracking-tight animate-text-reveal" style={{ animationDelay: "0.6s", opacity: 0 }}>
          P O R T F O L I O
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 md:gap-6">
          <Link
            href="#projects"
            className="text-slate-400 hover:text-accent transition-all duration-300 uppercase tracking-widest text-xs sm:text-sm font-bold hover:translate-x-2 inline-flex items-center gap-2 group"
          >
            VIEW WORK <span className="inline-block transition-transform group-hover:translate-y-1">↓</span>
          </Link>
          <Link
            href="#contact"
            className="text-slate-400 hover:text-accent transition-all duration-300 uppercase tracking-widest text-xs sm:text-sm font-bold hover:translate-x-2 inline-flex items-center gap-2 group"
          >
            CONTACT <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="mt-12 sm:mt-16 md:mt-20 flex items-center justify-center gap-4 sm:gap-6 md:gap-8">
          <a
            href="https://www.instagram.com/zxd.wrld/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-accent transition-all duration-300 hover:scale-125 p-3 rounded-lg hover:bg-accent/10 animate-slide-up opacity-0"
            style={{ animationDelay: "0.8s" }}
            aria-label="Instagram"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          <a
            href="https://facebook.com/ced.rjs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-accent transition-colors"
            aria-label="Facebook"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.988H8.078V12h2.36v-2.356c0-2.332 1.392-3.623 3.52-3.623 1.02 0 2.086.182 2.086.182v2.29h-1.176c-1.16 0-1.521.72-1.521 1.46V12h2.59l-.414 2.89h-2.176v6.988C18.343 21.128 22 16.991 22 12z" />
            </svg>
          </a>
          <a
            href="https://github.com/cedrickrojas"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-accent transition-colors"
            aria-label="GitHub"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.73.083-.73 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.809 1.304 3.495.997.108-.775.42-1.304.763-1.604-2.665-.303-5.466-1.334-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.51 11.51 0 0 1 3.003-.404c1.018.005 2.045.138 3.003.404 2.291-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.873.12 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.625-5.48 5.921.431.372.816 1.102.816 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
