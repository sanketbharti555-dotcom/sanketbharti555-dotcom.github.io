import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Briefcase, Compass, FolderKanban, Search, Sparkles, X } from 'lucide-react';
import { siteSettings } from '../data/siteSettings';
import { skillsInventory } from '../data/skills';
import { projectsList } from '../data/projects';
import { experienceTimeline } from '../data/experience';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSkill: (skillId: string) => void;
  onSelectProject: (projectId: string) => void;
}

interface SearchEntry {
  id: string;
  type: 'Section' | 'Skill' | 'Project' | 'Experience';
  title: string;
  subtitle: string;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectSkill,
  onSelectProject,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const entries = useMemo<SearchEntry[]>(() => {
    const jump = (id: string) => {
      onClose();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      ...siteSettings.navItems.map((nav) => ({
        id: `sec-${nav.id}`,
        type: 'Section' as const,
        title: nav.label,
        subtitle: `Jump to ${nav.label} section`,
        action: () => jump(nav.id),
      })),
      ...skillsInventory.map((s) => ({
        id: `skill-${s.id}`,
        type: 'Skill' as const,
        title: s.name,
        subtitle: `${s.category} · ${s.proficiency}`,
        action: () => {
          onClose();
          onSelectSkill(s.id);
        },
      })),
      ...projectsList.map((p) => ({
        id: `proj-${p.id}`,
        type: 'Project' as const,
        title: p.title,
        subtitle: `${p.category} · ${p.status}`,
        action: () => {
          onClose();
          onSelectProject(p.id);
        },
      })),
      ...experienceTimeline.map((exp) => ({
        id: `exp-${exp.id}`,
        type: 'Experience' as const,
        title: `${exp.designation} — ${exp.organization}`,
        subtitle: exp.period,
        action: () => jump('experience'),
      })),
    ];
  }, [onClose, onSelectProject, onSelectSkill]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 10);
    return entries
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.subtitle.toLowerCase().includes(q) ||
          e.type.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [entries, query]);

  if (!isOpen) return null;

  const iconFor = (type: SearchEntry['type']) => {
    switch (type) {
      case 'Section':
        return <Compass className="h-4 w-4 text-gold-500" />;
      case 'Skill':
        return <Sparkles className="h-4 w-4 text-gold-500" />;
      case 'Project':
        return <FolderKanban className="h-4 w-4 text-gold-500" />;
      case 'Experience':
        return <Briefcase className="h-4 w-4 text-gold-500" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-navy-950/70 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Global portfolio search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-navy-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 text-slate-500" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skills, projects, experience, or sections..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
            aria-label="Search portfolio"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-slate-500">
              No matching sections, skills, or projects found for "{query}".
            </p>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-warm-100 dark:hover:bg-navy-800"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5">{iconFor(item.type)}</span>
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {item.type} · {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
