import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { getApiUrl } from '../lib/apiConfig';
import { Compass, AlertCircle, Loader2, ArrowRight } from 'lucide-react';

export const AuthCallbackPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    async function handleAuthCallback() {
      try {
        // 1. Check for error parameters in query string or hash fragment
        const searchParams = new URLSearchParams(location.search);
        const hashParams = new URLSearchParams(location.hash.replace(/^#/, ''));

        const errorParam = searchParams.get('error') || hashParams.get('error');
        const errorDescription =
          searchParams.get('error_description') || hashParams.get('error_description');

        if (errorParam || errorDescription) {
          let userMessage = errorDescription || errorParam || 'Authentication failed.';
          if (userMessage.includes('access_denied') || userMessage.includes('cancelled')) {
            userMessage = 'Google sign-in was cancelled. You can try again whenever you are ready.';
          } else if (userMessage.includes('provider is not enabled') || userMessage.includes('Unsupported provider')) {
            userMessage =
              'Google sign-in provider is not enabled in your Supabase project. Please enable Google under Authentication -> Providers -> Google in your Supabase Dashboard.';
          }

          if (isMounted) {
            setError(userMessage);
            setProcessing(false);
          }
          return;
        }

        // 2. Handle Supabase session exchange
        if (isSupabaseConfigured && supabase) {
          // If PKCE authorization code is present in query string
          const code = searchParams.get('code');
          if (code) {
            const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
            if (exchangeError) {
              console.warn('[AuthCallback] exchangeCodeForSession error:', exchangeError.message);
              // Fallback to checking active session
            }
          }

          // Retrieve active session
          const { data: { session }, error: sessionError } = await supabase.auth.getSession();

          if (sessionError) {
            if (isMounted) {
              setError(sessionError.message || 'Could not establish session.');
              setProcessing(false);
            }
            return;
          }

          if (session?.user) {
            // Asynchronously log audit event for Google login
            try {
              fetch(getApiUrl('/api/audit/event'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  eventType: 'login',
                  userEmail: session.user.email,
                  userId: session.user.id,
                  metadata: { provider: 'google', mode: 'oauth' },
                }),
              }).catch(() => {});
            } catch {
              // ignore
            }

            // Successfully authenticated - navigate to dashboard
            if (isMounted) {
              navigate('/dashboard', { replace: true });
            }
            return;
          }
        }

        // 3. Fallback: Wait up to 3 seconds for onAuthStateChange listener to fire
        let attempts = 0;
        const interval = setInterval(async () => {
          attempts++;
          if (isSupabaseConfigured && supabase) {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
              clearInterval(interval);
              if (isMounted) {
                navigate('/dashboard', { replace: true });
              }
              return;
            }
          }

          if (attempts >= 10) {
            clearInterval(interval);
            if (isMounted) {
              setError('Unable to verify Google authentication session. Please try signing in again.');
              setProcessing(false);
            }
          }
        }, 300);

        return () => clearInterval(interval);
      } catch (err: any) {
        console.error('[AuthCallback] Unexpected error:', err);
        if (isMounted) {
          setError(err?.message || 'An unexpected error occurred during Google authentication.');
          setProcessing(false);
        }
      }
    }

    handleAuthCallback();

    return () => {
      isMounted = false;
    };
  }, [location, navigate]);

  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
            <Compass className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-2xl text-slate-900 dark:text-white tracking-tight font-['Space_Grotesk',sans-serif]">
            VentureLens AI
          </span>
        </Link>

        <div className="bg-white dark:bg-slate-900 py-8 px-6 shadow-sm rounded-2xl border border-slate-200 dark:border-slate-800 sm:px-10 transition-colors">
          {processing ? (
            <div className="flex flex-col items-center justify-center py-6 space-y-4">
              <Loader2 className="w-8 h-8 animate-spin text-indigo-600 dark:text-indigo-400" />
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Completing Google Authentication
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Verifying your account and preparing your founder workspace...
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="space-y-4 py-2">
              <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/60 flex items-start gap-3 text-xs text-rose-700 dark:text-rose-300 text-left">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                <div className="space-y-1">
                  <p className="font-bold">Authentication Error</p>
                  <p className="leading-relaxed">{error}</p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <Link
                  to="/login"
                  replace
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-colors"
                >
                  <span>Return to Sign In</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  Home
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
