import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAnalysis } from '../context/AnalysisContext';
import { ThemeToggle } from './ThemeToggle';
import { Z_INDEX } from '../constants/zIndex';
import {
  PlusCircle,
  BarChart3,
  History,
  GitCompare,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Mic,
  Home,
  Sparkles,
} from 'lucide-react';

const PUBLIC_DARK_ROUTES = new Set(['/', '/features', '/how-it-works', '/pricing', '/about']);

export const Navbar: React.FC = () => {
  const { user, profile, signOut } = useAuth();
  const { selectedCompareIds } = useAnalysis();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const isPublicDark = PUBLIC_DARK_ROUTES.has(location.pathname);
  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setUserMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setUserMenuOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    await signOut();
    setUserMenuOpen(false);
    setMobileMenuOpen(false);
    navigate('/');
  };

  const navLinks = user && !isPublicDark
    ? [
        { name: 'Dashboard', path: '/dashboard', icon: BarChart3 },
        { name: 'History', path: '/history', icon: History },
        {
          name: 'Compare',
          path: '/compare',
          icon: GitCompare,
          badge: selectedCompareIds.length > 0 ? selectedCompareIds.length : null,
        },
      ]
    : [
        { name: 'Features', path: '/features' },
        { name: 'How It Works', path: '/how-it-works' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'About', path: '/about' },
      ];

  const brandMark = (
    <Link
      to="/"
      className="flex items-center gap-2.5 group shrink-0 whitespace-nowrap"
      id="nav-brand-logo"
      aria-label="Go to VentureLens AI home"
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
        style={{
          background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 58%, #06b6d4 100%)',
          boxShadow: '0 6px 18px -6px rgba(124, 58, 237, 0.7)',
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
      <span className="font-bold text-[17px] tracking-tight font-['Space_Grotesk',sans-serif] whitespace-nowrap text-slate-900 dark:text-white">
        VentureLens AI
      </span>
    </Link>
  );

  // Floating translucent navigation bar on public pages (adapts to Light & Dark themes)
  if (isPublicDark) {
    return (
      <header className={`fixed top-0 inset-x-0 ${Z_INDEX.GLOBAL_NAV} px-3 sm:px-6 pt-3 pointer-events-none`}>
        <div
          className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl transition-all duration-300 backdrop-blur-xl ${
            scrolled
              ? 'bg-white/92 dark:bg-[#070b1d]/88 border border-purple-200/80 dark:border-violet-400/25 shadow-[0_14px_36px_-18px_rgba(76,29,149,0.22)] dark:shadow-[0_16px_45px_-16px_rgba(0,0,0,0.9)]'
              : 'bg-white/80 dark:bg-[#090e24]/68 border border-purple-200/60 dark:border-white/12 shadow-[0_10px_28px_-16px_rgba(76,29,149,0.16)] dark:shadow-[0_12px_36px_-18px_rgba(0,0,0,0.8)]'
          }`}
        >
          <div className="flex items-center justify-between gap-4 h-14 sm:h-[60px] px-4 sm:px-5">
            {brandMark}

            {/* Center Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className={`relative text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors py-1.5 ${
                      active
                        ? 'text-indigo-700 dark:text-white font-semibold'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {link.name}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 dark:from-violet-400 dark:via-indigo-400 dark:to-cyan-400"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                id="nav-voice-advisor-btn"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('open-advisor', { detail: { mode: 'voice' } }));
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium text-sky-800 hover:text-sky-950 bg-sky-50 hover:bg-sky-100 border border-sky-200 dark:text-cyan-200 dark:hover:text-white dark:bg-cyan-500/10 dark:hover:bg-cyan-500/20 dark:border-cyan-400/25 dark:hover:border-cyan-400/45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Talk to Voice Advisor"
              >
                <Mic className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-300" />
                <span>Voice Advisor</span>
              </button>

              <ThemeToggle id="nav-public-theme-toggle-desktop" />

              {user ? (
                <Link
                  to="/dashboard"
                  id="nav-btn-dashboard"
                  className="text-[13px] font-medium text-slate-700 hover:text-indigo-700 dark:text-slate-200 dark:hover:text-white px-2.5 py-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  Dashboard
                </Link>
              ) : (
                <Link
                  to="/login"
                  id="nav-btn-login"
                  className="text-[13px] font-medium text-slate-700 hover:text-indigo-700 dark:text-slate-200 dark:hover:text-white px-2.5 py-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  Log in
                </Link>
              )}

              <Link
                to="/new-analysis"
                id="nav-btn-signup"
                className="vl-btn-primary text-white px-4 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap shrink-0"
              >
                Check My Idea
              </Link>
            </div>

            {/* Mobile menu controls */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <ThemeToggle id="nav-public-theme-toggle-mobile" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                id="mobile-menu-toggle-btn"
                className="w-11 h-11 flex items-center justify-center rounded-xl text-slate-700 hover:text-slate-950 hover:bg-purple-100/70 dark:text-slate-200 dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div
              id="mobile-nav-menu"
              className="lg:hidden border-t border-purple-200/60 dark:border-white/10 px-4 pt-3 pb-5 space-y-2 rounded-b-2xl bg-white/98 dark:bg-[#070b1d]/96"
            >
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2.5 min-h-[44px] rounded-xl text-sm font-medium transition-colors ${
                  isActive('/')
                    ? 'bg-indigo-50 text-indigo-800 dark:bg-violet-500/20 dark:text-white'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5'
                }`}
              >
                <Home className="w-4 h-4" />
                <span>Home</span>
              </Link>

              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center px-3 py-2.5 min-h-[44px] rounded-xl text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'bg-indigo-50 text-indigo-800 dark:bg-violet-500/20 dark:text-white'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-col gap-2">
                <button
                  type="button"
                  id="mobile-nav-voice-advisor-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    window.dispatchEvent(new CustomEvent('open-advisor', { detail: { mode: 'voice' } }));
                  }}
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-xl text-sm font-medium text-sky-900 bg-sky-50 border border-sky-200 hover:bg-sky-100 dark:text-cyan-100 dark:bg-cyan-500/15 dark:border-cyan-400/30 dark:hover:bg-cyan-500/25 transition-colors cursor-pointer"
                >
                  <Mic className="w-4 h-4 text-sky-600 dark:text-cyan-300" />
                  <span>Voice Advisor</span>
                </button>

                {user ? (
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full min-h-[44px] flex items-center justify-center rounded-xl text-sm font-medium text-slate-800 border border-slate-300 hover:bg-slate-50 dark:text-slate-200 dark:border-white/15 dark:hover:bg-white/5 transition-colors"
                  >
                    Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full min-h-[44px] flex items-center justify-center rounded-xl text-sm font-medium text-slate-800 border border-slate-300 hover:bg-slate-50 dark:text-slate-200 dark:border-white/15 dark:hover:bg-white/5 transition-colors"
                  >
                    Log in
                  </Link>
                )}

                <Link
                  to="/new-analysis"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full min-h-[44px] flex items-center justify-center rounded-xl text-sm font-semibold text-white vl-btn-primary"
                >
                  Check My Idea
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>
    );
  }

  // Authenticated / Utility App Header — preserves dual-theme compatibility & full workspace controls
  return (
    <header
      className={`sticky top-0 ${Z_INDEX.GLOBAL_NAV} bg-white/90 dark:bg-[#070b1d]/90 backdrop-blur-md border-b border-slate-200 dark:border-violet-500/20 transition-colors`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-16">
          <div className="flex items-center gap-8 min-w-0">
            {brandMark}

            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => {
                const Icon = (link as any).icon;
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-indigo-50 dark:bg-violet-500/15 text-indigo-700 dark:text-violet-200 font-semibold ring-1 ring-indigo-500/20 dark:ring-violet-400/30'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                    }`}
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    <span>{link.name}</span>
                    {link.badge && (
                      <span className="bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full tabular-nums">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              id="nav-voice-advisor-btn"
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-advisor', { detail: { mode: 'voice' } }));
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-400/30 hover:bg-cyan-100 dark:hover:bg-cyan-500/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Launch Voice Advisor"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>Voice Advisor</span>
            </button>

            <ThemeToggle id="nav-theme-toggle-desktop" />

            {user ? (
              <>
                <Link
                  to="/new-analysis"
                  id="nav-btn-new-analysis"
                  className="flex items-center gap-1.5 vl-btn-primary text-white px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Validate Idea</span>
                </Link>

                <div className="relative" ref={userMenuRef}>
                  <button
                    type="button"
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    id="nav-user-dropdown-btn"
                    aria-label="Open user menu"
                    aria-expanded={userMenuOpen}
                    className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors text-left cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-violet-500/25 text-indigo-700 dark:text-violet-200 flex items-center justify-center font-bold text-xs border border-indigo-200 dark:border-violet-400/40 shrink-0">
                      {profile?.full_name?.charAt(0) || user.email?.charAt(0).toUpperCase() || 'F'}
                    </div>
                    <div className="hidden xl:flex flex-col text-xs leading-tight">
                      <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[120px]">
                        {profile?.full_name || 'Founder'}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 text-[10px] truncate max-w-[120px]">
                        {user.email}
                      </span>
                    </div>
                  </button>

                  {userMenuOpen && (
                    <div
                      role="menu"
                      aria-orientation="vertical"
                      aria-labelledby="nav-user-dropdown-btn"
                      className={`absolute right-0 mt-2 w-56 rounded-xl bg-white dark:bg-[#0b1026] shadow-xl border border-slate-200 dark:border-violet-500/25 py-1.5 ${Z_INDEX.NAV_DROPDOWN}`}
                    >
                      <div className="px-4 py-2 border-b border-slate-100 dark:border-white/10">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Signed in as</p>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{user.email}</p>
                        <p className="text-[11px] text-indigo-600 dark:text-violet-300 font-medium mt-0.5">
                          {profile?.organization || 'Founder'}
                        </p>
                      </div>

                      <Link
                        to="/profile"
                        id="dropdown-link-profile"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                      >
                        <User className="w-4 h-4 text-slate-400" />
                        <span>Founder Profile</span>
                      </Link>

                      <Link
                        to="/settings"
                        id="dropdown-link-settings"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                      >
                        <Settings className="w-4 h-4 text-slate-400" />
                        <span>Settings</span>
                      </Link>

                      <div className="border-t border-slate-100 dark:border-white/10 my-1" />

                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        id="dropdown-btn-logout"
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-left transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign out</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  id="nav-btn-login"
                  className="text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/new-analysis"
                  id="nav-btn-signup"
                  className="vl-btn-primary text-white px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  Validate My Idea
                </Link>
              </div>
            )}
          </div>

          <div className="flex md:hidden items-center gap-2 shrink-0">
            <ThemeToggle id="nav-theme-toggle-mobile" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-b border-slate-200 dark:border-violet-500/20 bg-white dark:bg-[#070b1d] px-4 pt-2 pb-6 space-y-3"
        >
          <div className="space-y-1">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>

            {navLinks.map((link) => {
              const Icon = (link as any).icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium ${
                    isActive(link.path)
                      ? 'bg-indigo-50 dark:bg-violet-500/15 text-indigo-700 dark:text-violet-200 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {Icon && <Icon className="w-4 h-4" />}
                    <span>{link.name}</span>
                  </div>
                  {link.badge && (
                    <span className="bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex flex-col gap-2">
            <button
              type="button"
              id="mobile-nav-ai-advisor-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                window.dispatchEvent(new CustomEvent('open-advisor', { detail: { mode: 'chat' } }));
              }}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 vl-btn-primary text-white rounded-lg text-sm font-semibold cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch AI Advisor</span>
            </button>

            <button
              type="button"
              id="mobile-nav-voice-advisor-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                window.dispatchEvent(new CustomEvent('open-advisor', { detail: { mode: 'voice' } }));
              }}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg text-sm font-semibold cursor-pointer"
            >
              <Mic className="w-4 h-4" />
              <span>Voice Advisor</span>
            </button>

            {user ? (
              <>
                <Link
                  to="/new-analysis"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full min-h-[44px] flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Validate Idea</span>
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 min-h-[44px] text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-lg"
                >
                  <User className="w-4 h-4 text-slate-400" />
                  <span>Founder Profile</span>
                </Link>
                <Link
                  to="/settings"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 min-h-[44px] text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-lg"
                >
                  <Settings className="w-4 h-4 text-slate-400" />
                  <span>Settings</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-3 py-2.5 min-h-[44px] text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg text-left cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign out</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full min-h-[44px] flex items-center justify-center border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/new-analysis"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full min-h-[44px] flex items-center justify-center vl-btn-primary text-white rounded-lg text-sm font-semibold"
                >
                  Validate My Idea
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
