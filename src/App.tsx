import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { HowIThinkSection } from './components/HowIThinkSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CredentialsAndEcosystem } from './components/CredentialsAndEcosystem';
import { NotFoundView, ResumeAndContact } from './components/ResumeAndContact';
import { siteSettings } from './data/siteSettings';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });
  const [activeSection, setActiveSection] = useState<string>('about');
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isNotFound, setIsNotFound] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const p = window.location.pathname;
    return p !== '/' && p !== '/index.html';
  });

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('sb-theme', next ? 'dark' : 'light');
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSelectedSkillId(null);
        setSelectedProjectId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (isNotFound) return;
    const ids = siteSettings.navItems.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0.1, 0.4] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isNotFound]);

  const handleGoHome = () => {
    window.history.pushState({}, '', '/');
    setIsNotFound(false);
  };

  return (
    <div className="min-h-screen bg-warm-50 text-slate-900 transition-colors dark:bg-navy-950 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-warm-50"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {isNotFound ? (
        <NotFoundView onGoHome={handleGoHome} />
      ) : (
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <HowIThinkSection />
          <SkillsSection
            selectedSkillId={selectedSkillId}
            onSelectSkill={setSelectedSkillId}
            onSelectProject={setSelectedProjectId}
          />
          <ExperienceSection />
          <ProjectsSection
            selectedProjectId={selectedProjectId}
            onSelectProject={setSelectedProjectId}
            onSelectSkill={setSelectedSkillId}
          />
          <CredentialsAndEcosystem />
          <ResumeAndContact />
        </main>
      )}

      <CommandPalette
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectSkill={(id) => {
          setSelectedSkillId(id);
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onSelectProject={(id) => {
          setSelectedProjectId(id);
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />
    </div>
  );
}

export default App;
