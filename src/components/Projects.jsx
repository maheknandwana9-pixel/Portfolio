import React, { useState } from 'react';
import { ArrowRight, BarChart2, PieChart, TrendingUp, ExternalLink } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const { projects } = portfolioData;

  // Custom visual previews for each project
  const renderDashboardPreview = (id) => {
    if (id === 'hr-attrition') {
      return (
        <div className="w-full h-48 bg-slate-950 p-4 rounded-xl border border-white/5 relative overflow-hidden flex flex-col justify-between group-hover:border-blue-500/30 transition-colors">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span className="text-blue-400 font-semibold flex items-center gap-1">
              <PieChart className="w-3 h-3" /> HR ATTRITION REPORT
            </span>
            <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded">Risk High</span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-2">
            <div className="bg-slate-900/80 p-2 rounded-lg border border-white/5">
              <span className="text-[9px] text-slate-500 block">Total Staff</span>
              <span className="text-sm font-bold text-white">1,470</span>
            </div>
            <div className="bg-slate-900/80 p-2 rounded-lg border border-white/5">
              <span className="text-[9px] text-slate-500 block">Attrition</span>
              <span className="text-sm font-bold text-rose-400">16.1%</span>
            </div>
            <div className="bg-slate-900/80 p-2 rounded-lg border border-white/5">
              <span className="text-[9px] text-slate-500 block">Avg Tenure</span>
              <span className="text-sm font-bold text-blue-400">4.2 Yrs</span>
            </div>
          </div>

          {/* Bar Visualizer */}
          <div className="space-y-1.5 pt-1 border-t border-white/5">
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>Overtime Turnover</span>
              <span className="text-slate-200">54%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-rose-500 w-[54%]" />
            </div>
          </div>
        </div>
      );
    }

    if (id === 'mobile-sales') {
      return (
        <div className="w-full h-48 bg-slate-950 p-4 rounded-xl border border-white/5 relative overflow-hidden flex flex-col justify-between group-hover:border-purple-500/30 transition-colors">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span className="text-purple-400 font-semibold flex items-center gap-1">
              <BarChart2 className="w-3 h-3" /> POWER BI MOBILE RETAIL
            </span>
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">+34.2% YoY</span>
          </div>

          <div className="flex items-end justify-between h-20 px-2 pt-2 gap-2 bg-slate-900/40 rounded-lg">
            {[
              { label: 'Brand A', h: '85%', val: '$1.4M', color: 'from-purple-500 to-indigo-500' },
              { label: 'Brand B', h: '60%', val: '$980K', color: 'from-blue-500 to-cyan-500' },
              { label: 'Brand C', h: '45%', val: '$740K', color: 'from-cyan-500 to-teal-500' },
              { label: 'Brand D', h: '70%', val: '$1.1M', color: 'from-indigo-500 to-purple-500' },
            ].map((b, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[8px] font-mono text-slate-400">{b.val}</span>
                <div className={`w-full bg-gradient-to-t ${b.color} rounded-t`} style={{ height: b.h }} />
                <span className="text-[8px] font-mono text-slate-400">{b.label}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 font-mono">
            <span>CSAT Rating: <strong className="text-amber-400">4.6/5.0</strong></span>
            <span>Channel: <strong>58% Online</strong></span>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full h-48 bg-slate-950 p-4 rounded-xl border border-white/5 relative overflow-hidden flex flex-col justify-between group-hover:border-cyan-500/30 transition-colors">
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span className="text-cyan-400 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> EXCEL SALES TRACKER
          </span>
          <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded">94.8% Target</span>
        </div>

        <div className="space-y-2 my-2">
          {[
            { rep: 'Executive Alpha', pct: '112%', color: 'from-cyan-500 to-blue-500' },
            { rep: 'Executive Beta', pct: '96%', color: 'from-blue-500 to-indigo-500' },
            { rep: 'Executive Gamma', pct: '88%', color: 'from-purple-500 to-pink-500' },
          ].map((rep, idx) => (
            <div key={idx} className="bg-slate-900/60 p-2 rounded-lg border border-white/5 space-y-1">
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-300">
                <span>{rep.rep}</span>
                <span className="text-cyan-300 font-bold">{rep.pct}</span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className={`h-full bg-gradient-to-r ${rep.color}`} style={{ width: rep.pct }} />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
          <span>Q3 Closed Revenue: <strong className="text-white">$890K</strong></span>
          <span className="text-emerald-400">+12.3% MoM</span>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Tag */}
        <div className="flex items-center space-x-2 text-blue-400 font-mono text-xs tracking-widest uppercase font-semibold mb-2">
          <span>03</span>
          <span>—</span>
          <span>PROJECTS</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              What I Build
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-lg">
              Featured end-to-end data analytics case studies, Power BI dashboards, and custom business intelligence models.
            </p>
          </div>
        </div>

        {/* 3 Featured Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group glass-card rounded-2xl p-5 border border-white/10 glass-card-hover flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                {/* Visual Dashboard Preview */}
                <div className="mb-5 overflow-hidden rounded-xl">
                  {renderDashboardPreview(project.id)}
                </div>

                {/* Subtitle & Title */}
                <span className="text-[11px] font-mono text-blue-400 font-semibold tracking-wider uppercase block mb-1">
                  {project.category}
                </span>

                <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors mb-2">
                  {project.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-mono text-slate-300 bg-slate-800/80 px-2.5 py-1 rounded-md border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Actions */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 group-hover:translate-x-0.5 transition-all shrink-0"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="group/gh inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg glass-card text-xs font-semibold text-slate-300 hover:text-white border border-white/10 hover:border-blue-500/40 hover:bg-blue-500/10 transition-all shadow-sm"
                  >
                    <GithubIcon className="w-3.5 h-3.5 text-slate-400 group-hover/gh:text-white transition-colors" />
                    <span>View on GitHub</span>
                    <ExternalLink className="w-3 h-3 text-slate-500 group-hover/gh:text-blue-400 transition-colors" />
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Case Study Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
