import React from 'react';

export type FeatureVisualType =
  | 'analysis'
  | 'market'
  | 'competitors'
  | 'financials'
  | 'advisor'
  | 'reports';

interface FeatureIcon3DProps {
  type: FeatureVisualType;
  className?: string;
}

export const FeatureIcon3D: React.FC<FeatureIcon3DProps> = ({ type, className = '' }) => {
  const palette: Record<FeatureVisualType, { a: string; b: string; glow: string }> = {
    analysis: { a: '#8b5cf6', b: '#4f46e5', glow: 'rgba(124, 58, 237, 0.28)' },
    market: { a: '#0ea5e9', b: '#4f46e5', glow: 'rgba(14, 165, 233, 0.26)' },
    competitors: { a: '#a855f7', b: '#4338ca', glow: 'rgba(168, 85, 247, 0.28)' },
    financials: { a: '#06b6d4', b: '#6d28d9', glow: 'rgba(6, 182, 212, 0.26)' },
    advisor: { a: '#6366f1', b: '#a855f7', glow: 'rgba(99, 102, 241, 0.3)' },
    reports: { a: '#6366f1', b: '#0ea5e9', glow: 'rgba(99, 102, 241, 0.26)' },
  };

  const c = palette[type];
  const gradId = `vl-ico-${type}`;

  return (
    <div
      className={`relative w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#F7F6F8] to-[#EAE8EF] dark:from-[#192148] dark:to-[#0a0e22] border border-[#DCD8E8] dark:border-violet-400/30 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 ${className}`}
      style={{
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.22), 0 12px 24px -12px ${c.glow}`,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-1 rounded-xl opacity-30 dark:opacity-45 group-hover:opacity-65 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at 30% 25%, ${c.a}55, transparent 70%)`,
        }}
      />

      <svg
        viewBox="0 0 48 48"
        className="relative w-8 h-8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={c.a} />
            <stop offset="100%" stopColor={c.b} />
          </linearGradient>
        </defs>

        {type === 'analysis' && (
          <>
            <polygon
              points="24,5 41,14.5 41,33.5 24,43 7,33.5 7,14.5"
              stroke={`url(#${gradId})`}
              strokeWidth="2.1"
              fill={c.b}
              fillOpacity="0.16"
            />
            <polygon
              points="24,12 34,17.5 34,30.5 24,36 14,30.5 14,17.5"
              stroke={c.a}
              strokeWidth="1.6"
              fill={c.a}
              fillOpacity="0.2"
            />
            <path
              d="M24 12V24M24 24L34 17.5M24 24L14 17.5M24 24V36"
              className="stroke-indigo-700/70 dark:stroke-indigo-100/80"
              strokeWidth="1.5"
            />
            <circle cx="24" cy="24" r="3" className="fill-indigo-600 dark:fill-white" />
          </>
        )}

        {type === 'market' && (
          <>
            <circle cx="24" cy="24" r="17" stroke={`url(#${gradId})`} strokeWidth="2" strokeOpacity="0.75" />
            <ellipse cx="24" cy="24" rx="17" ry="7" stroke={c.a} strokeWidth="1.6" fill={c.b} fillOpacity="0.12" />
            <ellipse cx="24" cy="24" rx="7" ry="17" stroke={c.b} strokeWidth="1.6" />
            <circle cx="33" cy="17" r="3.2" fill={c.a} />
            <circle cx="16" cy="29" r="2.3" className="fill-sky-600 dark:fill-sky-100" />
          </>
        )}

        {type === 'competitors' && (
          <>
            <path d="M24 7L39 15L24 23L9 15L24 7Z" fill={c.a} fillOpacity="0.28" stroke={c.a} strokeWidth="1.7" />
            <path d="M9 24L24 32L39 24" stroke={`url(#${gradId})`} strokeWidth="2.1" strokeLinecap="round" />
            <path d="M9 32L24 40L39 32" stroke={c.b} strokeWidth="2.1" strokeLinecap="round" strokeOpacity="0.8" />
            <circle cx="24" cy="15" r="2.8" className="fill-violet-700 dark:fill-white" />
          </>
        )}

        {type === 'financials' && (
          <>
            <rect x="7" y="27" width="7" height="14" rx="2" fill={c.b} fillOpacity="0.38" stroke={c.b} strokeWidth="1.5" />
            <rect x="20.5" y="19" width="7" height="22" rx="2" fill={c.a} fillOpacity="0.38" stroke={c.a} strokeWidth="1.5" />
            <rect x="34" y="10" width="7" height="31" rx="2" fill={`url(#${gradId})`} fillOpacity="0.55" className="stroke-indigo-700 dark:stroke-sky-100" strokeWidth="1.4" />
            <path d="M8 21L23 13L38 6" className="stroke-indigo-800 dark:stroke-white" strokeWidth="1.9" strokeLinecap="round" />
            <circle cx="38" cy="6" r="2.4" fill={c.a} />
          </>
        )}

        {type === 'advisor' && (
          <>
            <circle cx="24" cy="24" r="14" stroke={`url(#${gradId})`} strokeWidth="1.7" strokeDasharray="3 3" />
            <path
              d="M24 10L29 19L38 24L29 29L24 38L19 29L10 24L19 19L24 10Z"
              fill={`url(#${gradId})`}
              fillOpacity="0.34"
              className="stroke-indigo-700 dark:stroke-indigo-100"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="24" cy="24" r="3.4" className="fill-indigo-700 dark:fill-white" />
          </>
        )}

        {type === 'reports' && (
          <>
            <rect x="11" y="6" width="26" height="34" rx="4" fill={c.b} fillOpacity="0.18" stroke={`url(#${gradId})`} strokeWidth="1.9" />
            <path d="M17 15H31M17 21H31M17 27H25" className="stroke-indigo-700 dark:stroke-indigo-100" strokeWidth="1.9" strokeLinecap="round" />
            <circle cx="33" cy="34" r="6" className="fill-white dark:fill-[#090e24]" stroke={c.a} strokeWidth="1.9" />
            <path d="M30.5 34L32.2 35.8L35.8 32" stroke={c.a} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>
    </div>
  );
};
