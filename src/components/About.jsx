import React from 'react';
import { GraduationCap, MapPin, Mail, Sparkles, Code } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personalInfo } = portfolioData;

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Tag */}
        <div className="flex items-center space-x-2 text-blue-400 font-mono text-xs tracking-widest uppercase font-semibold mb-2">
          <span>01</span>
          <span>—</span>
          <span>ABOUT ME</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-10">
          Who I Am
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Professional Introduction Box */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Sparkles className="w-5 h-5" />
              </div>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {personalInfo.aboutBio}
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
              <div className="glass-card rounded-xl p-3.5 border border-white/5">
                <span className="text-xs font-mono text-slate-400 block mb-1">Focus Area</span>
                <span className="text-sm font-semibold text-white">Business Intelligence & EDA</span>
              </div>
              <div className="glass-card rounded-xl p-3.5 border border-white/5">
                <span className="text-xs font-mono text-slate-400 block mb-1">Methodology</span>
                <span className="text-sm font-semibold text-white">Data-Driven Problem Solving</span>
              </div>
            </div>
          </div>

          {/* Quick Info Card */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col justify-center space-y-6">
            <h3 className="text-xs font-mono tracking-widest uppercase text-slate-400 font-semibold border-b border-white/10 pb-3">
              PERSONAL METRICS
            </h3>

            <div className="space-y-5">
              
              {/* Education */}
              <div className="flex items-start space-x-4 group">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400 block">Education</span>
                  <span className="text-sm font-semibold text-white">{personalInfo.degree}</span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start space-x-4 group">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 group-hover:scale-105 transition-transform">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400 block">Location</span>
                  <span className="text-sm font-semibold text-white">{personalInfo.location}</span>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4 group">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-mono text-slate-400 block">Email</span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm font-semibold text-blue-400 hover:text-blue-300 truncate block transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
