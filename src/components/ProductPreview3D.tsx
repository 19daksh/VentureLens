import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from 'recharts';
import { ArrowRight, ShieldCheck, TrendingUp, Users, AlertTriangle } from 'lucide-react';
import { AnimatedMetricNumber } from './AnimatedMetricNumber';
import { useTheme } from '../context/ThemeContext';
import { PlainStatusBadge, TermTooltip } from './PlainEnglishHelp';

type PreviewTab = 'overview' | 'market' | 'competitors' | 'financials';

const REVENUE_DATA = [
  { quarter: 'Q1', revenue: 42 },
  { quarter: 'Q2', revenue: 118 },
  { quarter: 'Q3', revenue: 264 },
  { quarter: 'Q4', revenue: 480 },
  { quarter: 'Y2 Q2', revenue: 1120 },
  { quarter: 'Y2 Q4', revenue: 2150 },
  { quarter: 'Y3 Q2', revenue: 3180 },
  { quarter: 'Y3 Q4', revenue: 4240 },
];

const RADAR_DATA = [
  { metric: 'Demand', score: 91 },
  { metric: 'Market', score: 94 },
  { metric: 'Hard to Copy', score: 84 },
  { metric: 'Profitability', score: 86 },
  { metric: 'Easy to Build', score: 89 },
  { metric: 'Timing', score: 82 },
];

const COMPETITORS = [
  {
    name: 'Local Food Groups',
    focus: 'Social Media Posts',
    strength: 'Free and already popular',
    gap: 'Hard to browse menus or pay safely',
    threat: 'Moderate',
  },
  {
    name: 'Big Delivery Apps',
    focus: 'Chain Restaurants',
    strength: 'Fast delivery drivers',
    gap: 'High fees; rarely feature home cooks',
    threat: 'High',
  },
  {
    name: 'Word of Mouth',
    focus: 'Friends & Neighbors',
    strength: 'High personal trust',
    gap: 'Only reaches a tiny group of people',
    threat: 'Low',
  },
];

export const ProductPreview3D: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PreviewTab>('overview');
  const { isDark } = useTheme();

  const gridStroke = isDark ? 'rgba(148,163,184,0.16)' : 'rgba(105,101,121,0.18)';
  const axisTick = isDark ? '#cbd5e1' : '#696579';
  const radarStroke = isDark ? '#38bdf8' : '#5141D9';
  const radarFill = isDark ? '#7c3aed' : '#6757E8';

  return (
    <div className="vl-perspective">
      <div className="relative rounded-3xl vl-glass overflow-hidden transition-transform duration-500 ease-out">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#DCD8E8] dark:border-white/10 bg-[#EFEDF2] dark:bg-[#070c22]/80">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-indigo-700 dark:text-cyan-300">Example Report</span>
              <span aria-hidden="true">·</span>
              <span>Sample Data</span>
              <span aria-hidden="true">·</span>
              <span>Neighborhood Marketplace</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5 truncate font-['Space_Grotesk',sans-serif]">
              HomePlate — Connecting Local Home Cooks With Neighbors
            </h3>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-left sm:text-right">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Idea Score</p>
              <p className="text-2xl font-bold font-mono text-slate-900 dark:text-white tabular-nums leading-none mt-0.5">
                <AnimatedMetricNumber value={87} suffix="/100" />
              </p>
            </div>
            <PlainStatusBadge score={87} />
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="px-5 sm:px-7 pt-4 flex items-center gap-2 overflow-x-auto border-b border-slate-200/80 dark:border-white/10 pb-3">
          {(
            [
              { id: 'overview', label: 'Simple Overview' },
              { id: 'market', label: 'Market Size' },
              { id: 'competitors', label: 'Competitors' },
              { id: 'financials', label: 'Money Estimates' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white dark:bg-violet-500/30 dark:text-white border border-indigo-600 dark:border-violet-400/50'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5 border border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Key Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-slate-200/80 dark:border-white/10">
          <div className="p-5 sm:px-7 border-r border-b lg:border-b-0 border-slate-200/80 dark:border-white/10">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <TrendingUp className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
              <TermTooltip term="TAM" label="Total Market" />
            </div>
            <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-1.5">
              $12.4B
            </p>
            <p className="text-xs text-sky-700 dark:text-cyan-300/90 mt-1">Steady yearly growth</p>
          </div>

          <div className="p-5 sm:px-7 lg:border-r border-b lg:border-b-0 border-slate-200/80 dark:border-white/10">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Users className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
              <span>Competition</span>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1.5">Moderate</p>
            <p className="text-xs text-purple-700 dark:text-purple-300/90 mt-1">Room for local trust</p>
          </div>

          <div className="p-5 sm:px-7 border-r border-slate-200/80 dark:border-white/10">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Income Potential</span>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-1.5">
              $4.2M
            </p>
            <p className="text-xs text-emerald-700 dark:text-emerald-300/90 mt-1">Sample Year 3 estimate</p>
          </div>

          <div className="p-5 sm:px-7">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>Main Risks</span>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1.5">Low–Med</p>
            <p className="text-xs text-amber-700 dark:text-amber-300/90 mt-1">Food safety rules to check</p>
          </div>
        </div>

        {/* Dynamic Visualization Body */}
        <div className="p-5 sm:p-7">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 h-[260px]">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Strengths Across 6 Areas (Sample)
                </p>
                <ResponsiveContainer width="100%" height="90%">
                  <RadarChart data={RADAR_DATA} outerRadius="70%">
                    <PolarGrid stroke={gridStroke} />
                    <PolarAngleAxis
                      dataKey="metric"
                      tick={{ fill: axisTick, fontSize: 12 }}
                    />
                    <Radar
                      name="Score"
                      dataKey="score"
                      stroke={radarStroke}
                      strokeWidth={2}
                      fill={radarFill}
                      fillOpacity={0.32}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="lg:col-span-7 h-[260px]">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Example Yearly Income Growth ($K)
                </p>
                <ResponsiveContainer width="100%" height="90%">
                  <AreaChart data={REVENUE_DATA} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
                    <defs>
                      <linearGradient id="vlPreviewGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={isDark ? '#8b5cf6' : '#6366f1'} stopOpacity={0.4} />
                        <stop offset="100%" stopColor={isDark ? '#06b6d4' : '#c4b5fd'} stopOpacity={0.04} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                    <XAxis dataKey="quarter" tick={{ fill: axisTick, fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: axisTick, fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isDark ? '#090e24' : '#F7F6F8',
                        borderColor: isDark ? 'rgba(139,92,246,0.4)' : '#DCD8E8',
                        borderRadius: '12px',
                        fontSize: '12px',
                        color: isDark ? '#f8fafc' : '#252238',
                      }}
                      formatter={(val: any) => [`$${val}K yearly income`, 'Sample Estimate']}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke={radarStroke}
                      strokeWidth={2.5}
                      fill="url(#vlPreviewGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeTab === 'market' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  term: 'TAM',
                  label: 'Total Market Opportunity',
                  value: '$12.4B',
                  desc: 'Everyone spending money on local takeaway and homemade meals across the country.',
                  accent: 'text-slate-900 dark:text-white',
                },
                {
                  term: 'SAM',
                  label: 'Market You Can Actually Serve',
                  value: '$2.1B',
                  desc: 'Busy families and students in mid-to-large cities who enjoy home-cooked meals.',
                  accent: 'text-indigo-700 dark:text-violet-300',
                },
                {
                  term: 'SOM',
                  label: 'Your Realistic Market Share',
                  value: '$18M',
                  desc: 'Customers you could realistically win starting in 3–5 friendly neighborhoods.',
                  accent: 'text-sky-700 dark:text-cyan-300',
                },
              ].map((item) => (
                <div
                  key={item.term}
                  className="p-5 rounded-2xl bg-slate-50/90 dark:bg-[#070c22]/70 border border-slate-200/80 dark:border-white/10"
                >
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    <TermTooltip term={item.term} label={item.label} />
                  </p>
                  <p className={`text-2xl font-bold font-mono tabular-nums mt-2 ${item.accent}`}>
                    {item.value}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300/90 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'competitors' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-white/10">
                    <th className="py-3 pr-4 font-medium">Existing Option</th>
                    <th className="py-3 px-4 font-medium">What They Do</th>
                    <th className="py-3 px-4 font-medium">What They Do Well</th>
                    <th className="py-3 px-4 font-medium">Where You Can Stand Out</th>
                    <th className="py-3 pl-4 font-medium">Competition Level</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-white/5 text-slate-700 dark:text-slate-200">
                  {COMPETITORS.map((c) => (
                    <tr key={c.name} className="hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors">
                      <td className="py-3.5 pr-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">{c.name}</td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">{c.focus}</td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">{c.strength}</td>
                      <td className="py-3.5 px-4 text-indigo-700 dark:text-cyan-200">{c.gap}</td>
                      <td className="py-3.5 pl-4 text-xs font-medium text-purple-700 dark:text-purple-300 whitespace-nowrap">{c.threat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'financials' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-[#070c22]/70 border border-slate-200/80 dark:border-white/10">
                <p className="text-xs text-slate-600 dark:text-slate-400">Typical Order Fee</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-2">12%</p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">Small service fee kept from each meal ordered.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-[#070c22]/70 border border-slate-200/80 dark:border-white/10">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  <TermTooltip term="LTV" label="Customer Value vs. Cost" />
                </p>
                <p className="text-2xl font-bold font-mono tabular-nums text-indigo-700 dark:text-cyan-300 mt-2">4.5× back</p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">Earn back marketing costs within a few months.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-[#070c22]/70 border border-slate-200/80 dark:border-white/10">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  <TermTooltip term="Margin" label="Money Kept Per Dollar" />
                </p>
                <p className="text-2xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-300 mt-2">68¢</p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">Left over after payment fees and support costs.</p>
              </div>
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              This is an example using sample numbers to show what your report looks like. AI scores are helpful guidance and do not guarantee success.
            </p>
            <Link
              to="/new-analysis"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] vl-btn-primary text-white px-5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0"
            >
              <span>Check My Own Idea</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
