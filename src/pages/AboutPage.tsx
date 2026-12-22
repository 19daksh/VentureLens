import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Eye, Layers, ArrowRight } from 'lucide-react';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { BackButton } from '../components/BackButton';
import { RevealBlock } from '../components/SpatialSection';

export const AboutPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#F3F2F5] dark:bg-[#040714] text-[#252238] dark:text-slate-100 pt-28 pb-20 overflow-x-clip transition-colors">
      <AmbientBackdrop />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <BackButton to="/" label="Back to Home" className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white" />
        </div>

        <RevealBlock className="text-center mb-14">
          <p className="text-xs font-semibold tracking-wide text-sky-700 dark:text-cyan-300">
            About VentureLens AI
          </p>
          <h1
            className="text-3xl sm:text-5xl font-bold mt-2.5 tracking-tight font-['Space_Grotesk',sans-serif] vl-text-gradient"
            style={{ textWrap: 'balance' }}
          >
            Making Idea Testing Easy for Everyone
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-4 leading-relaxed max-w-2xl mx-auto">
            You shouldn&apos;t need to be an investor or finance expert to know if a business idea makes sense. We translate big research into simple, honest answers.
          </p>
        </RevealBlock>

        <RevealBlock className="vl-glass rounded-3xl p-7 sm:p-10 space-y-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-['Space_Grotesk',sans-serif]">
              Why We Built VentureLens AI
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
              When you share a new idea with friends, they often want to be polite and say it sounds amazing. When you read business websites, they are full of confusing words. VentureLens AI sits right in the middle — friendly, honest, and easy to understand.
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
              Whether it is your very first neighborhood project or a global software idea, our goal is to help you learn fast, avoid costly mistakes, and take smart next steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-slate-200/80 dark:border-white/10">
            <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-[#070c22]/65 border border-slate-200/80 dark:border-white/10">
              <Eye className="w-5 h-5 text-indigo-600 dark:text-violet-300 mb-3" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Honest & Clear</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                We highlight real risks and weak spots kindly instead of giving empty praise.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-[#070c22]/65 border border-slate-200/80 dark:border-white/10">
              <ShieldCheck className="w-5 h-5 text-sky-600 dark:text-cyan-300 mb-3" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Private by Default</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Your ideas belong to you and stay locked to your own personal account.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-[#070c22]/65 border border-slate-200/80 dark:border-white/10">
              <Layers className="w-5 h-5 text-purple-600 dark:text-indigo-300 mb-3" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Actionable Steps</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Every report turns research into simple, practical steps you can try this week.
              </p>
            </div>
          </div>
        </RevealBlock>

        <div className="mt-12 text-center">
          <Link
            to="/new-analysis"
            className="inline-flex items-center gap-2 min-h-[48px] vl-btn-primary text-white px-7 py-3.5 rounded-xl font-semibold text-sm"
          >
            <span>Check My Idea</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
