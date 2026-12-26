import React, { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, CheckCircle2, Filter, Search, X } from 'lucide-react';
import { skillCategories, skillsInventory, SkillItem } from '../data/skills';
import { projectsList } from '../data/projects';
import { experienceTimeline } from '../data/experience';

interface SkillsSectionProps {
  selectedSkillId: string | null;
  onSelectSkill: (skillId: string | null) => void;
  onSelectProject: (projectId: string) => void;
}

const proficiencyBadgeStyles: Record<SkillItem['proficiency'], string> = {
  'Applied in Production':
    'border-emerald-600/30 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-950/60 dark:text-emerald-300',
  'Hands-On Operational':
    'border-sky-600/30 bg-sky-50 text-sky-800 dark:border-sky-400/30 dark:bg-sky-950/60 dark:text-sky-300',
  'Academic & Field Foundation':
    'border-amber-600/30 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-950/60 dark:text-amber-300',
  'Active Exploration':
    'border-violet-600/30 bg-violet-50 text-violet-800 dark:border-violet-400/30 dark:bg-violet-950/60 dark:text-violet-300',
};

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  selectedSkillId,
  onSelectSkill,
  onSelectProject,
}) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredSkills = useMemo(() => {
    const q = search.trim().toLowerCase();
    return skillsInventory.filter((skill) => {
      const matchesCat = activeCategory === 'All' || skill.category === activeCategory;
      const matchesQuery =
        !q ||
        skill.name.toLowerCase().includes(q) ||
        skill.shortSummary.toLowerCase().includes(q) ||
        skill.toolsUsed.some((t) => t.toLowerCase().includes(q)) ||
        skill.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, search]);

  const activeSkill = useMemo(
    () => skillsInventory.find((s) => s.id === selectedSkillId) || null,
    [selectedSkillId]
  );

  return (
    <section id="skills" className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400">
              03 · Skills &amp; Expertise
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 dark:text-warm-50 sm:text-4xl">
              Evidence-based capabilities, not arbitrary percentages.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Every verified skill below opens a complete 10-point breakdown explaining how I
              understand it, apply it, which tools I use, and what real work backs it up.
            </p>
          </div>
          <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
            Showing {filteredSkills.length} of {skillsInventory.length} core competencies
          </p>
        </div>

        {/* Search and Category Filters */}
        <div className="mt-8 space-y-4">
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skills or tools (e.g., SEO, Apps Script, Civil)..."
              aria-label="Filter skills by keyword"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold-500 focus:outline-none dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Skill categories">
            <Filter className="mr-1 h-4 w-4 text-slate-400" aria-hidden="true" />
            {skillCategories.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    selected
                      ? 'bg-navy-900 text-warm-50 dark:bg-gold-400 dark:text-navy-950'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-gold-500 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => (
            <article
              key={skill.id}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-gold-500/60 hover:shadow-md dark:border-slate-800 dark:bg-navy-900"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {skill.category}
                  </span>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${proficiencyBadgeStyles[skill.proficiency]}`}
                  >
                    {skill.proficiency}
                  </span>
                </div>

                <h3 className="mt-2.5 text-base font-semibold text-navy-900 dark:text-warm-50">
                  {skill.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {skill.shortSummary}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {skill.toolsUsed.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="rounded bg-warm-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-navy-800 dark:text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectSkill(skill.id)}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-600 transition group-hover:text-gold-500 dark:text-gold-400"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect 10-Point Depth Breakdown</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <p className="mt-8 rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
            No skills matched your filter. Try clearing the search term or selecting "All".
          </p>
        )}
      </div>

      {/* 10-Point Skill Detail Modal */}
      {activeSkill && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="skill-modal-title"
          onClick={() => onSelectSkill(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-navy-900 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    {activeSkill.category}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${proficiencyBadgeStyles[activeSkill.proficiency]}`}
                  >
                    {activeSkill.proficiency}
                  </span>
                </div>
                <h3
                  id="skill-modal-title"
                  className="mt-2 font-display text-2xl font-semibold text-navy-900 dark:text-warm-50"
                >
                  {activeSkill.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectSkill(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800"
                aria-label="Close skill breakdown"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { num: '01', label: 'What the Skill Is', text: activeSkill.whatItIs },
                { num: '02', label: 'My Understanding', text: activeSkill.myUnderstanding },
                { num: '03', label: 'How I Approach It', text: activeSkill.howIApproachIt },
                { num: '04', label: 'How I Practically Apply It', text: activeSkill.practicalApplication },
                { num: '06', label: 'Problems I Can Solve', text: activeSkill.problemsSolved },
                { num: '07', label: 'Relevant Experience', text: activeSkill.relevantExperience },
                { num: '08', label: 'Supporting Projects / Credentials', text: activeSkill.supportingEvidence },
                { num: '09', label: 'Value It Creates', text: activeSkill.valueCreated },
                { num: '10', label: 'Current Learning Direction', text: activeSkill.learningDirection },
              ].map((block) => (
                <div
                  key={block.num}
                  className="rounded-xl border border-slate-200 bg-warm-50/70 p-4 dark:border-slate-800 dark:bg-navy-950/60"
                >
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    {block.num} · {block.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {block.text}
                  </p>
                </div>
              ))}

              <div className="rounded-xl border border-slate-200 bg-warm-50/70 p-4 dark:border-slate-800 dark:bg-navy-950/60">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                  05 · Tools &amp; Methods Used
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeSkill.toolsUsed.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Cross-links to related projects & experience */}
            <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Connected Projects &amp; Career Roles
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeSkill.relatedProjectIds.map((pid) => {
                  const proj = projectsList.find((p) => p.id === pid);
                  if (!proj) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => {
                        onSelectSkill(null);
                        onSelectProject(pid);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/40 bg-gold-500/10 px-3 py-1.5 text-xs font-medium text-navy-900 transition hover:bg-gold-500/20 dark:text-gold-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-gold-500" />
                      <span>Project: {proj.title}</span>
                    </button>
                  );
                })}
                {activeSkill.relatedExperienceIds.map((eid) => {
                  const exp = experienceTimeline.find((e) => e.id === eid);
                  if (!exp) return null;
                  return (
                    <a
                      key={eid}
                      href="#experience"
                      onClick={() => onSelectSkill(null)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-gold-500 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200"
                    >
                      <span>Role: {exp.organization}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
