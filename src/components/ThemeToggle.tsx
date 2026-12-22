import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Monitor } from 'lucide-react';

interface ThemeToggleProps {
  variant?: 'icon' | 'segmented';
  className?: string;
  id?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  variant = 'icon',
  className = '',
  id = 'theme-toggle-btn',
}) => {
  const { theme, preference, setTheme, toggleTheme, isDark } = useTheme();

  if (variant === 'segmented') {
    return (
      <div
        id={id}
        className={`inline-flex items-center p-1 rounded-xl bg-[#EAE8EF] dark:bg-slate-800 border border-[#DCD8E8] dark:border-slate-700 text-xs ${className}`}
      >
        <button
          type="button"
          onClick={() => setTheme('light')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
            preference === 'light'
              ? 'bg-[#F7F6F8] dark:bg-slate-700 text-[#252238] dark:text-white shadow-xs font-semibold'
              : 'text-[#696579] dark:text-slate-400 hover:text-[#252238] dark:hover:text-white'
          }`}
          title="Light Theme"
        >
          <Sun className="w-3.5 h-3.5" />
          <span>Light</span>
        </button>

        <button
          type="button"
          onClick={() => setTheme('dark')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
            preference === 'dark'
              ? 'bg-[#F7F6F8] dark:bg-slate-700 text-[#252238] dark:text-white shadow-xs font-semibold'
              : 'text-[#696579] dark:text-slate-400 hover:text-[#252238] dark:hover:text-white'
          }`}
          title="Dark Theme"
        >
          <Moon className="w-3.5 h-3.5" />
          <span>Dark</span>
        </button>

        <button
          type="button"
          onClick={() => setTheme('system')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
            preference === 'system'
              ? 'bg-[#F7F6F8] dark:bg-slate-700 text-[#252238] dark:text-white shadow-xs font-semibold'
              : 'text-[#696579] dark:text-slate-400 hover:text-[#252238] dark:hover:text-white'
          }`}
          title="System Preference"
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>System</span>
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      id={id}
      onClick={toggleTheme}
      className={`relative inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#DCD8E8] dark:border-slate-700 bg-[#F7F6F8] dark:bg-slate-800/80 text-[#696579] dark:text-slate-300 hover:text-[#252238] dark:hover:text-white hover:bg-[#EAE8EF] dark:hover:bg-slate-700 shadow-2xs transition-colors focus:outline-none focus:ring-2 focus:ring-[#5141D9] ${className}`}
      title={isDark ? 'Switch to Light theme' : 'Switch to Dark theme'}
      aria-label={isDark ? 'Switch to Light theme' : 'Switch to Dark theme'}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-400 transition-transform duration-200 rotate-0 hover:rotate-45" />
      ) : (
        <Moon className="w-4 h-4 text-[#252238] transition-transform duration-200 rotate-0 hover:-rotate-12" />
      )}
    </button>
  );
};
