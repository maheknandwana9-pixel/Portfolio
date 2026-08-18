import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { TrendingUp, ArrowUpRight, Activity, Filter, RefreshCw, BarChart2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import AnimatedCounter from './AnimatedCounter';

export default function AnalyticsDashboardCard() {
  const [activeMetric, setActiveMetric] = useState('insights');
  const { stats, monthlyAnalytics } = portfolioData;

  const kpis = [
    { label: 'Projects', value: stats.projects, color: 'from-blue-500 to-indigo-500', icon: BarChart2 },
    { label: 'Dashboards', value: stats.dashboards, color: 'from-purple-500 to-pink-500', icon: Activity },
    { label: 'Skills', value: stats.skills, color: 'from-cyan-500 to-teal-500', icon: Filter },
    { label: 'Certifications', value: stats.certifications, color: 'from-emerald-500 to-green-500', icon: TrendingUp }
  ];

  return (
    <div className="w-full glass-card rounded-2xl p-5 md:p-6 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-blue-500/30">
      
      {/* Top Header Row */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
        <div className="flex items-center space-x-2.5">
          <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
          <span className="font-mono text-xs md:text-sm font-semibold tracking-wider text-slate-200 uppercase flex items-center gap-1.5">
            ANALYTICS OVERVIEW
            <ArrowUpRight className="w-4 h-4 text-blue-400" />
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-[11px] font-mono text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-md border border-white/5 flex items-center gap-1">
            <RefreshCw className="w-3 h-3 animate-spin text-slate-400" style={{ animationDuration: '8s' }} />
            LIVE DATA
          </span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {kpis.map((kpi, idx) => {
          const IconComponent = kpi.icon;
          return (
            <div
              key={idx}
              className="glass-card rounded-xl p-3.5 border border-white/5 hover:border-blue-500/30 transition-all duration-200 group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-400 font-medium">{kpi.label}</span>
                <IconComponent className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400 transition-colors" />
              </div>
              <div className="text-xl md:text-2xl font-bold text-white tracking-tight">
                <AnimatedCounter targetValue={kpi.value} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Insights Chart Block */}
      <div className="glass-card rounded-xl p-4 border border-white/5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Insights Overview</span>
            <div className="flex items-baseline space-x-2 mt-0.5">
              <span className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                <AnimatedCounter targetValue={stats.insightsCount} />
              </span>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-0.5">
                <TrendingUp className="w-3 h-3" />
                {stats.growthRate}
              </span>
              <span className="text-[11px] text-slate-400 hidden md:inline">vs last quarter</span>
            </div>
          </div>

          <div className="flex items-center space-x-1.5 self-start sm:self-auto bg-slate-950/60 p-1 rounded-lg border border-white/5 text-xs font-medium">
            <button
              onClick={() => setActiveMetric('insights')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                activeMetric === 'insights'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Insights
            </button>
            <button
              onClick={() => setActiveMetric('value')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                activeMetric === 'value'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Volume
            </button>
          </div>
        </div>

        {/* Recharts Area Chart */}
        <div className="h-48 md:h-56 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyAnalytics} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="areaColorInsights" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="areaColorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis
                dataKey="month"
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="glass-card p-3 rounded-lg border border-blue-500/30 text-xs shadow-xl">
                        <div className="font-mono text-blue-400 font-semibold mb-1">{data.month} Analytics</div>
                        <div className="text-slate-200">
                          Insights: <span className="font-bold text-white">{data.insights}</span>
                        </div>
                        <div className="text-slate-400 text-[11px]">
                          Accuracy: <span className="text-emerald-400 font-semibold">{data.accuracy}%</span>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey={activeMetric}
                stroke={activeMetric === 'insights' ? '#3b82f6' : '#8b5cf6'}
                strokeWidth={2.5}
                fillOpacity={1}
                fill={activeMetric === 'insights' ? 'url(#areaColorInsights)' : 'url(#areaColorValue)'}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
