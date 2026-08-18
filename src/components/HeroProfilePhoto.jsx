import React from 'react';
import { Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function HeroProfilePhoto() {
  const { personalInfo } = portfolioData;

  return (
    <div className="relative w-full max-w-md mx-auto lg:max-w-none flex items-center justify-center">
      
      {/* Outer Subtle Blue Glow Backdrop */}
      <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-blue-600/20 via-purple-600/10 to-cyan-500/20 blur-2xl transform scale-95 animate-pulse-slow pointer-events-none" />

      {/* Main Photo Frame Container */}
      <div className="relative z-10 w-full aspect-[4/5] max-w-[420px] rounded-[2.5rem] p-3 glass-card border border-blue-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.6)] group hover:border-blue-500/60 transition-all duration-500 transform hover:-translate-y-1.5">
        
        {/* Decorative Corner Accents */}
        <div className="absolute top-4 left-4 w-3 h-3 border-t-2 border-l-2 border-blue-400/80 rounded-tl z-20 pointer-events-none" />
        <div className="absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-blue-400/80 rounded-tr z-20 pointer-events-none" />
        <div className="absolute bottom-4 left-4 w-3 h-3 border-b-2 border-l-2 border-blue-400/80 rounded-bl z-20 pointer-events-none" />
        <div className="absolute bottom-4 right-4 w-3 h-3 border-b-2 border-r-2 border-blue-400/80 rounded-br z-20 pointer-events-none" />

        {/* Profile Image Wrapper */}
        <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-slate-950 border border-white/10">
          <img
            src="/mahek.jpeg"
            alt={personalInfo.name}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 filter saturate-[1.05] contrast-[1.02]"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />

          {/* SVG Fallback Avatar */}
          <div className="hidden absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-[#080a0f] flex-col items-center justify-center p-6 text-center">
            <div className="w-24 h-24 rounded-full bg-blue-500/10 border-2 border-blue-500/30 flex items-center justify-center text-blue-400 mb-4">
              <Sparkles className="w-10 h-10 animate-pulse" />
            </div>
            <span className="text-xl font-bold text-white tracking-wide">{personalInfo.name}</span>
            <span className="text-xs font-mono text-blue-400 mt-1">{personalInfo.role}</span>
          </div>

          {/* Subtle Dark Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080a0f] via-transparent to-transparent opacity-60 pointer-events-none" />
        </div>

      </div>
    </div>
  );
}
