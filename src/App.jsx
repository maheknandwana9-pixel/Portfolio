import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import ScrollProgress from './components/ScrollProgress';
import BackgroundCharts from './components/BackgroundCharts';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Workflow from './components/Workflow';
import ExperienceCertifications from './components/ExperienceCertifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Respect user's motion preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // GSAP Scroll reveal animations for major section elements
    const sections = ['#about', '#skills', '#projects', '#workflow', '#experience', '#certifications', '#contact'];

    sections.forEach((selector) => {
      const el = document.querySelector(selector);
      if (el) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080a0f] text-slate-100 font-sans antialiased overflow-x-hidden selection:bg-blue-500/30 selection:text-blue-200">
      {/* Scroll progress & floating scroll-to-top */}
      <ScrollProgress />

      {/* Animated canvas/SVG analytics background */}
      <BackgroundCharts />

      {/* Sticky Blurred Header Navigation */}
      <Navbar />

      {/* Page Content Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Workflow />
        <ExperienceCertifications />
        <Contact />
      </main>

      {/* Minimal Footer */}
      <Footer />
    </div>
  );
}
