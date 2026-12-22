import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { BackButton } from '../components/BackButton';
import { TiltCard } from '../components/TiltCard';
import { FeatureIcon3D, FeatureVisualType } from '../components/FeatureIcon3D';
import { RevealBlock } from '../components/SpatialSection';

const DEEP_FEATURES: Array<{
  type: FeatureVisualType;
  title: string;
  label: string;
  desc: string;
  points: string[];
}> = [
  {
    type: 'analysis',
    title: 'Simple Idea Check',
    label: 'Demand & Effort',
    desc: 'Find out whether customers actually need your idea, how hard it is to build, and what to double-check first.',
    points: [
      'How urgent the problem really is',
      'Plain-English score & clear next label',
      'Easy questions to ask real customers',
    ],
  },
  {
    type: 'market',
    title: 'Market Size Research',
    label: 'Real-World Search',
    desc: 'Understand the Total Market Opportunity, the Market You Can Actually Serve, and Your Realistic Market Share.',
    points: [
      'Simple explanations behind every number',
      'Current trends helping or hurting demand',
      'Best starter customer group to focus on',
    ],
  },
  {
    type: 'competitors',
    title: 'Competitor Check',
    label: 'Stand Out',
    desc: 'See who already offers something similar, what people like about them, and what they are missing.',
    points: [
      'Easy competitor list & feature comparison',
      'Strengths and weaknesses in plain words',
      'Where your idea can offer something better',
    ],
  },
  {
    type: 'financials',
    title: 'Simple Money Planner',
    label: 'Costs & Income',
    desc: 'Test prices, the Cost to Get One Customer, expected income, and how many months your money can last.',
    points: [
      'Simple sliders — adjust numbers easily',
      'See if customers pay back your ad spend',
      'Clear 3-year income and cost chart',
    ],
  },
  {
    type: 'advisor',
    title: 'Friendly AI Advisor',
    label: 'Chat & Voice',
    desc: 'Ask anything about your report by typing or speaking out loud, explained at whatever pace works for you.',
    points: [
      'Real-time voice conversation option',
      'Answers based on your saved idea',
      'Helps you think through risks and pricing',
    ],
  },
  {
    type: 'reports',
    title: 'Easy-to-Share Reports',
    label: 'Share & Save',
    desc: 'Turn your evaluation into a clean summary ready to print, save as PDF, or share with mentors and investors.',
    points: [
      'Clean printable report layout',
      'Visual score charts anyone can read',
      'Private link sharing when you choose',
    ],
  },
];

export const FeaturesPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#F3F2F5] dark:bg-[#040714] text-[#252238] dark:text-slate-100 pt-28 pb-20 overflow-x-clip transition-colors">
      <AmbientBackdrop />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <BackButton to="/" label="Back to Home" className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white" />
        </div>

        <RevealBlock className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-semibold tracking-wide text-indigo-700 dark:text-violet-300">
            Features
          </p>
          <h1
            className="text-3xl sm:text-5xl font-bold mt-2.5 tracking-tight font-['Space_Grotesk',sans-serif] vl-text-gradient"
            style={{ textWrap: 'balance' }}
          >
            Everything You Need to Check Your Idea
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
            Simple tools written in everyday language so anyone can explore a business idea with confidence.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DEEP_FEATURES.map((feat, idx) => (
            <RevealBlock key={feat.title} delay={idx * 0.05} className="h-full">
              <TiltCard className="h-full vl-glass rounded-3xl hover:border-indigo-400/50 dark:hover:border-violet-400/50">
                <div className="p-7 h-full flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <FeatureIcon3D type={feat.type} />
                      <span className="text-xs font-semibold text-sky-700 dark:text-cyan-300">
                        {feat.label}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white font-['Space_Grotesk',sans-serif]">
                      {feat.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>

                  <ul className="pt-5 border-t border-slate-200/80 dark:border-white/10 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                    {feat.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-cyan-300 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </RevealBlock>
          ))}
        </div>

        <RevealBlock className="mt-16 text-center vl-glass-featured rounded-3xl p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-['Space_Grotesk',sans-serif]">
            Ready to try it with your own idea?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-xl mx-auto">
            Just describe it in simple words and get clear feedback in minutes.
          </p>
          <div className="mt-7">
            <Link
              to="/new-analysis"
              className="inline-flex items-center gap-2 min-h-[48px] vl-btn-primary text-white px-7 py-3.5 rounded-xl text-sm font-semibold"
            >
              <span>Check My Idea</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealBlock>
      </div>
    </div>
  );
};
