import React, { useState, useRef, useEffect, useId } from 'react';
import {
  Info,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Search,
  Lightbulb,
  Compass,
  HelpCircle,
} from 'lucide-react';

export interface GlossaryEntry {
  term: string;
  plainLabel: string;
  explanation: string;
}

export const PLAIN_ENGLISH_GLOSSARY: Record<string, GlossaryEntry> = {
  TAM: {
    term: 'TAM',
    plainLabel: 'Total Market Opportunity',
    explanation:
      'Everyone in the world who could possibly pay for a product like yours, if you had 100% of the market.',
  },
  SAM: {
    term: 'SAM',
    plainLabel: 'Market You Can Actually Serve',
    explanation:
      'The part of that market your product actually reaches — based on your location, language, and pricing.',
  },
  SOM: {
    term: 'SOM',
    plainLabel: 'Your Realistic Market Share',
    explanation:
      'The customers you can realistically win in your first few years while competing with others.',
  },
  CAC: {
    term: 'CAC',
    plainLabel: 'Cost to Get One Customer',
    explanation:
      'How much you spend on ads, marketing, and sales to convince one new person to buy from you.',
  },
  LTV: {
    term: 'LTV',
    plainLabel: 'Revenue Expected From One Customer',
    explanation:
      'The total money you expect to earn from an average customer during the entire time they stay with you.',
  },
  Runway: {
    term: 'Runway',
    plainLabel: 'How Many Months Your Money Can Last',
    explanation:
      'How long your business can keep paying its bills with the cash you have before needing more income or funding.',
  },
  Churn: {
    term: 'Churn',
    plainLabel: 'Customers Who Stop Using Your Product',
    explanation:
      'The percentage of customers who cancel or stop coming back each month.',
  },
  MVP: {
    term: 'MVP',
    plainLabel: 'First Simple Version',
    explanation:
      'The smallest working version of your product that lets real people try it so you can learn fast.',
  },
  SWOT: {
    term: 'SWOT',
    plainLabel: 'Strengths, Weaknesses, Opportunities & Threats',
    explanation:
      'A simple four-part checklist to see what works in your favor and what could get in your way.',
  },
  Margin: {
    term: 'Gross Margin',
    plainLabel: 'Money Kept After Direct Costs',
    explanation:
      'How much of every dollar earned you keep after paying the direct cost to deliver your product or service.',
  },
  Payback: {
    term: 'Payback Period',
    plainLabel: 'Months to Earn Back Marketing Costs',
    explanation:
      'How many months it takes for a new customer to pay back what you spent to attract them.',
  },
  CAGR: {
    term: 'CAGR',
    plainLabel: 'Yearly Growth Rate',
    explanation:
      'The average percentage this market grows (or shrinks) each year.',
  },
  Moat: {
    term: 'Moat',
    plainLabel: 'What Makes You Hard to Copy',
    explanation:
      'The advantage that stops bigger or newer competitors from easily copying your idea and taking your customers.',
  },
  Breakeven: {
    term: 'Break-Even',
    plainLabel: 'When Income Covers Costs',
    explanation:
      'The point where your business makes enough money each month to cover all its expenses.',
  },
  Burn: {
    term: 'Burn Rate',
    plainLabel: 'Monthly Cash Spent',
    explanation:
      'How much money your business spends beyond what it earns each month.',
  },
  Viability: {
    term: 'Viability',
    plainLabel: 'Chance of Working as a Business',
    explanation:
      'An estimate of how practical and sustainable your idea looks based on customer need, competition, and costs.',
  },
};

export type PlainStatusKind =
  | 'strong'
  | 'improve'
  | 'risk'
  | 'research';

export interface PlainStatusInfo {
  kind: PlainStatusKind;
  label: string;
  shortHint: string;
  className: string;
  iconColor: string;
}

export function getPlainStatus(score?: number | null): PlainStatusInfo {
  if (score === undefined || score === null || Number.isNaN(score)) {
    return {
      kind: 'research',
      label: 'More Research Needed',
      shortHint: 'Not enough information yet to give a confident rating.',
      className:
        'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-600/80',
      iconColor: 'text-slate-600 dark:text-slate-300',
    };
  }
  if (score >= 70) {
    return {
      kind: 'strong',
      label: 'Strong Opportunity',
      shortHint: 'Good signs so far. Keep testing with real customers.',
      className:
        'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-200 dark:border-emerald-400/35',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
    };
  }
  if (score >= 45) {
    return {
      kind: 'improve',
      label: 'Needs Improvement',
      shortHint: 'Has promise, but a few weak areas should be strengthened first.',
      className:
        'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-200 dark:border-amber-400/35',
      iconColor: 'text-amber-600 dark:text-amber-400',
    };
  }
  return {
    kind: 'risk',
    label: 'High Risk',
    shortHint: 'Major challenges found. Consider adjusting the idea before spending much.',
    className:
      'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-500/15 dark:text-rose-200 dark:border-rose-400/35',
    iconColor: 'text-rose-600 dark:text-rose-400',
  };
}

export function PlainStatusBadge({
  score,
  overrideLabel,
  className = '',
}: {
  score?: number | null;
  overrideLabel?: PlainStatusKind;
  className?: string;
}) {
  const effectiveScore =
    overrideLabel === 'strong'
      ? 80
      : overrideLabel === 'improve'
      ? 55
      : overrideLabel === 'risk'
      ? 30
      : overrideLabel === 'research'
      ? null
      : score;

  const info = getPlainStatus(effectiveScore);
  const Icon =
    info.kind === 'strong'
      ? CheckCircle2
      : info.kind === 'improve'
      ? AlertTriangle
      : info.kind === 'risk'
      ? AlertOctagon
      : Search;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${info.className} ${className}`}
    >
      <Icon className={`w-3.5 h-3.5 shrink-0 ${info.iconColor}`} aria-hidden="true" />
      <span>{info.label}</span>
    </span>
  );
}

export function TermTooltip({
  term,
  label,
  explanation,
  className = '',
}: {
  term: string;
  label?: string;
  explanation?: string;
  className?: string;
}) {
  const entry = PLAIN_ENGLISH_GLOSSARY[term];
  const displayLabel = label ?? entry?.plainLabel ?? term;
  const text = explanation ?? entry?.explanation ?? '';
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const tooltipId = useId();

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  if (!text) {
    return <span className={className}>{displayLabel}</span>;
  }

  return (
    <span
      ref={wrapperRef}
      className={`relative inline-flex items-center gap-1 align-middle ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span>{displayLabel}</span>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        aria-label={`What does ${displayLabel} mean?`}
        className="inline-flex items-center justify-center w-5 h-5 rounded-full text-slate-500 hover:text-indigo-700 hover:bg-indigo-100/80 dark:text-slate-400 dark:hover:text-violet-200 dark:hover:bg-violet-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors cursor-pointer"
      >
        <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 sm:w-72 p-3 rounded-xl text-left text-xs leading-relaxed font-normal normal-case tracking-normal bg-[#F7F6F8] text-[#696579] border border-[#DCD8E8] shadow-lg shadow-[#252238]/12 dark:bg-[#0f1631] dark:text-slate-200 dark:border-violet-400/35 dark:shadow-black/50 z-50"
        >
          <span className="block font-semibold text-[#252238] dark:text-white mb-0.5">
            {entry ? `${entry.plainLabel} (${entry.term})` : displayLabel}
          </span>
          <span>{text}</span>
        </span>
      )}
    </span>
  );
}

export function SimpleWordsToggle({
  title = 'Explain this in simple words',
  children,
  defaultOpen = false,
  className = '',
}: {
  title?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <div
      className={`rounded-xl border border-indigo-200/70 bg-indigo-50/60 dark:border-violet-400/25 dark:bg-violet-500/[0.08] overflow-hidden ${className}`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={contentId}
        className="w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between gap-3 text-left text-sm font-medium text-indigo-900 hover:bg-indigo-100/60 dark:text-violet-100 dark:hover:bg-violet-500/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 cursor-pointer"
      >
        <span className="inline-flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-indigo-600 dark:text-violet-300 shrink-0" aria-hidden="true" />
          <span>{title}</span>
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-indigo-600 dark:text-violet-300 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-4 h-4 text-indigo-600 dark:text-violet-300 shrink-0" aria-hidden="true" />
        )}
      </button>
      {open && (
        <div
          id={contentId}
          className="px-4 pb-4 pt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200 border-t border-indigo-200/50 dark:border-violet-400/15 space-y-2"
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function MetricGuideCard({
  label,
  score,
  whatItMeans,
  whyItMatters,
  nextStep,
  className = '',
}: {
  label: string;
  score?: number | null;
  whatItMeans: string;
  whyItMatters: string;
  nextStep: string;
  className?: string;
}) {
  const status = getPlainStatus(score);

  return (
    <div
      className={`rounded-xl border border-slate-200/90 bg-white/90 dark:border-white/10 dark:bg-white/[0.04] p-4 shadow-sm shadow-indigo-950/[0.03] dark:shadow-none ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-indigo-600 dark:text-violet-300 shrink-0" aria-hidden="true" />
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{label}</h4>
        </div>
        <PlainStatusBadge score={score} />
      </div>
      <div className="grid sm:grid-cols-3 gap-3 text-xs sm:text-sm leading-relaxed">
        <div>
          <p className="font-semibold text-slate-900 dark:text-white mb-0.5">What it means</p>
          <p className="text-slate-600 dark:text-slate-300">{whatItMeans}</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-white mb-0.5">Why it matters</p>
          <p className="text-slate-600 dark:text-slate-300">{whyItMatters}</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-white mb-0.5">
            What to do next ({status.kind === 'strong' ? 'Good sign' : status.kind === 'improve' ? 'Watch closely' : status.kind === 'risk' ? 'Needs action' : 'Check first'})
          </p>
          <p className="text-slate-600 dark:text-slate-300">{nextStep}</p>
        </div>
      </div>
    </div>
  );
}

export function ScoreDisclaimerBanner({ className = '' }: { className?: string }) {
  return (
    <div
      role="note"
      className={`flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 text-xs sm:text-sm text-amber-900 dark:border-amber-400/25 dark:bg-amber-500/[0.08] dark:text-amber-100 leading-relaxed ${className}`}
    >
      <Info className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
      <p>
        <strong className="font-semibold">Good to know:</strong> This AI score is a helpful starting guide based on available patterns and market research — it does <strong className="font-semibold">not</strong> guarantee startup success. Always double-check big decisions by talking to real customers.
      </p>
    </div>
  );
}
