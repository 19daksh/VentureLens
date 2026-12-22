import React, { useEffect, useState } from 'react';

interface ScoreBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showLabel?: boolean;
}

export const ScoreBadge: React.FC<ScoreBadgeProps> = ({ score, size = 'md', showLabel = false }) => {
  const [displayScore, setDisplayScore] = useState<number>(0);

  useEffect(() => {
    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayScore(score);
      return;
    }

    // Smooth count-up animation
    let startTimestamp: number | null = null;
    const duration = 650; // ms
    let frameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // easeOutCubic
      const ease = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(ease * score));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplayScore(score);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [score]);

  const getTheme = (val: number) => {
    if (val >= 80) {
      return {
        bg: 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:shadow-emerald-500/10',
        ring: 'text-emerald-600 dark:text-emerald-400',
        label: 'Strong Opportunity',
        color: 'text-emerald-700 dark:text-emerald-300',
        glow: 'shadow-xs hover:shadow-emerald-500/20',
      };
    }
    if (val >= 65) {
      return {
        bg: 'bg-blue-50 dark:bg-blue-950/70 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 hover:shadow-blue-500/10',
        ring: 'text-blue-600 dark:text-blue-400',
        label: 'Good Potential',
        color: 'text-blue-700 dark:text-blue-300',
        glow: 'shadow-xs hover:shadow-blue-500/20',
      };
    }
    if (val >= 50) {
      return {
        bg: 'bg-amber-50 dark:bg-amber-950/70 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 hover:shadow-amber-500/10',
        ring: 'text-amber-600 dark:text-amber-400',
        label: 'Needs Improvement',
        color: 'text-amber-700 dark:text-amber-300',
        glow: 'shadow-xs hover:shadow-amber-500/20',
      };
    }
    return {
      bg: 'bg-rose-50 dark:bg-rose-950/70 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:shadow-rose-500/10',
      ring: 'text-rose-600 dark:text-rose-400',
      label: 'High Risk',
      color: 'text-rose-700 dark:text-rose-300',
      glow: 'shadow-xs hover:shadow-rose-500/20',
    };
  };

  const theme = getTheme(score);

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 font-bold',
    md: 'text-sm px-2.5 py-1 font-bold',
    lg: 'text-base px-3.5 py-1.5 font-extrabold',
    xl: 'text-2xl px-5 py-3 font-extrabold tracking-tight',
  };

  return (
    <div className="inline-flex items-center gap-2">
      <span
        id={`score-badge-${score}`}
        className={`inline-flex items-center rounded-lg border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md cursor-default ${theme.bg} ${theme.glow} ${sizeClasses[size]}`}
      >
        <span className="tabular-nums transition-all">{displayScore}</span>
        <span className="text-[0.72em] font-bold ml-0.5 tracking-tight text-current/90">/100</span>
      </span>
      {showLabel && (
        <span className={`text-xs font-semibold ${theme.color}`}>
          {theme.label}
        </span>
      )}
    </div>
  );
};
