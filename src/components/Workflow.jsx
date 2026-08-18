import React from 'react';
import {
  DownloadCloud,
  Filter,
  Database,
  LineChart,
  LayoutDashboard,
  Lightbulb,
  ArrowRight,
  ArrowDown
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  DownloadCloud,
  Filter,
  Database,
  LineChart,
  LayoutDashboard,
  Lightbulb
};

export default function Workflow() {
  const { workflow } = portfolioData;

  return (
    <section id="workflow" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Tag */}
        <div className="flex items-center space-x-2 text-blue-400 font-mono text-xs tracking-widest uppercase font-semibold mb-2">
          <span>04</span>
          <span>—</span>
          <span>WORKFLOW</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              My Analysis Process
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-lg">
              A structured, repeatable analytical framework for transforming raw business data into strategic decisions.
            </p>
          </div>
        </div>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:grid grid-cols-6 gap-4 relative">
          
          {/* Subtle connecting horizontal line behind icons */}
          <div className="absolute top-[42px] left-12 right-12 h-[2px] bg-gradient-to-r from-blue-500/20 via-purple-500/40 to-cyan-500/20 z-0" />

          {workflow.map((stepItem, index) => {
            const IconComponent = iconMap[stepItem.icon] || Lightbulb;
            return (
              <div
                key={index}
                className="group relative z-10 flex flex-col items-start"
              >
                {/* Step Circular Icon */}
                <div className="w-16 h-16 rounded-2xl glass-card border border-white/10 flex items-center justify-center text-blue-400 group-hover:text-cyan-300 group-hover:border-blue-500/50 group-hover:bg-blue-500/10 transition-all duration-300 shadow-lg mb-4">
                  <IconComponent className="w-6 h-6" />
                </div>

                {/* Step Metadata */}
                <span className="text-xs font-mono text-blue-400 font-semibold mb-1">
                  {stepItem.step}
                </span>

                <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors mb-0.5">
                  {stepItem.title}
                </h3>

                <span className="text-[11px] font-mono text-slate-400 block mb-2">
                  {stepItem.subtitle}
                </span>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {stepItem.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="lg:hidden space-y-6 relative pl-6 border-l border-blue-500/30 ml-3">
          {workflow.map((stepItem, index) => {
            const IconComponent = iconMap[stepItem.icon] || Lightbulb;
            return (
              <div key={index} className="relative group">
                {/* Connector Dot */}
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-900 border-2 border-blue-500 group-hover:bg-blue-400 transition-colors" />

                <div className="glass-card rounded-xl p-4 border border-white/10 space-y-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-blue-400 font-semibold block">
                        {stepItem.step} • {stepItem.subtitle}
                      </span>
                      <h3 className="text-base font-bold text-white">
                        {stepItem.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed pt-1">
                    {stepItem.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
