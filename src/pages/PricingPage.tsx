import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { BackButton } from '../components/BackButton';
import { TiltCard } from '../components/TiltCard';
import { RevealBlock } from '../components/SpatialSection';

const PRICING_PLANS = [
  {
    name: 'Free Starter',
    price: '$0',
    period: '/ forever',
    desc: 'Great for anyone testing their first few business ideas.',
    features: [
      '3 full idea checks',
      'Customer demand & score breakdown',
      'Total & reachable market sizing',
      'Simple first-version checklist',
    ],
    cta: 'Start Free',
    featured: false,
  },
  {
    name: 'Builder Pro',
    price: '$29',
    period: '/ month',
    desc: 'For active creators and founders comparing multiple ideas.',
    features: [
      'Unlimited idea checks',
      'Competitor comparison table',
      'Interactive money & cost planner',
      'Compare ideas side by side',
      'Shareable & printable reports',
    ],
    cta: 'Start Free Trial',
    featured: true,
  },
  {
    name: 'Team & Studio',
    price: '$99',
    period: '/ month',
    desc: 'For classrooms, clubs, incubators, and startup teams.',
    features: [
      'Everything in Builder Pro',
      '5 team member accounts',
      'Review multiple ideas together',
      'Private cloud database sync',
      'Priority report generation',
    ],
    cta: 'Get Started',
    featured: false,
  },
];

export const PricingPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#F3F2F5] dark:bg-[#040714] text-[#252238] dark:text-slate-100 pt-28 pb-20 overflow-x-clip transition-colors">
      <AmbientBackdrop />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <BackButton to="/" label="Back to Home" className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white" />
        </div>

        <RevealBlock className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold tracking-wide text-indigo-700 dark:text-violet-300">
            Pricing
          </p>
          <h1
            className="text-3xl sm:text-5xl font-bold mt-2.5 tracking-tight font-['Space_Grotesk',sans-serif] vl-text-gradient"
            style={{ textWrap: 'balance' }}
          >
            Simple Plans, No Surprises
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
            Pick the option that fits where you are right now. You can start free with zero pressure.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PRICING_PLANS.map((plan, idx) => (
            <RevealBlock key={plan.name} delay={idx * 0.08} className="h-full">
              <TiltCard
                maxTilt={3.5}
                glowColor={plan.featured ? 'rgba(109, 40, 217, 0.22)' : 'rgba(99, 102, 241, 0.14)'}
                className={`h-full rounded-3xl ${
                  plan.featured ? 'vl-glass-featured md:-translate-y-2' : 'vl-glass hover:border-indigo-400/40'
                }`}
              >
                <div className="p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-sm font-semibold ${
                          plan.featured
                            ? 'text-indigo-800 dark:text-violet-200'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {plan.name}
                      </span>
                      {plan.featured && (
                        <span className="text-xs font-semibold text-indigo-700 dark:text-cyan-200">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-4xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                        {plan.price}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{plan.period}</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                      {plan.desc}
                    </p>

                    <ul className="mt-6 pt-6 border-t border-slate-200/80 dark:border-white/10 space-y-3 text-sm text-slate-700 dark:text-slate-200">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-cyan-300 shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/signup"
                    className={`mt-8 w-full min-h-[46px] inline-flex items-center justify-center py-3 px-5 rounded-xl text-sm font-semibold ${
                      plan.featured ? 'vl-btn-primary text-white' : 'vl-btn-secondary'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </TiltCard>
            </RevealBlock>
          ))}
        </div>
      </div>
    </div>
  );
};
