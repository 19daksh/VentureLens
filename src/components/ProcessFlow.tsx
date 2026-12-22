import React, { useEffect, useRef, useState } from 'react';
import { Lightbulb, Cpu, Globe2, FileCheck2 } from 'lucide-react';
import { TiltCard } from './TiltCard';

interface ProcessStep {
  number: string;
  title: string;
  desc: string;
  icon: React.ElementType;
  accent: string;
}

const STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Describe Your Idea',
    desc: 'Write your idea in simple everyday words — who it helps and what problem it solves.',
    icon: Lightbulb,
    accent: '#7c3aed',
  },
  {
    number: '02',
    title: 'Let AI Check It',
    desc: 'Our AI looks at customer demand, realistic costs, risks, and how easy it is to start.',
    icon: Cpu,
    accent: '#4f46e5',
  },
  {
    number: '03',
    title: 'See Market & Competitors',
    desc: 'Find out who already offers something similar and where your best opening is.',
    icon: Globe2,
    accent: '#0284c7',
  },
  {
    number: '04',
    title: 'Get Clear Next Steps',
    desc: 'Read an easy summary, simple money estimates, and a step-by-step plan to test it.',
    icon: FileCheck2,
    accent: '#0891b2',
  },
];

export const ProcessFlow: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-6xl mx-auto">
      {/* Horizontal connector (desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-[34px] left-[8%] right-[8%] h-[2px] overflow-hidden rounded-full bg-indigo-200/80 dark:bg-white/10"
      >
        <div
          className="h-full w-40 rounded-full"
          style={{
            background: 'linear-gradient(90deg, transparent, #8b5cf6, #0ea5e9, transparent)',
            animation: isVisible ? 'vlFlowHorizontal 4.2s ease-in-out infinite' : 'none',
          }}
        />
      </div>

      {/* Vertical connector (mobile/tablet) */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute top-10 bottom-10 left-[31px] w-[2px] overflow-hidden rounded-full bg-indigo-200/80 dark:bg-white/10"
      >
        <div
          className="w-full h-24 rounded-full"
          style={{
            background: 'linear-gradient(180deg, transparent, #8b5cf6, #0ea5e9, transparent)',
            animation: isVisible ? 'vlFlowVertical 4s ease-in-out infinite' : 'none',
          }}
        />
      </div>

      {/* 4 Connected Step Nodes */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-5 items-stretch">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={step.number}
              style={{ transitionDelay: `${idx * 110}ms` }}
              className={`flex lg:flex-col items-start lg:items-center gap-5 lg:gap-6 transition-all duration-500 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="relative shrink-0">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center relative z-10 bg-[#F7F6F8] dark:bg-gradient-to-br dark:from-[#1c224e] dark:to-[#090d20] border border-[#DCD8E8] dark:border-violet-400/40 shadow-md shadow-[#252238]/10 dark:shadow-black/50"
                >
                  <Icon className="w-6 h-6" style={{ color: step.accent }} />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute -inset-1.5 rounded-[18px] opacity-15 dark:opacity-30 blur-md"
                  style={{ background: step.accent }}
                />
              </div>

              <TiltCard
                maxTilt={4}
                glowColor={`${step.accent}28`}
                className="flex-1 w-full vl-glass rounded-2xl hover:border-indigo-400/50 dark:hover:border-violet-400/50"
              >
                <div className="p-5 sm:p-6 h-full flex flex-col lg:text-center">
                  <span className="text-xs font-mono font-semibold tracking-wider tabular-nums text-indigo-700 dark:text-violet-300">
                    Step {step.number}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-2 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300/90 mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </TiltCard>
            </div>
          );
        })}
      </div>
    </div>
  );
};
