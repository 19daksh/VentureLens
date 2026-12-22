import React, { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Eye,
  ShieldCheck,
  Layers,
  MessageSquareText,
  Sparkles,
  Compass,
} from 'lucide-react';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { FeatureIcon3D, FeatureVisualType } from '../components/FeatureIcon3D';
import { TiltCard } from '../components/TiltCard';
import { ProcessFlow } from '../components/ProcessFlow';
import { ProductPreview3D } from '../components/ProductPreview3D';
import { RevealBlock, SpatialSection } from '../components/SpatialSection';
import { ScoreDisclaimerBanner } from '../components/PlainEnglishHelp';

const Hero3DVisualization = lazy(() =>
  import('../components/Hero3DVisualization').then((m) => ({
    default: m.Hero3DVisualization,
  }))
);

const HeroOrbPlaceholder: React.FC = () => (
  <div className="relative w-full max-w-[560px] h-[360px] sm:h-[460px] lg:h-[520px] mx-auto flex items-center justify-center">
    <div
      className="w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-violet-400/35 flex items-center justify-center"
      style={{
        background:
          'radial-gradient(circle at 40% 35%, rgba(124,58,237,0.28), rgba(79,70,229,0.16) 70%)',
      }}
    >
      <div className="w-24 h-24 rounded-full border border-sky-400/45 vl-animate-orbit" />
    </div>
  </div>
);

const QUICK_STEPS = [
  {
    number: '1',
    icon: MessageSquareText,
    title: 'Describe your idea.',
    desc: 'Write a few simple sentences about what you want to make and who it helps.',
  },
  {
    number: '2',
    icon: Sparkles,
    title: 'Let AI research it.',
    desc: 'We check customer demand, market size, similar competitors, and common risks.',
  },
  {
    number: '3',
    icon: Compass,
    title: 'Understand your results and next steps.',
    desc: 'Get plain-English feedback, simple money estimates, and a clear action plan.',
  },
];

interface FeatureItem {
  type: FeatureVisualType;
  title: string;
  desc: string;
  detail: string;
  glow: string;
}

const FEATURES: FeatureItem[] = [
  {
    type: 'analysis',
    title: 'Simple Idea Check',
    desc: 'See if people really need your idea, what could go wrong, and how practical it is to start.',
    detail: 'Clear score with plain-English advice',
    glow: 'rgba(139, 92, 246, 0.2)',
  },
  {
    type: 'market',
    title: 'Market Size Research',
    desc: 'Find out how big your customer group is and what trends are helping or slowing it down.',
    detail: 'Total market, reachable buyers & realistic share',
    glow: 'rgba(14, 165, 233, 0.2)',
  },
  {
    type: 'competitors',
    title: 'Competitor Check',
    desc: 'Discover who already sells something similar and where your idea can stand out.',
    detail: 'Easy side-by-side strengths & gaps',
    glow: 'rgba(168, 85, 247, 0.2)',
  },
  {
    type: 'financials',
    title: 'Simple Money Planner',
    desc: 'Play with pricing, customer costs, and how many months your budget could last.',
    detail: 'Interactive calculator — no math degree needed',
    glow: 'rgba(6, 182, 212, 0.2)',
  },
  {
    type: 'advisor',
    title: 'Friendly AI Advisor',
    desc: 'Ask follow-up questions by typing or speaking out loud whenever something feels confusing.',
    detail: 'Chat & voice help based on your idea',
    glow: 'rgba(99, 102, 241, 0.22)',
  },
  {
    type: 'reports',
    title: 'Easy-to-Share Reports',
    desc: 'Save a neat summary you can share with friends, co-founders, mentors, or investors.',
    detail: 'Print/PDF ready & private share links',
    glow: 'rgba(99, 102, 241, 0.2)',
  },
];

const PLANS = [
  {
    name: 'Free Starter',
    price: '$0',
    period: '/ forever',
    desc: 'Perfect for trying out your first few business ideas.',
    features: [
      '3 full idea checks',
      'Easy-to-read score & summary',
      'Market size & demand overview',
      'Simple first-version checklist',
    ],
    cta: 'Start Free',
    to: '/signup',
    featured: false,
  },
  {
    name: 'Builder Pro',
    price: '$29',
    period: '/ month',
    desc: 'Great if you want to test and compare multiple ideas.',
    features: [
      'Unlimited idea checks',
      'Full competitor comparison table',
      'Side-by-side idea comparison',
      'Money planner & shareable reports',
    ],
    cta: 'Try Free',
    to: '/signup',
    featured: true,
  },
  {
    name: 'Team & Studio',
    price: '$99',
    period: '/ month',
    desc: 'For schools, clubs, incubators, and small teams.',
    features: [
      'Everything in Builder Pro',
      'Shared team workspace',
      'Check multiple ideas in batches',
      'Private cloud saving',
    ],
    cta: 'See Pricing Details',
    to: '/pricing',
    featured: false,
  },
];

const FAQS = [
  {
    q: 'Do I need any business or tech experience to use this?',
    a: 'No. You just describe your idea in everyday language. Every chart, term, and score includes a plain-English explanation so anyone can follow along.',
  },
  {
    q: 'Does a high AI score mean my business will definitely succeed?',
    a: 'No. Think of your score as a helpful early guide based on patterns and research — never a guarantee. Always test your idea by talking to real potential customers.',
  },
  {
    q: 'How is this different from asking a normal chatbot?',
    a: 'Instead of a messy wall of text, VentureLens organizes everything into clear steps: demand, market size, competitors, money estimates, risks, and what to do next.',
  },
  {
    q: 'Is my idea kept private?',
    a: 'Yes. Your saved ideas stay private inside your own account and are not shared publicly unless you create a share link yourself.',
  },
];

export const LandingPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  const handleHowItWorksClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('how-it-works');
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="relative flex flex-col min-h-screen text-[#252238] dark:text-slate-100 bg-[#F3F2F5] dark:bg-[#040714] overflow-x-clip transition-colors duration-200">
      <AmbientBackdrop variant="hero" />

      {/* 1. BEGINNER-FRIENDLY HERO SECTION */}
      <section className="relative min-h-[96svh] flex items-center pt-28 pb-16 lg:pt-24 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F3F2F5] to-transparent dark:from-[#040714] dark:to-transparent"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 text-center lg:text-left">
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-semibold text-indigo-700 dark:text-cyan-300 mb-4"
              >
                No business degree needed · Built for beginners & founders
              </motion.p>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-5xl xl:text-[56px] font-bold tracking-tight leading-[1.1] font-['Space_Grotesk',sans-serif] vl-text-gradient"
                style={{ textWrap: 'balance' }}
              >
                Have a Startup Idea? Let&apos;s Find Out If It Can Work.
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                Tell us your idea in simple words. Our AI will help you understand your customers, market, competitors, risks, and business potential.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5"
              >
                <Link
                  to="/new-analysis"
                  id="hero-btn-validate"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 vl-btn-primary text-white px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-[15px] whitespace-nowrap"
                >
                  <span>Check My Idea</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#how-it-works"
                  onClick={handleHowItWorksClick}
                  id="hero-btn-explore"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 vl-btn-secondary px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-[15px] whitespace-nowrap"
                >
                  <span>See How It Works</span>
                </a>
              </motion.div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.32 }}
                className="mt-9 pt-6 border-t border-purple-200/70 dark:border-white/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left"
              >
                <div>
                  <p className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">3 steps</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Simple to start</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-bold text-indigo-700 dark:text-cyan-300 font-mono tabular-nums">Plain</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Everyday English</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-bold text-purple-700 dark:text-violet-300 font-mono tabular-nums">Private</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Only you see it</p>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 w-full"
            >
              <Suspense fallback={<HeroOrbPlaceholder />}>
                <Hero3DVisualization />
              </Suspense>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SIMPLE 3-STEP QUICK EXPLANATION */}
      <section className="relative z-10 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {QUICK_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <RevealBlock key={step.number} delay={idx * 0.06} className="h-full">
                  <div className="h-full vl-glass rounded-2xl p-6 flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-600/20">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-indigo-700 dark:text-violet-300">
                        Step {step.number}
                      </p>
                      <h2 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                        {step.title}
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      <div
        aria-hidden="true"
        className="w-full h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"
      />

      {/* 2. FEATURES SECTION */}
      <SpatialSection id="features" className="py-20 sm:py-24" parallaxOffset={18}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-semibold tracking-wide text-indigo-700 dark:text-violet-300">
              What You Get
            </p>
            <h2
              className="mt-2.5 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight font-['Space_Grotesk',sans-serif]"
              style={{ textWrap: 'balance' }}
            >
              Everything You Need to Check a Business Idea
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Easy tools built to answer the most important questions before you spend money or months building.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, idx) => (
              <RevealBlock key={feat.title} delay={idx * 0.05} className="h-full">
                <TiltCard
                  maxTilt={4}
                  glowColor={feat.glow}
                  className="h-full vl-glass rounded-2xl hover:border-indigo-400/50 dark:hover:border-violet-400/50"
                >
                  <div className="p-6 sm:p-7 h-full flex flex-col justify-between gap-6">
                    <div>
                      <FeatureIcon3D type={feat.type} />
                      <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white tracking-tight font-['Space_Grotesk',sans-serif]">
                        {feat.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                    <p className="pt-4 border-t border-slate-200/80 dark:border-white/10 text-xs font-semibold text-indigo-700 dark:text-cyan-300">
                      {feat.detail}
                    </p>
                  </div>
                </TiltCard>
              </RevealBlock>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/features"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-900 dark:text-violet-300 dark:hover:text-white transition-colors"
            >
              <span>See all features in plain English</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </SpatialSection>

      <div
        aria-hidden="true"
        className="w-full h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent"
      />

      {/* 3. HOW IT WORKS — 4-STEP TIMELINE */}
      <SpatialSection id="how-it-works" className="py-20 sm:py-24" parallaxOffset={16}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-semibold tracking-wide text-sky-700 dark:text-cyan-300">
              How It Works
            </p>
            <h2
              className="mt-2.5 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight font-['Space_Grotesk',sans-serif]"
              style={{ textWrap: 'balance' }}
            >
              From Rough Thought to Clear Plan
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Four simple steps show you whether an idea looks promising and what to do first.
            </p>
          </RevealBlock>

          <ProcessFlow />
        </div>
      </SpatialSection>

      <div
        aria-hidden="true"
        className="w-full h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent"
      />

      {/* 4. SAMPLE REPORT PREVIEW */}
      <SpatialSection id="preview" className="py-20 sm:py-24" parallaxOffset={20}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-2xl mx-auto text-center mb-12">
            <p className="text-xs font-semibold tracking-wide text-indigo-700 dark:text-violet-300">
              Example Report
            </p>
            <h2
              className="mt-2.5 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight font-['Space_Grotesk',sans-serif]"
              style={{ textWrap: 'balance' }}
            >
              See What Your Results Look Like
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Click the tabs below to explore an everyday example — a neighborhood app connecting local home cooks with nearby customers.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.08}>
            <ProductPreview3D />
            <div className="mt-5">
              <ScoreDisclaimerBanner />
            </div>
          </RevealBlock>
        </div>
      </SpatialSection>

      <div
        aria-hidden="true"
        className="w-full h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"
      />

      {/* 5. PRICING */}
      <SpatialSection id="pricing" className="py-20 sm:py-24" parallaxOffset={14}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-semibold tracking-wide text-indigo-700 dark:text-violet-300">
              Pricing
            </p>
            <h2
              className="mt-2.5 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight font-['Space_Grotesk',sans-serif]"
              style={{ textWrap: 'balance' }}
            >
              Simple, Fair Plans
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Start free and only upgrade if you want to check and compare lots of ideas.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {PLANS.map((plan, idx) => (
              <RevealBlock key={plan.name} delay={idx * 0.08} className="h-full">
                <TiltCard
                  maxTilt={3}
                  glowColor={plan.featured ? 'rgba(109, 40, 217, 0.22)' : 'rgba(99, 102, 241, 0.14)'}
                  className={`h-full rounded-3xl ${
                    plan.featured ? 'vl-glass-featured md:-translate-y-2' : 'vl-glass hover:border-indigo-400/40'
                  }`}
                >
                  <div className="p-7 sm:p-8 h-full flex flex-col justify-between">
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
                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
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
                      to={plan.to}
                      className={`mt-8 w-full min-h-[46px] inline-flex items-center justify-center py-3 px-5 rounded-xl text-sm font-semibold whitespace-nowrap ${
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
      </SpatialSection>

      {/* 6. ABOUT SECTION */}
      <SpatialSection id="about" className="py-16 sm:py-20" parallaxOffset={14}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="vl-glass rounded-3xl p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-wide text-sky-700 dark:text-cyan-300">
                  Why We Built This
                </p>
                <h2
                  className="mt-2.5 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight font-['Space_Grotesk',sans-serif]"
                  style={{ textWrap: 'balance' }}
                >
                  Spot Big Problems Before You Spend Your Time and Savings
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Many great people build products only to discover too few customers wanted them. VentureLens AI helps you ask the smart questions early — in plain language anyone can understand.
                </p>
                <Link
                  to="/about"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-900 dark:text-violet-300 dark:hover:text-white transition-colors"
                >
                  <span>Read more about us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[
                  {
                    icon: Eye,
                    title: 'Honest Feedback',
                    desc: 'Points out real weak spots gently so you can fix them early.',
                    colorClass: 'text-indigo-600 dark:text-violet-300',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Your Ideas Stay Yours',
                    desc: 'Everything you type is kept private in your own account.',
                    colorClass: 'text-sky-600 dark:text-cyan-300',
                  },
                  {
                    icon: Layers,
                    title: 'Clear Next Steps',
                    desc: 'Turns confusing research into simple, doable actions.',
                    colorClass: 'text-purple-600 dark:text-indigo-300',
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="p-5 rounded-2xl bg-slate-50/90 dark:bg-[#070c22]/65 border border-slate-200/80 dark:border-white/10"
                    >
                      <Icon className={`w-5 h-5 mb-3 ${pillar.colorClass}`} />
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">{pillar.title}</h3>
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealBlock>
        </div>
      </SpatialSection>

      {/* 7. FAQ ACCORDION */}
      <section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="text-center mb-10">
            <p className="text-xs font-semibold tracking-wide text-indigo-700 dark:text-violet-300">
              Helpful Answers
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-['Space_Grotesk',sans-serif]">
              Common Questions
            </h2>
          </RevealBlock>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="vl-glass rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[52px] px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between text-left gap-4 hover:bg-indigo-50/60 dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-indigo-600 dark:text-violet-300 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 pt-0">
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-3 border-t border-slate-200/80 dark:border-white/10">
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

      {/* 8. FINAL CTA */}
      <section className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="relative overflow-hidden rounded-3xl vl-glass-featured px-6 py-14 sm:px-12 sm:py-16 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-24 h-56 opacity-45 dark:opacity-60"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(139,92,246,0.38), rgba(56,189,248,0.12) 50%, transparent 72%)',
              }}
            />
            <h2
              className="relative text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight font-['Space_Grotesk',sans-serif]"
              style={{ textWrap: 'balance' }}
            >
              Ready to Check Your Idea?
            </h2>
            <p className="relative mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-200/90 max-w-xl mx-auto leading-relaxed">
              It takes just a couple of minutes to write your idea and get clear, beginner-friendly feedback.
            </p>
            <div className="relative mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                to="/new-analysis"
                id="cta-btn-start"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 vl-btn-primary text-white px-7 py-3.5 rounded-xl font-semibold text-sm whitespace-nowrap"
              >
                <span>Check My Idea</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/signup"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center vl-btn-secondary px-6 py-3.5 rounded-xl font-semibold text-sm whitespace-nowrap"
              >
                Create Free Account
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
};
