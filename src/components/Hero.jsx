import React from 'react';
import { ArrowRight, Mail, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import HeroProfilePhoto from './HeroProfilePhoto';

export default function Hero() {
  const { personalInfo } = portfolioData;

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Small Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-card border border-blue-500/30 text-blue-400 text-xs font-mono tracking-wider font-semibold shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              <span>{personalInfo.badge}</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none">
                <span className="block text-white drop-shadow-sm">
                  {personalInfo.firstName}
                </span>
                <span className="block text-slate-400 font-bold mt-1">
                  {personalInfo.lastName}
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl font-semibold bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
              {personalInfo.role}
            </p>

            {/* Description */}
            <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed font-normal">
              "{personalInfo.summary}"
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => scrollToSection('projects')}
                className="group flex items-center space-x-2.5 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 transition-all duration-300 transform hover:-translate-y-0.5 border border-blue-400/40"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="group flex items-center space-x-2 px-6 py-3.5 rounded-xl glass-card text-slate-200 hover:text-white border border-white/10 hover:border-blue-500/40 text-xs sm:text-sm font-semibold transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Status Indicator */}
            <div className="pt-4 flex items-center space-x-3 text-xs text-slate-400 font-mono">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>{personalInfo.statusText}</span>
            </div>

          </div>

          {/* Right Hero Column: Professional Profile Photo */}
          <div className="lg:col-span-6 w-full">
            <HeroProfilePhoto />
          </div>

        </div>
      </div>
    </section>
  );
}
