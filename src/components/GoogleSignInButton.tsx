import React from 'react';
import { Loader2, AlertCircle } from 'lucide-react';

interface GoogleSignInButtonProps {
  onClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
  text?: string;
  id?: string;
  className?: string;
  disabledNotice?: string;
}

export const GoogleSignInButton: React.FC<GoogleSignInButtonProps> = ({
  onClick,
  loading = false,
  disabled = true, // Explicitly disabled until Google OAuth provider is enabled in Supabase dashboard
  text = 'Continue with Google (Setup in Progress)',
  id = 'google-signin-btn',
  className = '',
  disabledNotice = 'Google Sign-In is temporarily unavailable (OAuth provider activation is pending in Supabase). Please sign in using email & password or use the 1-Click Demo Founder Login below.',
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (disabled || loading) {
      return;
    }
    onClick?.();
  };

  return (
    <div className="w-full space-y-2">
      <button
        type="button"
        id={id}
        onClick={handleClick}
        disabled={disabled || loading}
        aria-label={text}
        aria-disabled="true"
        aria-busy={loading}
        title={disabled ? disabledNotice : text}
        className={`w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-2xs opacity-75 cursor-not-allowed select-none transition-all duration-150 ${className}`}
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-indigo-600 dark:text-indigo-400" />
            <span>Connecting to Google...</span>
          </>
        ) : (
          <>
            {/* Official Google "G" 4-color SVG */}
            <svg
              className="w-4 h-4 shrink-0 opacity-75 grayscale-25"
              viewBox="0 0 24 24"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
              />
            </svg>
            <span>{text}</span>
          </>
        )}
      </button>

      {disabled && disabledNotice && (
        <div className="flex items-start gap-2 px-3 py-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/50 text-[11px] text-amber-800 dark:text-amber-300">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
          <span className="leading-tight">{disabledNotice}</span>
        </div>
      )}
    </div>
  );
};


