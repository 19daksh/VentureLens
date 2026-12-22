import React from 'react';

interface AmbientBackdropProps {
  variant?: 'hero' | 'page';
}

export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({ variant = 'page' }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F3F2F5] dark:bg-[#040714] transition-colors duration-200"
    >
      {/* Top violet/lavender atmospheric wash */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1100px] h-[720px] rounded-full opacity-55 dark:opacity-55 vl-animate-drift"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(103, 87, 232, 0.16) 0%, rgba(81, 65, 217, 0.08) 44%, transparent 72%)',
        }}
      />

      {/* Right indigo/cyan accent glow */}
      <div
        className="absolute top-[28%] -right-48 w-[760px] h-[760px] rounded-full opacity-45 dark:opacity-45"
        style={{
          background:
            'radial-gradient(circle at center, rgba(103, 87, 232, 0.13) 0%, rgba(81, 65, 217, 0.06) 45%, transparent 70%)',
        }}
      />

      {/* Left soft lavender/indigo glow */}
      <div
        className="absolute top-[60%] -left-48 w-[720px] h-[720px] rounded-full opacity-40 dark:opacity-40"
        style={{
          background:
            'radial-gradient(circle at center, rgba(124, 111, 224, 0.11) 0%, rgba(81, 65, 217, 0.07) 48%, transparent 72%)',
        }}
      />

      {variant === 'hero' && (
        <div
          className="absolute inset-0 opacity-65 dark:opacity-60 vl-grid-bg"
          style={{
            maskImage:
              'radial-gradient(ellipse 80% 60% at 50% 24%, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.14) 65%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 60% at 50% 24%, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.14) 65%, transparent 100%)',
          }}
        />
      )}

      {/* Top vignette for navbar legibility */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#F3F2F5]/90 to-transparent dark:from-[#040714]/85 dark:to-transparent" />
    </div>
  );
};
