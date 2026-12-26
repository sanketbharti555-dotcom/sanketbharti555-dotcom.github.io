import React, { useEffect, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { siteSettings } from '../data/siteSettings';

interface NavbarProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isDark,
  onToggleTheme,
  onOpenSearch,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-warm-50/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-navy-950/90">
      {/* Reading progress indicator */}
      <div
        className="h-0.5 bg-gold-500 transition-[width] duration-150 dark:bg-gold-400"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-label="Page reading progress"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-lg focus:outline-none"
          aria-label="Sanket Bharti Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold-500/60 bg-navy-900 font-serif text-base font-bold tracking-wider text-warm-50 transition-transform group-hover:scale-105 dark:bg-navy-800">
            {siteSettings.monogram}
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-warm-50">
              Sanket Bharti
            </span>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
              Operations · AI · Systems
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {siteSettings.navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-navy-900 dark:text-gold-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-gold-500 dark:bg-gold-400" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-gold-500 hover:text-slate-900 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-gold-400"
            aria-label="Open global search (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-navy-800 dark:text-slate-400 sm:inline">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:border-gold-500 hover:text-slate-900 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-gold-400"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-warm-50 px-4 py-3 dark:border-slate-800 dark:bg-navy-950 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {siteSettings.navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-md px-3 py-2 text-sm font-medium ${
                  activeSection === item.id
                    ? 'bg-navy-900 text-warm-50 dark:bg-gold-500/20 dark:text-gold-300'
                    : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-navy-800'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
