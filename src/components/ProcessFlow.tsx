import React, { useEffect, useRef, useState } from 'react';
import { Lightbulb, Cpu, LayoutDashboard, Share2 } from 'lucide-react';

interface ProcessStep {
  number: string;
  title: string;
  desc: string;
  icon: React.ElementType;
}

export const ProcessFlow: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const steps: ProcessStep[] = [
    {
      number: '01',
      title: 'Enter Your Idea',
      desc: 'Add your startup concept, target audience, and problem.',
      icon: Lightbulb,
    },
    {
      number: '02',
      title: 'AI Analysis',
      desc: 'Evaluate demand, market size, competition, and risks.',
      icon: Cpu,
    },
    {
      number: '03',
      title: 'Review Results',
      desc: 'Explore your scores, insights, and recommended MVP.',
      icon: LayoutDashboard,
    },
    {
      number: '04',
      title: 'Compare & Share',
      desc: 'Compare ideas and export your report.',
      icon: Share2,
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-5xl mx-auto py-4">
      {/* Animated Desktop Connector Line with Moving Light Pulse */}
      <div className="hidden lg:block absolute top-[52px] left-[10%] right-[10%] h-[2px] bg-slate-200 dark:bg-slate-800 pointer-events-none z-0">
        <div
          className={`h-full w-24 bg-gradient-to-r from-transparent via-indigo-500 to-transparent transition-opacity duration-700 ${
            isVisible ? 'opacity-100 animate-[flowLight_3s_ease-in-out_infinite]' : 'opacity-0'
          }`}
          style={{
            animation: 'flowLight 3s linear infinite',
          }}
        />
      </div>

      {/* Mobile/Tablet Vertical Connector Line */}
      <div className="lg:hidden absolute top-8 bottom-8 left-[31px] w-[2px] bg-slate-200 dark:bg-slate-800 pointer-events-none z-0">
        <div
          className={`w-full h-20 bg-gradient-to-b from-transparent via-indigo-500 to-transparent transition-opacity duration-700 ${
            isVisible ? 'opacity-100 animate-pulse' : 'opacity-0'
          }`}
        />
      </div>

      {/* Grid of 4 Steps */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={idx}
              style={{
                transitionDelay: `${idx * 140}ms`,
              }}
              className={`flex lg:flex-col items-start gap-4 p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300 transform ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {/* Step indicator with icon */}
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-950/80 dark:to-slate-800 border border-indigo-200/80 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-extrabold text-sm shadow-xs transition-transform group-hover:scale-105">
                  <Icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <span className="absolute -top-2 -right-2 text-[10px] font-black px-1.5 py-0.5 rounded-full bg-slate-900 text-white dark:bg-indigo-600">
                  {step.number}
                </span>
              </div>

              {/* Text content */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* CSS Keyframes for the flowing light pulse */}
      <style>{`
        @keyframes flowLight {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(1100%);
          }
        }
      `}</style>
    </div>
  );
};
