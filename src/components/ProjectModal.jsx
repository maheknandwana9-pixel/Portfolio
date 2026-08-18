import React from 'react';
import { X, ExternalLink, CheckCircle, Lightbulb, AlertTriangle, Layers } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const { caseStudy } = project;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="glass-card rounded-2xl border border-blue-500/30 max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl relative space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 rounded-xl glass-card text-slate-400 hover:text-white border border-white/10 hover:border-blue-500/40 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-blue-400 uppercase tracking-wider mb-1">
            <span>{project.category}</span>
            <span>•</span>
            <span>Case Study</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-white">
            {project.title}
          </h3>
          <p className="text-sm text-slate-400 font-medium mt-1">
            {project.subtitle}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 pt-1 border-t border-white/10">
          {project.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="text-xs font-mono text-blue-300 bg-blue-500/10 px-3 py-1 rounded-lg border border-blue-500/20"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Key Metrics Grid */}
        {project.metrics && (
          <div className="grid grid-cols-3 gap-3 p-4 rounded-xl glass-card border border-white/5">
            {project.metrics.map((m, i) => (
              <div key={i} className="text-center">
                <span className="text-[11px] text-slate-400 font-mono block">{m.label}</span>
                <span className="text-base sm:text-lg font-bold text-white mt-0.5 block">{m.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Case Study Sections */}
        {caseStudy && (
          <div className="space-y-5 text-sm text-slate-300">
            
            {/* Problem Statement */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono text-rose-400 uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                <AlertTriangle className="w-4 h-4" />
                Problem Statement
              </h4>
              <p className="text-slate-300 leading-relaxed bg-slate-900/60 p-3.5 rounded-xl border border-rose-500/20">
                {caseStudy.problem}
              </p>
            </div>

            {/* Analytical Approach */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono text-blue-400 uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                <Layers className="w-4 h-4" />
                Analytical Methodology
              </h4>
              <p className="text-slate-300 leading-relaxed bg-slate-900/60 p-3.5 rounded-xl border border-blue-500/20">
                {caseStudy.approach}
              </p>
            </div>

            {/* Key Insights */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                <Lightbulb className="w-4 h-4" />
                Key Data Insights
              </h4>
              <ul className="space-y-2">
                {caseStudy.keyInsights.map((insight, idx) => (
                  <li key={idx} className="flex items-start space-x-2 bg-slate-900/60 p-3 rounded-xl border border-emerald-500/20">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Business Impact */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-blue-900/30 to-indigo-900/30 border border-blue-500/30">
              <span className="text-xs font-mono text-blue-300 uppercase tracking-wider block font-semibold mb-1">
                Business Impact & Deliverable
              </span>
              <p className="text-slate-200 font-medium">
                {caseStudy.impact}
              </p>
            </div>

          </div>
        )}

        {/* Modal Actions */}
        <div className="flex items-center justify-end space-x-3 pt-4 border-t border-white/10">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} GitHub repository in a new tab`}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl glass-card text-slate-200 hover:text-white border border-white/10 hover:border-blue-500/40 text-xs font-semibold transition-colors"
            >
              <GithubIcon className="w-4 h-4 text-slate-400" />
              <span>View Repository</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </a>
          )}
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
          >
            Close Summary
          </button>
        </div>

      </div>
    </div>
  );
}
