import React, { useEffect, useState } from 'react';

export default function BackgroundCharts() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const moveX = (clientX - window.innerWidth / 2) * 0.025;
      const moveY = (clientY - window.innerHeight / 2) * 0.025;
      setMousePos({ x: moveX, y: moveY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      style={{
        transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0px)`,
        transition: 'transform 0.4s ease-out'
      }}
    >
      {/* Background Dot-Grid Matrix */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:48px_48px] opacity-[0.14]" />

      {/* Analytics Dashboard Floating Graphs Container */}
      <div className="absolute inset-0 opacity-[0.35] text-slate-300">
        
        {/* Graph 1: Top Right - Multi-Series Line & Area Chart */}
        <div
          className="absolute top-[10%] right-[4%] w-60 p-3.5 rounded-2xl glass-card border border-white/10 shadow-2xl hidden md:block"
          style={{ animation: 'floatChart1 14s ease-in-out infinite' }}
        >
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
              MONTHLY_TREND
            </span>
            <span className="text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">+24.8%</span>
          </div>
          <svg className="w-full h-16 overflow-visible" viewBox="0 0 200 50">
            <defs>
              <linearGradient id="grad-area-1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Area Fill */}
            <path
              d="M 0 40 Q 40 10, 80 30 T 160 15 T 200 25 L 200 50 L 0 50 Z"
              fill="url(#grad-area-1)"
            />
            {/* Line Path */}
            <path
              d="M 0 40 Q 40 10, 80 30 T 160 15 T 200 25"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
            />
            {/* Secondary Comparison Line */}
            <path
              d="M 0 45 Q 50 35, 100 20 T 200 35"
              fill="none"
              stroke="#06b6d4"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              opacity="0.7"
            />
          </svg>
        </div>

        {/* Graph 2: Top Left - Donut Chart & Metric Breakdown */}
        <div
          className="absolute top-[18%] left-[3%] w-52 p-3.5 rounded-2xl glass-card border border-white/10 shadow-2xl hidden lg:block"
          style={{ animation: 'floatChart2 16s ease-in-out infinite' }}
        >
          <div className="text-[10px] font-mono text-slate-400 mb-2">CATEGORY_SHARE</div>
          <div className="flex items-center space-x-3">
            {/* Donut SVG */}
            <div className="relative w-14 h-14 shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="3.5"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3.5"
                  strokeDasharray="72, 100"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="3.5"
                  strokeDasharray="22, 100"
                  strokeDashoffset="-72"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-[10px] font-mono font-bold text-white">
                72%
              </div>
            </div>
            <div className="space-y-1 text-[9px] font-mono text-slate-400">
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-sm bg-blue-500" />
                <span>Primary SQL</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-sm bg-cyan-400" />
                <span>Python EDA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Graph 3: Middle Left - Bar Chart & Distribution */}
        <div
          className="absolute top-[48%] left-[2%] w-56 p-3.5 rounded-2xl glass-card border border-white/10 shadow-2xl hidden lg:block"
          style={{ animation: 'floatChart3 18s ease-in-out infinite' }}
        >
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2">
            <span>MODEL_PERFORMANCE</span>
            <span className="text-blue-400 font-bold">96.4% ACC</span>
          </div>
          <div className="flex items-end justify-between h-14 gap-1.5 pt-1">
            {[
              { h: 45, c: 'from-slate-800 to-slate-700' },
              { h: 80, c: 'from-blue-600 to-cyan-400' },
              { h: 60, c: 'from-slate-800 to-blue-500/60' },
              { h: 95, c: 'from-blue-500 to-indigo-500' },
              { h: 50, c: 'from-slate-800 to-slate-700' },
              { h: 85, c: 'from-cyan-500 to-blue-400' }
            ].map((bar, i) => (
              <div
                key={i}
                className={`flex-1 bg-gradient-to-t ${bar.c} rounded-t`}
                style={{
                  height: `${bar.h}%`,
                  animation: `pulse ${2.5 + i * 0.4}s ease-in-out infinite`
                }}
              />
            ))}
          </div>
        </div>

        {/* Graph 4: Middle Right - Donut Chart Outline & Target Gauge */}
        <div
          className="absolute top-[42%] right-[3%] w-48 p-3.5 rounded-2xl glass-card border border-white/10 shadow-2xl hidden md:block"
          style={{ animation: 'floatChart4 15s ease-in-out infinite' }}
        >
          <div className="text-[10px] font-mono text-slate-400 mb-2">TARGET_COMPLETION</div>
          <div className="flex items-center justify-between">
            <div className="relative w-12 h-12">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="3.5"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="3.5"
                  strokeDasharray="88, 100"
                />
              </svg>
            </div>
            <div>
              <span className="text-lg font-bold text-white font-mono">88.4%</span>
              <span className="text-[9px] text-slate-400 font-mono block">KPI Met</span>
            </div>
          </div>
        </div>

        {/* Graph 5: Bottom Right - Horizontal Target Bar Stack */}
        <div
          className="absolute bottom-[18%] right-[6%] w-60 p-3.5 rounded-2xl glass-card border border-white/10 shadow-2xl hidden md:block"
          style={{ animation: 'floatChart5 17s ease-in-out infinite' }}
        >
          <div className="text-[10px] font-mono text-slate-400 mb-2">PIPELINE_EXECUTION</div>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-[9px] font-mono text-slate-400 mb-0.5">
                <span>SQL ETL Query</span>
                <span className="text-blue-400">12ms</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 w-[85%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[9px] font-mono text-slate-400 mb-0.5">
                <span>Python Cleansing</span>
                <span className="text-cyan-400">24ms</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-[65%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Graph 6: Bottom Left - Small Wave Graph */}
        <div
          className="absolute bottom-[12%] left-[6%] w-52 p-3.5 rounded-2xl glass-card border border-white/10 shadow-2xl hidden lg:block"
          style={{ animation: 'floatChart6 13s ease-in-out infinite' }}
        >
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
            <span>VARIANCE_SCORE</span>
            <span className="text-emerald-400">Low Risk</span>
          </div>
          <svg className="w-full h-12 overflow-visible" viewBox="0 0 150 40">
            <path
              d="M 0 25 Q 37.5 5, 75 25 T 150 25"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Floating Data Points & Analytics Metric Badges */}
        <div
          className="absolute top-[28%] right-[25%] glass-card px-3 py-1 rounded-full border border-blue-500/20 text-[10px] font-mono text-blue-300 shadow-lg hidden md:block"
          style={{ animation: 'floatChart2 12s ease-in-out infinite' }}
        >
          ⚡ INSIGHT_GEN: +120
        </div>

        <div
          className="absolute bottom-[35%] left-[22%] glass-card px-3 py-1 rounded-full border border-cyan-500/20 text-[10px] font-mono text-cyan-300 shadow-lg hidden md:block"
          style={{ animation: 'floatChart4 14s ease-in-out infinite' }}
        >
          📊 DAX_MEASURES: ACTIVE
        </div>

        {/* Ambient Dark Glow Spheres */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[160px] pointer-events-none" />

      </div>
    </div>
  );
}
