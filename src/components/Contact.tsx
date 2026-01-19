"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [newsletter, setNewsletter] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Contact form error", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus("idle"), 4000);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletter, newsletter: true }),
      });

      if (!response.ok) {
        throw new Error("Failed to subscribe");
      }

      setNewsletterStatus("success");
      setNewsletter("");
    } catch (error) {
      console.error("Newsletter error", error);
      setNewsletterStatus("error");
    } finally {
      setTimeout(() => setNewsletterStatus("idle"), 4000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-dark-light">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 sm:mb-8 tracking-tight">
            [.CONTACT]
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 uppercase tracking-wider">
            OPEN FOR FREELANCE PROJECTS AND COLLABORATIONS
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 sm:gap-12 mb-16 sm:mb-20">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="animate-slide-up opacity-0" style={{ animationDelay: "0.1s" }}>
                <label htmlFor="name" className="block text-sm font-bold text-white mb-3 uppercase tracking-wider">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 bg-dark-light border border-slate-700 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all duration-300 text-white placeholder-slate-500 hover:border-slate-600"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-white mb-3 uppercase tracking-wider">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 bg-dark-light border border-slate-700 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all text-white placeholder-slate-500"
                  placeholder="Your Email"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-white mb-3 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-5 py-4 bg-dark-light border border-slate-700 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all resize-none text-white placeholder-slate-500"
                  placeholder="Tell me about your project"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-10 py-5 bg-accent text-white rounded-lg font-black hover:bg-sky-400 transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl shadow-accent/30 hover:shadow-accent/60 uppercase tracking-widest text-sm animate-glow"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>

              {submitStatus === "success" && (
                <p className="text-accent text-center font-bold uppercase tracking-wider text-sm">
                  Message sent successfully! I&apos;ll get back to you soon.
                </p>
              )}
              {submitStatus === "error" && (
                <p className="text-red-400 text-center font-bold uppercase tracking-wider text-sm">
                  Something went wrong. Please email me directly at <a className="underline" href="mailto:rojascedrick543@gmail.com">rojascedrick543@gmail.com</a>.
                </p>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8 sm:space-y-10">
            <div>
              <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Email</h3>
              <a
                href="mailto:rojascedrick543@gmail.com"
                className="text-slate-300 hover:text-accent transition-colors text-sm sm:text-base break-all"
              >
                rojascedrick543@gmail.com
              </a>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Follow</h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.instagram.com/zxd.wrld/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-dark border border-slate-700 text-white rounded-lg flex items-center justify-center hover:bg-accent hover:border-accent transition-all"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a
                  href="https://github.com/cedrickrojas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-dark border border-slate-700 text-white rounded-lg flex items-center justify-center hover:bg-accent hover:border-accent transition-all"
                  aria-label="GitHub"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.73.083-.73 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.809 1.304 3.495.997.108-.775.42-1.304.763-1.604-2.665-.303-5.466-1.334-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.51 11.51 0 0 1 3.003-.404c1.018.005 2.045.138 3.003.404 2.291-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.873.12 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.625-5.48 5.921.431.372.816 1.102.816 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-700">
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Available for freelance projects. Let&apos;s create something amazing together.
              </p>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-slate-700 pt-12 sm:pt-16">
          <div className="max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 uppercase tracking-wider">
              Stay Updated
            </h3>
            <p className="text-slate-400 text-sm sm:text-base mb-6">
              Get notified about new projects, articles, and design insights delivered to your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={newsletter}
                onChange={(e) => setNewsletter(e.target.value)}
                required
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 bg-dark border border-slate-700 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all text-white placeholder-slate-500"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-accent text-white font-bold uppercase tracking-wider rounded-lg hover:bg-sky-400 transition-all duration-300 hover:shadow-lg hover:shadow-accent/40 text-sm whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            {newsletterStatus === "success" && (
              <p className="text-accent text-sm font-bold mt-3">
                Thanks for subscribing!
              </p>
            )}
            {newsletterStatus === "error" && (
              <p className="text-red-400 text-sm font-bold mt-3">
                Subscription failed. Please try again.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

              {submitStatus === "success" && (
                <p className="text-accent text-center font-bold uppercase tracking-wider text-sm">
                  Message sent successfully! I&apos;ll get back to you soon.
                </p>
              )}
              {submitStatus === "error" && (
                <p className="text-red-400 text-center font-bold uppercase tracking-wider text-sm">
                  Something went wrong. Please email me directly at <a className="underline" href="mailto:rojascedrick543@gmail.com">rojascedrick543@gmail.com</a>.
                </p>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-2 space-y-10">
            <div>
              <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Email</h3>
              <a
                href="mailto:hello@cedrick.design"
                className="text-slate-300 hover:text-accent transition-colors text-lg"
              >
                rojascedrick543@gmail.com
              </a>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Follow Me</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/zxd.wrld/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-dark-light border border-slate-700 text-white rounded-lg flex items-center justify-center hover:bg-accent hover:border-accent transition-all"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a
                  href="https://facebook.com/ced.rjs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-900 text-white rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.988H8.078V12h2.36v-2.356c0-2.332 1.392-3.623 3.52-3.623 1.02 0 2.086.182 2.086.182v2.29h-1.176c-1.16 0-1.521.72-1.521 1.46V12h2.59l-.414 2.89h-2.176v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/cedrickrojas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-900 text-white rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
                  aria-label="GitHub"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.73.083-.73 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.809 1.304 3.495.997.108-.775.42-1.304.763-1.604-2.665-.303-5.466-1.334-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.51 11.51 0 0 1 3.003-.404c1.018.005 2.045.138 3.003.404 2.291-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.873.12 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.625-5.48 5.921.431.372.816 1.102.816 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-700">
              <p className="text-sm text-slate-400 leading-relaxed">
                Available for freelance projects and full-time opportunities. Let&apos;s create something amazing together.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
