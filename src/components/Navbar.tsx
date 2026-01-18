"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-dark/90 backdrop-blur-md shadow-lg shadow-black/20 border-b border-slate-700/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div></div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#about" className="text-sm font-semibold text-slate-300 hover:text-accent transition-all duration-300 uppercase tracking-wider relative group">
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="#projects" className="text-sm font-semibold text-slate-300 hover:text-accent transition-all duration-300 uppercase tracking-wider relative group">
              Projects
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="#skills" className="text-sm font-semibold text-slate-300 hover:text-accent transition-all duration-300 uppercase tracking-wider relative group">
              Skills
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              href="#contact"
              className="px-8 py-3 bg-accent text-white rounded-none text-sm font-bold hover:bg-sky-400 transition-all duration-300 hover:scale-105 shadow-lg shadow-accent/20 uppercase tracking-wider transform hover:shadow-accent/40"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2 hover:text-accent transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-dark/95 backdrop-blur-lg border-t border-slate-700/50">
          <div className="px-6 py-8 space-y-6">
            <Link 
              href="#about" 
              onClick={closeMobileMenu}
              className="block text-lg font-semibold text-slate-300 hover:text-accent transition-colors uppercase tracking-wider"
            >
              About
            </Link>
            <Link 
              href="#projects" 
              onClick={closeMobileMenu}
              className="block text-lg font-semibold text-slate-300 hover:text-accent transition-colors uppercase tracking-wider"
            >
              Projects
            </Link>
            <Link 
              href="#skills" 
              onClick={closeMobileMenu}
              className="block text-lg font-semibold text-slate-300 hover:text-accent transition-colors uppercase tracking-wider"
            >
              Skills
            </Link>
            <Link
              href="#contact"
              onClick={closeMobileMenu}
              className="block px-8 py-3 bg-accent text-white rounded-none text-sm font-bold text-center hover:bg-sky-400 transition-all uppercase tracking-wider"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
