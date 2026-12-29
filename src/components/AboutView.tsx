import { useMemo } from 'react';
import { Copy, Send } from 'lucide-react';
import {
  EXPERIENCE,
  ExperienceItem,
  PROFILE,
  TECH_STACK,
  getExperienceDuration,
} from '../data/portfolio';

interface AboutViewProps {
  onCopyEmail: () => void;
  onOpenContact: () => void;
}

function CompanyBadge({ logoType }: { logoType: ExperienceItem['logoType'] }) {
  if (logoType === 'linkedin') {
    return (
      <span
        className="relative z-10 w-10 h-10 shrink-0 rounded-lg bg-[#0A66C2] flex items-center justify-center text-white shadow-sm mt-0.5 overflow-hidden ring-4 ring-paper dark:ring-darkBg"
        aria-hidden="true"
      >
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.08 8.22C14.3 8.22 13.38 9.2 12.92 9.93V8.5H9.55C9.6 9.48 9.55 19.5 9.55 19.5H12.92V13.36C12.92 13.02 12.95 12.69 13.05 12.45C13.32 11.78 13.93 11.09 14.96 11.09C16.31 11.09 17.06 12.11 17.06 13.61V19.5H20.44V13.02Z" />
        </svg>
      </span>
    );
  }

  if (logoType === 'kenvue') {
    return (
      <span
        className="relative z-10 w-10 h-10 shrink-0 rounded-lg bg-[#36D49E] flex items-center justify-center text-[#0B1215] shadow-sm mt-0.5 overflow-hidden ring-4 ring-paper dark:ring-darkBg"
        aria-hidden="true"
      >
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5.5 4.5H9.6V10.6L15.1 4.5H20L13.5 11.4L20.3 19.5H15.2L10.6 13.8L9.6 14.9V19.5H5.5V4.5Z" />
        </svg>
      </span>
    );
  }

  if (logoType === 'r1') {
    return (
      <span
        className="relative z-10 w-10 h-10 shrink-0 rounded-lg bg-[#0057FF] flex items-center justify-center text-white shadow-sm mt-0.5 overflow-hidden ring-4 ring-paper dark:ring-darkBg"
        aria-hidden="true"
      >
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none">
          <path
            d="M6.5 23.5V9.5H13.2C15.9 9.5 17.6 11 17.6 13.3C17.6 15.1 16.5 16.4 14.7 16.8L18 23.5H14.1L11.2 17.2H9.9V23.5H6.5ZM9.9 14.5H12.7C13.8 14.5 14.4 14 14.4 13.1C14.4 12.2 13.8 11.7 12.7 11.7H9.9V14.5Z"
            fill="white"
          />
          <path d="M21.4 23.5V12.5L19.1 13.8V11.2L22.1 9.5H24.7V23.5H21.4Z" fill="white" />
        </svg>
      </span>
    );
  }

  return (
    <span
      className="relative z-10 w-10 h-10 shrink-0 rounded-lg border border-hairline dark:border-darkBorder bg-white flex items-center justify-center text-[#007CC3] shadow-sm mt-0.5 overflow-hidden px-1 ring-4 ring-paper dark:ring-darkBg"
      aria-hidden="true"
    >
      <span className="font-display text-[9px] font-bold tracking-tight leading-none">
        Infosys
      </span>
    </span>
  );
}

export function AboutView({ onCopyEmail, onOpenContact }: AboutViewProps) {
  const experience = useMemo(() => getExperienceDuration(), []);

  return (
    <div className="space-y-20 sm:space-y-24 fade-in-up">
      {/* Editorial Header & Bio */}
      <section id="about" className="space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 max-w-3xl">
          <img
            src="/avatar.jpg"
            alt={PROFILE.name}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover ring-2 ring-emerald-500/30 shadow-md shrink-0"
          />
          <div className="space-y-2.5">
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink dark:text-white leading-[1.1]">
              About me.
            </h1>
            <p className="text-base sm:text-lg text-slateMuted dark:text-zinc-400 leading-relaxed">
              Automation engineer in Bengaluru building internal platforms, RPA pipelines, and AI
              workflows.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5 text-base text-slateMuted dark:text-zinc-400 leading-relaxed">
            <p>
              I&apos;m <span className="text-ink dark:text-white font-medium">{PROFILE.name}</span>
              , an AI &amp; Automation Engineer (IC2) at{' '}
              <span className="text-ink dark:text-white font-medium">LinkedIn</span> in Bengaluru,
              working on the GTM Ops / Central Ops Tech team. Over the past{' '}
              <span className="px-1.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-medium">
                {experience.long}
              </span>
              , I&apos;ve built enterprise automation, AI agents, low-code tools, and SRE
              toil-reduction systems.
            </p>
            <p>
              Most of my work involves taking slow, manual business processes and turning them into
              reliable software across GTM pricing, healthcare revenue cycle (96K+ charts/quarter),
              and SRE. Recently I shipped LinkedIn&apos;s{' '}
              <span className="text-ink dark:text-white font-medium">
                Unified Pricing Platform
              </span>{' '}
              in 3 months and built an automated{' '}
              <span className="text-ink dark:text-white font-medium">
                Dynamics 365 renewal &amp; true-up automation
              </span>{' '}
              across ~56,000 accounts to protect a $50M TAM while saving 4 hours of manual work per
              account.
            </p>
            <p className="text-sm sm:text-base pt-3 border-t border-hairline/70 dark:border-darkBorder/70">
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink dark:text-zinc-300 mr-2">
                Off the clock
              </span>
              You&apos;ll usually find me playing tennis, turning up for Sunday cricket, training
              at the gym, or tinkering with personal finance tools.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard text-xs font-medium text-ink dark:text-white hover:border-ink/40 dark:hover:border-zinc-500 transition-colors"
              >
                Connect on LinkedIn ↗
              </a>
              <button
                type="button"
                onClick={onOpenContact}
                className="px-4 py-2 rounded-full bg-ink dark:bg-white text-white dark:text-ink text-xs font-medium hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                Send Inquiry
              </button>
              <button
                type="button"
                onClick={onCopyEmail}
                className="px-4 py-2 rounded-full border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard text-xs font-medium text-slateMuted dark:text-zinc-300 hover:text-ink dark:hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy Email
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            <div className="p-4 sm:p-5 rounded-2xl border border-emerald-200/80 dark:border-emerald-500/25 bg-gradient-to-br from-emerald-50/90 to-white dark:from-emerald-950/35 dark:to-darkCard space-y-1 shadow-sm">
              <p className="font-mono text-xl sm:text-2xl font-semibold text-emerald-700 dark:text-emerald-400 tracking-tight">
                {experience.short}
              </p>
              <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-300">
                Experience (since Aug &apos;18)
              </p>
            </div>
            <div className="p-4 sm:p-5 rounded-2xl border border-indigo-200/80 dark:border-indigo-500/25 bg-gradient-to-br from-indigo-50/90 to-white dark:from-indigo-950/35 dark:to-darkCard space-y-1 shadow-sm">
              <p className="font-mono text-base sm:text-lg font-semibold text-indigo-700 dark:text-indigo-400 tracking-tight leading-snug">
                Pricing · Health · SRE
              </p>
              <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-300">
                Core Domains
              </p>
            </div>
            <div className="p-4 sm:p-5 rounded-2xl border border-sky-200/80 dark:border-sky-500/25 bg-gradient-to-br from-sky-50/90 to-white dark:from-sky-950/35 dark:to-darkCard space-y-1 shadow-sm">
              <p className="font-mono text-base sm:text-lg font-semibold text-sky-700 dark:text-sky-400 tracking-tight leading-snug">
                AA360 Master
              </p>
              <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-300">
                Certified RPA Architect
              </p>
            </div>
            <div className="p-4 sm:p-5 rounded-2xl border border-amber-200/80 dark:border-amber-500/25 bg-gradient-to-br from-amber-50/90 to-white dark:from-amber-950/35 dark:to-darkCard space-y-1 shadow-sm">
              <p className="font-mono text-base sm:text-lg font-semibold text-amber-700 dark:text-amber-400 tracking-tight leading-snug">
                Bengaluru, IN
              </p>
              <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-300">
                GTM Ops · LinkedIn
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="space-y-8">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-widest text-slateMuted dark:text-zinc-500">
            Career
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            Experience
          </h2>
        </div>

        <div className="relative border-t border-hairline dark:border-darkBorder divide-y divide-hairline dark:divide-darkBorder">
          {/* Vertical timeline connector */}
          <div
            className="hidden sm:block absolute left-5 top-8 bottom-8 w-px bg-hairline dark:bg-darkBorder"
            aria-hidden="true"
          />

          {EXPERIENCE.map((item) => (
            <div
              key={item.id}
              className="py-5 sm:py-6 flex flex-col sm:grid sm:grid-cols-[1fr_190px] sm:items-start justify-between gap-3 sm:gap-6"
            >
              <div className="flex items-start gap-3.5">
                <CompanyBadge logoType={item.logoType} />
                <div className="space-y-2.5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display font-semibold text-base sm:text-lg text-ink dark:text-white">
                        {item.company}
                      </h3>
                      {item.current && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full font-mono text-[10px] font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-ink/80 dark:text-zinc-300">
                      {item.role}
                    </p>
                  </div>

                  {/* Scannable Metric Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="px-2 py-0.5 rounded-md font-mono text-[10px] font-medium bg-white dark:bg-darkCard border border-hairline dark:border-darkBorder text-ink/80 dark:text-zinc-300"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-1.5 text-sm text-slateMuted dark:text-zinc-400 list-disc pl-4">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400 whitespace-nowrap sm:text-right sm:pt-1.5 pl-[54px] sm:pl-0">
                {item.period}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack Strip */}
      <section id="stack" className="space-y-6">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-widest text-slateMuted dark:text-zinc-500">
            Capabilities
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            Tech Stack
          </h2>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard space-y-6">
          {TECH_STACK.map((group) => (
            <div key={group.label} className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slateMuted dark:text-zinc-500">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-paper dark:bg-darkBg border border-hairline dark:border-darkBorder"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
