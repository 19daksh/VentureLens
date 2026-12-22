import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck, Cpu, Database } from 'lucide-react';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { BackButton } from '../components/BackButton';
import { ProcessFlow } from '../components/ProcessFlow';
import { RevealBlock } from '../components/SpatialSection';

const DETAILS = [
  {
    num: '01',
    title: 'Describe Your Idea',
    desc: 'Write down your idea, who it helps, and what problem it solves. You can type it or simply talk into your microphone.',
    points: ['Use everyday words', 'Add extra details only if you want', 'Try an example if you are unsure'],
  },
  {
    num: '02',
    title: 'Let AI Research It',
    desc: 'Our backend safely runs structured checks on customer demand, pricing, costs, and possible challenges.',
    points: ['No setup or technical skills needed', 'Clear score with honest reasons', 'Safe server-side AI handling'],
  },
  {
    num: '03',
    title: 'See Market & Competitors',
    desc: 'Explore how many people might want your product, what similar options already exist, and where you can stand out.',
    points: ['Plain-English market sizing', 'Easy competitor comparison', 'Real gaps you could fill'],
  },
  {
    num: '04',
    title: 'Understand Your Next Steps',
    desc: 'Read your summary, adjust cost estimates, ask the AI Advisor questions, or print a clean report to share.',
    points: ['Clear action labels (no guesswork)', 'Compare multiple ideas side by side', 'Remember: scores guide, not guarantee'],
  },
];

export const HowItWorksPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#F3F2F5] dark:bg-[#040714] text-[#252238] dark:text-slate-100 pt-28 pb-20 overflow-x-clip transition-colors">
      <AmbientBackdrop />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <BackButton to="/" label="Back to Home" className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white" />
        </div>

        <RevealBlock className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold tracking-wide text-sky-700 dark:text-cyan-300">
            How It Works
          </p>
          <h1
            className="text-3xl sm:text-5xl font-bold mt-2.5 tracking-tight font-['Space_Grotesk',sans-serif] vl-text-gradient"
            style={{ textWrap: 'balance' }}
          >
            From Simple Idea to Clear Plan
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
            A quick step-by-step look at how VentureLens AI checks your idea and keeps it private.
          </p>
        </RevealBlock>

        <div className="mb-16">
          <ProcessFlow />
        </div>

        <div className="space-y-5 max-w-5xl mx-auto">
          {DETAILS.map((step, idx) => (
            <RevealBlock key={step.num} delay={idx * 0.05}>
              <div className="vl-glass rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start">
                <div
                  className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-bold font-mono text-sm text-white"
                  style={{
                    background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
                  }}
                >
                  {step.num}
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white font-['Space_Grotesk',sans-serif]">
                    {step.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{step.desc}</p>
                  <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {step.points.map((p) => (
                      <div key={p} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-cyan-300 shrink-0" />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>

        <RevealBlock className="mt-14 max-w-5xl mx-auto vl-glass rounded-3xl p-7 sm:p-9">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white text-center mb-7 font-['Space_Grotesk',sans-serif]">
            How Your Data Is Handled
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-center">
            <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-[#070c22]/65 border border-slate-200/80 dark:border-white/10">
              <Cpu className="w-6 h-6 text-indigo-600 dark:text-violet-300 mx-auto mb-2.5" />
              <p className="text-sm font-bold text-slate-900 dark:text-white">Helpful AI Research</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5">Organized feedback backed by live web searches when available.</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-[#070c22]/65 border border-slate-200/80 dark:border-white/10">
              <Database className="w-6 h-6 text-sky-600 dark:text-cyan-300 mx-auto mb-2.5" />
              <p className="text-sm font-bold text-slate-900 dark:text-white">Private Saved History</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5">Your ideas stay locked to your account so others cannot see them.</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-[#070c22]/65 border border-slate-200/80 dark:border-white/10">
              <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-300 mx-auto mb-2.5" />
              <p className="text-sm font-bold text-slate-900 dark:text-white">Secure Connections</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5">All private service keys stay safely on the server.</p>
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
