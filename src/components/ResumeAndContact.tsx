import React, { useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  Printer,
  Send,
} from 'lucide-react';
import { personalProfile } from '../data/personal';
import { experienceTimeline } from '../data/experience';
import { educationList } from '../data/education';
import { siteSettings } from '../data/siteSettings';
import { contactInfo, socialLinks } from '../data/socials';

export const ResumeAndContact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`);
    const mailBody = encodeURIComponent(
      `Hi Sanket,\n\n${message.trim()}\n\nBest regards,\n${name.trim() || 'Visitor'}${
        senderEmail.trim() ? `\nEmail: ${senderEmail.trim()}` : ''
      }`
    );
    window.location.href = `mailto:${contactInfo.email}?subject=${mailSubject}&body=${mailBody}`;
    setFormStatus(
      `Your email client has been opened with a pre-filled draft to ${contactInfo.email}. You can also copy the address directly above.`
    );
  };

  return (
    <>
      {/* O. Web-Based & Printable Resume */}
      <section id="resume" className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="no-print flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400">
                11 · Resume
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 dark:text-warm-50 sm:text-4xl">
                Web-based &amp; privacy-reviewed public PDF resume.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={siteSettings.resumePdfPath}
                download
                className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-warm-50 transition hover:bg-navy-800 dark:bg-gold-400 dark:text-navy-950 dark:hover:bg-gold-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Public PDF</span>
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-gold-500 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print View</span>
              </button>
            </div>
          </div>

          <div className="print-only-resume mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-navy-900 sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-2xl font-semibold text-navy-900 dark:text-warm-50">
                  {personalProfile.fullName}
                </h3>
                <p className="mt-1 text-sm font-medium text-gold-600 dark:text-gold-400">
                  {personalProfile.roleHeadline}
                </p>
              </div>
              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300 sm:text-right">
                <p>{contactInfo.location}</p>
                <p>{contactInfo.email}</p>
                <p>github.com/sanketbharti555-dotcom</p>
              </div>
            </div>

            <div className="mt-6 grid gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    Executive Summary
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {personalProfile.positioningStatement} {personalProfile.shortIntro}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    Experience Snapshot
                  </h4>
                  <div className="mt-3 space-y-4">
                    {experienceTimeline.slice(0, 5).map((exp) => (
                      <div key={exp.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-semibold text-navy-900 dark:text-warm-50">
                            {exp.designation} — {exp.organization}
                          </p>
                          <span className="font-mono text-xs text-slate-500">{exp.period}</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {exp.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-4">
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    Education
                  </h4>
                  <div className="mt-2 space-y-3">
                    {educationList.map((ed) => (
                      <div key={ed.id} className="text-xs">
                        <p className="font-semibold text-navy-900 dark:text-warm-50">{ed.degree}</p>
                        <p className="text-slate-600 dark:text-slate-300">{ed.institution}</p>
                        <p className="font-mono text-[11px] text-slate-500">
                          {ed.period} {ed.score ? `· ${ed.score}` : ''}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    Core Focus Areas
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {personalProfile.expertiseAreas.map((a) => (
                      <li key={a}>• {a}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-warm-50 p-3.5 text-xs text-slate-600 dark:bg-navy-950 dark:text-slate-400">
                  <div className="flex items-center gap-1.5 font-semibold text-navy-900 dark:text-warm-50">
                    <FileText className="h-3.5 w-3.5 text-gold-500" />
                    <span>Privacy-Reviewed Edition</span>
                  </div>
                  <p className="mt-1">
                    Personal phone numbers and residential details are intentionally omitted from
                    public web editions and shared directly upon professional request.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* N. Contact Section */}
      <section id="contact" className="no-print py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400">
                12 · Contact
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 dark:text-warm-50 sm:text-4xl">
                Let&apos;s discuss operations, systems, or collaboration.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {contactInfo.availability}
              </p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {contactInfo.responseTime}
              </p>

              <div className="mt-6 space-y-3">
                {socialLinks.map((link) => (
                  <div
                    key={link.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-navy-900"
                  >
                    <div className="flex items-start gap-3">
                      {link.id === 'linkedin' && <Linkedin className="mt-0.5 h-4 w-4 text-gold-500" />}
                      {link.id === 'github' && <Github className="mt-0.5 h-4 w-4 text-gold-500" />}
                      {link.id === 'email' && <Mail className="mt-0.5 h-4 w-4 text-gold-500" />}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {link.label}
                        </p>
                        <a
                          href={link.href}
                          target={link.id === 'email' ? undefined : '_blank'}
                          rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                          className="text-sm font-medium text-navy-900 hover:text-gold-600 dark:text-warm-50 dark:hover:text-gold-400"
                        >
                          {link.value}
                        </a>
                      </div>
                    </div>

                    {link.id === 'email' ? (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-gold-500 dark:border-slate-700 dark:text-slate-200"
                        aria-label="Copy email address"
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    ) : (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-gold-500"
                        aria-label={`Open ${link.label}`}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleComposeSubmit}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-navy-900 sm:p-8"
              >
                <h3 className="text-lg font-semibold text-navy-900 dark:text-warm-50">
                  Send a Direct Message
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Static-site friendly: opens your default email client pre-addressed to{' '}
                  {contactInfo.email} without third-party data brokers.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Founder / Collaborator"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-warm-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-gold-500 focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@organization.com"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-warm-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-gold-500 focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Role opportunity, operations consulting, or project collaboration"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-warm-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-gold-500 focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
                  />
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share context about the role, team, or problem you'd like to solve..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-warm-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-gold-500 focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-warm-50 transition hover:bg-navy-800 dark:bg-gold-400 dark:text-navy-950 dark:hover:bg-gold-300"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Open Pre-Filled Email</span>
                  </button>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Zero tracking · Direct email handoff
                  </span>
                </div>

                {formStatus && (
                  <p role="status" className="mt-4 rounded-lg bg-emerald-50 p-3 text-xs text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {formStatus}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="no-print border-t border-slate-200/80 bg-warm-100/70 py-8 dark:border-slate-800/80 dark:bg-navy-950">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-600 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {personalProfile.fullName}. Static-first, privacy-reviewed
            portfolio · Last updated {siteSettings.lastUpdated}.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 transition hover:border-gold-500 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </footer>
    </>
  );
};

export const NotFoundView: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => (
  <main className="flex min-h-[75vh] flex-col items-center justify-center px-4 text-center">
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
      Error 404
    </p>
    <h1 className="mt-3 font-display text-4xl font-semibold text-navy-900 dark:text-warm-50">
      This page does not exist.
    </h1>
    <p className="mt-3 max-w-md text-sm text-slate-600 dark:text-slate-300">
      The URL you visited isn&apos;t part of Sanket Bharti&apos;s portfolio. Return to the main page
      to explore projects, skills, and the 10-stage problem-solving framework.
    </p>
    <button
      type="button"
      onClick={onGoHome}
      className="mt-6 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-warm-50 transition hover:bg-navy-800 dark:bg-gold-400 dark:text-navy-950"
    >
      Return to Portfolio Home
    </button>
  </main>
);
