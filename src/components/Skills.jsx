import React, { useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip
} from 'recharts';
import {
  PieChart as VizIcon,
  Filter,
  Search,
  Database,
  CheckCircle2,
  Sparkles,
  Layers
} from 'lucide-react';

export default function Skills() {
  const [selectedTool, setSelectedTool] = useState(null);
  const [hoveredTool, setHoveredTool] = useState(null);

  // Left 2x2 Analytics Skills Cards Data (No numeric stats)
  const analyticsSkills = [
    {
      id: 'viz',
      title: 'Data Visualization',
      icon: VizIcon,
      description: 'Creating intuitive charts, interactive dashboards, and executive reports to communicate analytical insights clearly.',
      accent: 'from-blue-500/20 to-cyan-500/20',
      iconColor: 'text-blue-400',
    },
    {
      id: 'cleaning',
      title: 'Data Cleaning',
      icon: Filter,
      description: 'Transforming raw datasets, handling missing values, deduplicating records, and structuring data for analysis.',
      accent: 'from-cyan-500/20 to-teal-500/20',
      iconColor: 'text-cyan-400',
    },
    {
      id: 'analysis',
      title: 'Data Analysis',
      icon: Search,
      description: 'Performing exploratory analysis, identifying trends, uncovering statistical anomalies, and extracting actionable insights.',
      accent: 'from-purple-500/20 to-indigo-500/20',
      iconColor: 'text-purple-400',
    },
    {
      id: 'modeling',
      title: 'Data Modeling',
      icon: Database,
      description: 'Designing relational schemas, building Star Schemas, establishing entity relationships, and structuring DAX metrics.',
      accent: 'from-indigo-500/20 to-blue-500/20',
      iconColor: 'text-indigo-400',
    },
  ];

  // Right Side - 5 Core Tools Distribution Data ONLY
  const toolsData = [
    { name: 'Power BI', value: 35, color: '#3b82f6', category: 'Primary BI & Dashboards' },
    { name: 'SQL', value: 25, color: '#06b6d4', category: 'Database & Relational Queries' },
    { name: 'Excel', value: 20, color: '#10b981', category: 'Advanced Spreadsheets & Pivot Tables' },
    { name: 'Python', value: 12, color: '#8b5cf6', category: 'Data Analysis & Pipelines' },
    { name: 'Git & GitHub', value: 8, color: '#6366f1', category: 'Version Control & Collaboration' },
  ];

  const activeToolInfo = hoveredTool || selectedTool || toolsData[0];

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Tag */}
        <div className="flex items-center space-x-2 text-blue-400 font-mono text-xs tracking-widest uppercase font-semibold mb-2">
          <span>02</span>
          <span>—</span>
          <span>SKILLS</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              My Data Stack
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-lg">
              Interactive analytics dashboard showcasing my core data skills and tools.
            </p>
          </div>
        </div>

        {/* Dashboard Container: Left 2x2 Grid + Right Interactive Donut Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT SIDE: ANALYTICS SKILLS (2 x 2 Grid of 4 Cards) */}
          <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
            <div className="flex items-center space-x-2 pb-2 border-b border-white/10">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="font-mono text-xs font-semibold text-slate-300 uppercase tracking-wider">
                CORE ANALYTICS COMPETENCIES
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {analyticsSkills.map((skill) => {
                const IconComp = skill.icon;
                return (
                  <div
                    key={skill.id}
                    className="group glass-card rounded-2xl p-5 border border-white/10 glass-card-hover relative overflow-hidden flex flex-col justify-between"
                  >
                    {/* Top Accent Gradient Line */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent group-hover:via-cyan-400 transition-all" />

                    <div>
                      {/* Icon */}
                      <div className="w-10 h-10 rounded-xl bg-slate-900/90 border border-white/10 flex items-center justify-center mb-3 group-hover:scale-105 group-hover:border-blue-400/40 transition-all duration-300">
                        <IconComp className={`w-5 h-5 ${skill.iconColor}`} />
                      </div>

                      {/* Large Skill Title */}
                      <h3 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors mb-2">
                        {skill.title}
                      </h3>

                      {/* Short Description */}
                      <p className="text-xs text-slate-300 leading-relaxed font-normal">
                        {skill.description}
                      </p>
                    </div>

                    {/* Small Accent Line at Bottom */}
                    <div className="mt-4 pt-3 border-t border-white/5 flex items-center text-[11px] font-mono text-slate-400 group-hover:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 mr-1.5 shrink-0" />
                      <span>Applied Competency</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE: TOOLS DISTRIBUTION (Interactive Donut Chart with 5 Tools) */}
          <div className="lg:col-span-6 glass-card rounded-2xl p-6 border border-white/10 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-blue-500/30 transition-colors">
            
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="font-mono text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  TOOLS DISTRIBUTION
                </span>
              </div>
              <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 font-semibold">
                INTERACTIVE
              </span>
            </div>

            {/* Interactive Recharts Donut Chart */}
            <div className="h-64 w-full relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={toolsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={5}
                    dataKey="value"
                    onMouseEnter={(data) => setHoveredTool(data)}
                    onMouseLeave={() => setHoveredTool(null)}
                    onClick={(data) => setSelectedTool(data)}
                  >
                    {toolsData.map((entry, index) => {
                      const isSelected = (selectedTool?.name === entry.name) || (hoveredTool?.name === entry.name);
                      return (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.color}
                          stroke="rgba(8, 10, 15, 0.8)"
                          strokeWidth={2}
                          opacity={isSelected ? 1 : 0.85}
                          className="transition-all duration-300 cursor-pointer hover:scale-105"
                          style={{
                            filter: isSelected ? `drop-shadow(0 0 8px ${entry.color}80)` : 'none'
                          }}
                        />
                      );
                    })}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="glass-card p-2.5 rounded-lg border border-blue-500/40 text-xs shadow-xl font-mono">
                            <div className="font-bold text-white mb-0.5">{data.name}</div>
                            <div className="text-blue-400 font-bold">{data.value}% Distribution</div>
                            <div className="text-slate-400 text-[10px]">{data.category}</div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              {/* Dynamic Center Area displaying Hovered / Selected Tool Details */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
                <span className="text-lg sm:text-xl font-extrabold text-white font-mono tracking-tight truncate max-w-[130px]">
                  {activeToolInfo.name}
                </span>
                <span className="text-xs font-bold text-blue-400 font-mono mt-0.5">
                  {activeToolInfo.value}% Distribution
                </span>
              </div>
            </div>

            {/* 5-Tool Matching Legend below Chart */}
            <div className="pt-4 border-t border-white/10">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-2">
                Core Toolset (Click or Hover segment to inspect)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
                {toolsData.map((tool, idx) => {
                  const isActive = activeToolInfo.name === tool.name;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedTool(tool)}
                      onMouseEnter={() => setHoveredTool(tool)}
                      onMouseLeave={() => setHoveredTool(null)}
                      className={`flex items-center space-x-2 p-2 rounded-xl border transition-all text-left ${
                        isActive
                          ? 'bg-blue-500/10 border-blue-500/40 text-white shadow-sm'
                          : 'glass-card border-white/5 text-slate-300 hover:border-white/20'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: tool.color }}
                      />
                      <span className="truncate text-[11px] font-semibold">{tool.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
