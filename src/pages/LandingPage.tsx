import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Target,
  Users,
  Rocket,
  CheckCircle2,
  Sparkles,
  DollarSign,
  ArrowRight,
  HelpCircle,
  ChevronDown,
  BarChart2,
  Compass,
  MessageSquareCode,
} from 'lucide-react';
import { ScoreBadge } from '../components/ScoreBadge';
import { Hero3DVisualization } from '../components/Hero3DVisualization';
import { TiltCard } from '../components/TiltCard';
import { ProcessFlow } from '../components/ProcessFlow';

export const LandingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'market' | 'competitors' | 'economics' | 'mvp'>('market');
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const categories = [
    {
      icon: Target,
      title: 'Problem & Demand',
      desc: 'Check whether customers need your solution.',
      highlight: 'Problem severity & friction',
    },
    {
      icon: TrendingUp,
      title: 'Market Sizing',
      desc: 'Estimate your target market with clear assumptions.',
      highlight: 'TAM, SAM & SOM estimates',
    },
    {
      icon: Users,
      title: 'Competitor Analysis',
      desc: 'Compare alternatives and identify market gaps.',
      highlight: 'Moats & market gaps',
    },
    {
      icon: DollarSign,
      title: 'Business Model',
      desc: 'Explore pricing, costs, and unit economics.',
      highlight: 'Pricing & margins',
    },
    {
      icon: BarChart2,
      title: 'Financial Projections',
      desc: 'Estimate revenue, expenses, and runway.',
      highlight: 'Runway & payback estimates',
    },
    {
      icon: Compass,
      title: 'Market Research',
      desc: 'Explore market trends and available evidence.',
      highlight: 'Market signals & trends',
    },
    {
      icon: MessageSquareCode,
      title: 'AI Advisor',
      desc: 'Get guidance based on your startup analysis.',
      highlight: 'Interactive voice & text advisor',
    },
    {
      icon: Rocket,
      title: 'MVP Roadmap',
      desc: 'Turn your idea into actionable next steps.',
      highlight: 'Actionable MVP scope',
    },
  ];

  const displayedCategories = showAllFeatures ? categories : categories.slice(0, 4);

  const faqs = [
    {
      q: 'How is VentureLens different from a chatbot?',
      a: 'VentureLens organizes startup evaluation into market, competition, business model, technical feasibility, and risk analysis.',
    },
    {
      q: 'Is my startup idea private?',
      a: 'Your saved data is protected by your account and database access policies.',
    },
    {
      q: 'Can I compare startup ideas?',
      a: 'Yes. Compare up to three saved analyses side by side.',
    },
    {
      q: 'Can I export a report?',
      a: 'Yes. Use the report page to review and print your analysis, where supported.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION WITH 3D INTELLIGENCE VISUALIZATION */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center">
            {/* Left Column: Headlines and Actions */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>AI Startup Due Diligence</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-tight font-['Space_Grotesk',sans-serif]">
                Validate Your Startup Idea Before You Build.
              </h1>

              <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Evaluate market demand, competition, business potential, and your next steps with AI.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Link
                  to="/new-analysis"
                  id="hero-btn-validate"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-lg shadow-indigo-500/25 transition-all hover:scale-[1.02]"
                >
                  <span>Validate My Idea</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/how-it-works"
                  id="hero-btn-how-it-works"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base transition-colors"
                >
                  <span>See How It Works</span>
                </Link>
              </div>

              {/* Quick proof metrics */}
              <div className="mt-10 pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center lg:text-left">
                <div>
                  <p className="text-2xl font-extrabold text-white">10-Point</p>
                  <p className="text-xs text-slate-400 mt-0.5">Evaluation framework</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-indigo-300">&lt; 45s</p>
                  <p className="text-xs text-slate-400 mt-0.5">Fast AI analysis</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-white">TAM / SAM</p>
                  <p className="text-xs text-slate-400 mt-0.5">Market sizing</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-emerald-400">Private</p>
                  <p className="text-xs text-slate-400 mt-0.5">User-isolated data</p>
                </div>
              </div>
            </div>

            {/* Right Column: 3D Visualization */}
            <div className="lg:col-span-5 mt-10 lg:mt-0 flex items-center justify-center">
              <Hero3DVisualization />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE SAMPLE INSIGHT PREVIEW */}
      <section className="py-14 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Sample Report
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1.5 font-['Space_Grotesk',sans-serif]">
              Inspect a real validation report
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5">
              Explore the depth and metrics generated for every concept.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-7 shadow-xs">
            {/* Header of sample card */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-700">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">CleanTech</span>
                  <span aria-hidden="true">·</span>
                  <span>Commercial EV Fleet</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-1">
                  FleetPulse — Battery Fleet Management
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide block">Verdict</span>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Strong Build Signal</span>
                </div>
                <ScoreBadge score={87} size="lg" />
              </div>
            </div>

            {/* Interactive sample tabs - Progressive disclosure */}
            <div className="flex items-center gap-2 mt-5 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-700">
              {[
                { id: 'market', label: 'Market Sizing' },
                { id: 'competitors', label: 'Competition' },
                { id: 'economics', label: 'Unit Economics' },
                { id: 'mvp', label: 'MVP Roadmap' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="pt-5">
              {activeTab === 'market' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white dark:bg-slate-800/90 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Addressable (TAM)</p>
                    <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">$18.4B</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Global commercial fleet telematics by 2030.</p>
                  </div>
                  <div className="bg-white dark:bg-slate-800/90 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                    <p className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Serviceable (SAM)</p>
                    <p className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">$3.8B</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Commercial delivery van fleets in NA & EU.</p>
                  </div>
                  <div className="bg-white dark:bg-slate-800/90 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                    <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Obtainable (SOM)</p>
                    <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">$210M</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">DSP contractors and express logistics depots.</p>
                  </div>
                </div>
              )}

              {activeTab === 'competitors' && (
                <div className="bg-white dark:bg-slate-800/90 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">Incumbents: Geotab & Samsara</h4>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Market Leaders</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    Strong telematics, but lack deep battery degradation models and depot tariff optimization.
                  </p>
                  <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-300 mt-2">
                    Recommended Wedge: Partner via marketplace integration rather than replacing telematics hardware.
                  </p>
                </div>
              )}

              {activeTab === 'economics' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-slate-800/90 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Pricing Model</p>
                    <p className="text-base font-bold text-slate-900 dark:text-white mt-1">$99–$149 / vehicle / mo</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Predictable B2B SaaS tied to depot charger scale.</p>
                  </div>
                  <div className="bg-white dark:bg-slate-800/90 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Target LTV : CAC</p>
                    <p className="text-base font-bold text-emerald-600 dark:text-emerald-400 mt-1">6.2 : 1 Ratio</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Sub-5-month payback based on saved downtime.</p>
                  </div>
                </div>
              )}

              {activeTab === 'mvp' && (
                <div className="space-y-2.5">
                  <div className="p-3 bg-white dark:bg-slate-800/90 rounded-lg border border-slate-200 dark:border-slate-700 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-slate-900 dark:text-white">Phase 1 (Weeks 1–6): Core Telemetry & Battery Health</span>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">Ingest CAN-bus packets and benchmark health scores across pilot delivery vans.</p>
                    </div>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-800/90 rounded-lg border border-slate-200 dark:border-slate-700 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-slate-900 dark:text-white">Phase 2 (Weeks 7–12): Automated Peak Tariff Avoidance</span>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">Schedule depot charging during off-peak windows to reduce power costs.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS WITH ANIMATED PROCESS FLOW */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Workflow
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1.5 font-['Space_Grotesk',sans-serif]">
              How It Works
            </h2>
          </div>

          <ProcessFlow />
        </div>
      </section>

      {/* 4. KEY EVALUATION CATEGORIES WITH 3D TILT CARDS */}
      <section className="py-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Features
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1.5 font-['Space_Grotesk',sans-serif]">
              Startup Evaluation Pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {displayedCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <TiltCard
                  key={idx}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/70 hover:bg-white dark:hover:bg-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/40 shadow-xs hover:shadow-lg transition-all"
                >
                  <div className="p-5 h-full flex flex-col justify-between">
                    <div>
                      <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 flex items-center justify-center mb-3 transition-transform group-hover:scale-110 duration-200">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">{cat.title}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{cat.desc}</p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-700/80 text-[11px] font-medium text-indigo-600 dark:text-indigo-300">
                      <span>{cat.highlight}</span>
                    </div>
                  </div>
                </TiltCard>
              );
            })}
          </div>

          {/* Progressive disclosure toggle */}
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllFeatures(!showAllFeatures)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors shadow-xs"
            >
              <span>{showAllFeatures ? 'Show fewer features' : 'Explore all 8 validation features'}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllFeatures ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </section>

      {/* 5. PRICING PREVIEW */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Pricing
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1.5 font-['Space_Grotesk',sans-serif]">
              Simple, Transparent Plans
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Free */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col transition-colors">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Explorer</span>
              <div className="mt-2.5 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white">$0</span>
                <span className="text-xs text-slate-500">/ forever</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5">For initial validation.</p>

              <ul className="mt-5 space-y-2 text-xs text-slate-600 dark:text-slate-300 flex-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>3 Startup Idea Validations</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>Overall Score & Verdict</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>Problem & Market Sizing</span>
                </li>
              </ul>

              <Link
                to="/signup"
                className="mt-6 block text-center py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Get Started Free
              </Link>
            </div>

            {/* Founder Pro (Featured) */}
            <div className="bg-gradient-to-b from-indigo-900 to-slate-900 text-white p-6 rounded-2xl border border-indigo-500 shadow-lg flex flex-col relative sm:-translate-y-1">
              <span className="text-[10px] font-extrabold uppercase text-indigo-300 tracking-wider">
                Most Popular
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-white mt-1">Founder Pro</span>
              <div className="mt-2.5 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-white">$29</span>
                <span className="text-xs text-indigo-200">/ month</span>
              </div>
              <p className="text-xs text-slate-300 mt-1.5">For active founders and builders.</p>

              <ul className="mt-5 space-y-2 text-xs text-slate-200 flex-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>Unlimited Idea Validations</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>Competitor Battlecards & Moats</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>Multi-Idea Comparison</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>Investor Report & PDF Exports</span>
                </li>
              </ul>

              <Link
                to="/signup"
                className="mt-6 block text-center py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-xs font-bold text-white shadow-md transition-colors"
              >
                Start 7-Day Trial
              </Link>
            </div>

            {/* Studio */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col transition-colors">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Venture Studio</span>
              <div className="mt-2.5 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white">$99</span>
                <span className="text-xs text-slate-500">/ month</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5">For accelerators and studios.</p>

              <ul className="mt-5 space-y-2 text-xs text-slate-600 dark:text-slate-300 flex-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>Team Workspaces</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>Portfolio Batch Runs</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>Direct Supabase Sync</span>
                </li>
              </ul>

              <Link
                to="/pricing"
                className="mt-6 block text-center py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION - Accordion Progressive Disclosure */}
      <section className="py-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              FAQ
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1.5 font-['Space_Grotesk',sans-serif]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 transition-colors overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between text-left gap-4 hover:bg-slate-100/50 dark:hover:bg-slate-800/60 transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>{faq.q}</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 dark:text-slate-500 transition-transform shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0">
                      <p className="text-xs text-slate-600 dark:text-slate-300 pl-6 leading-relaxed border-t border-slate-100 dark:border-slate-700/50 pt-3">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-16 bg-gradient-to-tr from-indigo-950 via-slate-900 to-indigo-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight font-['Space_Grotesk',sans-serif]">
            Ready to Validate Your Startup Idea?
          </h2>
          <p className="mt-3 text-slate-300 text-xs sm:text-sm max-w-xl mx-auto">
            Get an objective breakdown of demand, competitors, market opportunity, and a phased MVP roadmap in minutes.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/new-analysis"
              id="cta-btn-start"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-7 py-3 rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all hover:scale-[1.02]"
            >
              <span>Validate My Idea</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/signup"
              className="w-full sm:w-auto inline-flex items-center justify-center text-slate-300 hover:text-white px-5 py-3 text-sm font-semibold"
            >
              Create Free Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
