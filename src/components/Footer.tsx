import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#EFEDF2] dark:bg-[#030510] text-[#696579] dark:text-slate-300 border-t border-[#DCD8E8] dark:border-violet-500/15 transition-colors">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 58%, #06b6d4 100%)',
                }}
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
                  <path
                    d="M5 6.5L12 18.5L19 6.5"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="7.5" r="1.8" fill="#67E8F9" />
                </svg>
              </div>
              <span className="font-bold text-lg text-slate-900 dark:text-white font-['Space_Grotesk',sans-serif] tracking-tight">
                VentureLens AI
              </span>
            </Link>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
              Simple AI tools to help anyone test a business idea, understand customers, check competitors, and plan next steps before spending time and money.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/features" className="hover:text-indigo-700 dark:hover:text-white transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-indigo-700 dark:hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-indigo-700 dark:hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-indigo-700 dark:hover:text-white transition-colors">
                  Compare Ideas
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
              What You Can Check
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>Idea Score & Feedback</li>
              <li>Market Size & Demand</li>
              <li>Similar Competitors</li>
              <li>Cost & Income Estimates</li>
              <li>Easy-to-Share Reports</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Privacy & Support
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <ShieldCheck className="w-4 h-4 text-sky-600 dark:text-cyan-400 shrink-0" />
                <span>Private Account Data</span>
              </li>
              <li>Ideas stay in your account</li>
              <li>Clear, honest AI guidance</li>
              <li>
                <Link to="/new-analysis" className="font-medium text-indigo-700 hover:text-indigo-900 dark:text-violet-300 dark:hover:text-white transition-colors">
                  Check My Idea
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} VentureLens AI. All rights reserved. AI reports are guidance, not guarantees.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">
              About
            </Link>
            <Link to="/pricing" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">
              Pricing
            </Link>
            <Link to="/how-it-works" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">
              How It Works
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
