import React from 'react';
import { Briefcase, Award, CheckCircle2, Calendar, MapPin, ExternalLink, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ExperienceCertifications() {
  const { experience, certifications } = portfolioData;

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Column 1: Experience */}
          <div id="experience" className="space-y-6">
            
            {/* Header Tag */}
            <div className="flex items-center space-x-2 text-blue-400 font-mono text-xs tracking-widest uppercase font-semibold mb-2">
              <span>05</span>
              <span>—</span>
              <span>EXPERIENCE</span>
            </div>

            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-6">
              Experience
            </h2>

            <div className="space-y-6">
              {experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 border border-white/10 glass-card-hover relative overflow-hidden space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {exp.title}
                        </h3>
                        <span className="text-xs font-mono text-blue-400 font-semibold">
                          {exp.company}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 bg-slate-900/60 px-3 py-1 rounded-md border border-white/5 self-start sm:self-auto">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Highlights Bullet List */}
                  <ul className="space-y-2 pt-2 border-t border-white/10">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Certifications */}
          <div id="certifications" className="space-y-6">
            
            {/* Header Tag */}
            <div className="flex items-center space-x-2 text-purple-400 font-mono text-xs tracking-widest uppercase font-semibold mb-2">
              <span>06</span>
              <span>—</span>
              <span>CERTIFICATIONS</span>
            </div>

            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-6">
              Certifications
            </h2>

            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-5 border border-white/10 glass-card-hover flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-4">
                    {/* Badge Icon */}
                    <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 group-hover:scale-105 transition-transform">
                      <Award className="w-5 h-5" />
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors">
                        {cert.title}
                      </h3>
                      <div className="flex items-center space-x-2 text-xs text-slate-400 mt-0.5">
                        <span className="font-semibold text-slate-300">{cert.issuer}</span>
                        <span>•</span>
                        <span className="font-mono">{cert.date}</span>
                      </div>

                      {/* Skill tags */}
                      <div className="flex flex-wrap gap-1 mt-2">
                        {cert.skills.map((s, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
