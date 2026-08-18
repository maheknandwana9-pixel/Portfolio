import React, { useState } from 'react';
import { Mail, ArrowRight, Copy, Check, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { personalInfo } = portfolioData;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    
    // Trigger festive analytics confetti celebration
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#3b82f6', '#8b5cf6', '#06b6d4']
    });

    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Section Header Tag */}
        <div className="inline-flex items-center space-x-2 text-blue-400 font-mono text-xs tracking-widest uppercase font-semibold mb-3">
          <span>07</span>
          <span>—</span>
          <span>CONTACT</span>
        </div>

        <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Let's Connect
        </h2>

        <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          I'm open to Data Analyst opportunities, internships and interesting data projects.
        </p>

        {/* Action Buttons Box */}
        <div className="glass-card rounded-2xl p-8 sm:p-10 border border-white/10 shadow-2xl space-y-8 max-w-2xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400" />

          {/* Primary Action Button: Email Me */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`mailto:${personalInfo.email}`}
              className="group w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-base font-bold shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 transition-all duration-300 transform hover:-translate-y-0.5 border border-blue-400/30"
            >
              <Mail className="w-5 h-5" />
              <span>Email Me</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Quick Copy Email Button */}
            <button
              onClick={handleCopyEmail}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-4 rounded-xl glass-card text-slate-300 hover:text-white border border-white/10 hover:border-blue-500/40 text-sm font-semibold transition-all"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
              <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
            </button>
          </div>

          <div className="pt-6 border-t border-white/10">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-4">
              CONNECT ON SOCIAL PLATFORMS
            </span>

            {/* Social Links Grid */}
            <div className="flex items-center justify-center space-x-4">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="group flex items-center space-x-2.5 px-5 py-3 rounded-xl glass-card text-slate-300 hover:text-white border border-white/10 hover:border-blue-500/40 text-xs font-semibold transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <GithubIcon className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="group flex items-center space-x-2.5 px-5 py-3 rounded-xl glass-card text-slate-300 hover:text-white border border-white/10 hover:border-blue-500/40 text-xs font-semibold transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <LinkedinIcon className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
