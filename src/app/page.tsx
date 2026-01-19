import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Blog from "@/components/Blog";

export default function Home() {
  return (
    <main className="min-h-screen scroll-smooth">
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Projects />
      <Services />
      <Skills />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer />
    </main>
  );
}
