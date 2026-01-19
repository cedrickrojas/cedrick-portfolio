"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          <div className="flex items-center gap-8">
            <Link href="#about" className="text-sm font-semibold text-slate-300 hover:text-accent transition-colors">
              About
            </Link>
            <Link href="#projects" className="text-sm font-semibold text-slate-300 hover:text-accent transition-colors">
              Projects
            </Link>
            <Link href="#skills" className="text-sm font-semibold text-slate-300 hover:text-accent transition-colors">
              Skills
            </Link>
            <Link
              href="#contact"
              className="px-6 py-2 bg-accent text-white text-sm font-bold hover:bg-sky-400 transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
