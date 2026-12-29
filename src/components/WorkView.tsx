import { MouseEvent, useMemo, useState } from 'react';
import { ExternalLink, Send, Sparkles } from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  generateActivityGrid,
  getExperienceDuration,
} from '../data/portfolio';
import { ActiveView } from './Header';

interface WorkViewProps {
  onOpenProject: (category: ProjectCategory, project: ProjectItem) => void;
  onSwitchView: (view: ActiveView) => void;
  onOpenContact: () => void;
  onOpenAsk: () => void;
}

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-zinc-200 dark:bg-zinc-800',
  1: 'bg-emerald-200 dark:bg-emerald-900/70',
  2: 'bg-emerald-400 dark:bg-emerald-700',
  3: 'bg-emerald-500 dark:bg-emerald-500',
  4: 'bg-emerald-700 dark:bg-emerald-400',
};

const MONTH_LABELS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function WorkView({
  onOpenProject,
  onSwitchView,
  onOpenContact,
  onOpenAsk,
}: WorkViewProps) {
  const [category, setCategory] = useState<ProjectCategory>('work');
  const [pingCount, setPingCount] = useState(0);
  const [poppedId, setPoppedId] = useState<number | null>(null);
  const [lastPingMsg, setLastPingMsg] = useState(
    'Last milestone: Shipped adaptive rate card sync for LinkedIn Pricing.'
  );
  const [tooltip, setTooltip] = useState<{ text: string; x: number; y: number } | null>(null);

  const experience = useMemo(() => getExperienceDuration(), []);
  const activityCells = useMemo(() => generateActivityGrid(30, 7), []);
  const projects = PROJECTS[category];

  const handleCardMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div className="space-y-14 sm:space-y-18 fade-in-up">
      {/* Editorial Work Header + Hero CTAs + KPI Strip */}
      <section className="space-y-8">
        <div className="space-y-5 max-w-2xl">
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] font-medium text-slateMuted dark:text-zinc-300 tracking-tight">
              {PROFILE.badge}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink dark:text-white leading-[1.1]">
            Selected work.
          </h1>
          <p className="text-base sm:text-lg text-slateMuted dark:text-zinc-300 leading-relaxed">
            Automation systems and AI products I&apos;ve built across LinkedIn&apos;s enterprise
            Pricing, US Healthcare, and Global Consumer Health.
          </p>

          {/* Above-the-fold Primary CTAs (works on both mobile & desktop) */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenContact}
              className="px-4 py-2.5 rounded-full bg-ink dark:bg-white text-white dark:text-ink text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity inline-flex items-center gap-2 shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              Get in Touch
            </button>
            <button
              type="button"
              onClick={onOpenAsk}
              className="px-4 py-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-medium hover:bg-emerald-500/15 transition-colors inline-flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Ask AI
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded font-mono text-[10px] bg-white/70 dark:bg-darkCard/70 border border-emerald-500/20">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>

        {/* Monospace Automation ROI & Impact Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="px-4 py-3.5 rounded-2xl border border-hairline dark:border-darkBorder bg-white/90 dark:bg-darkCard/90 flex flex-col gap-0.5 shadow-sm">
            <span className="font-mono text-lg sm:text-xl font-semibold text-emerald-700 dark:text-emerald-400 tracking-tight">
              $50M
            </span>
            <span className="font-mono text-[11px] text-slateMuted dark:text-zinc-300">
              TAM Protected
            </span>
          </div>
          <div className="px-4 py-3.5 rounded-2xl border border-hairline dark:border-darkBorder bg-white/90 dark:bg-darkCard/90 flex flex-col gap-0.5 shadow-sm">
            <span className="font-mono text-lg sm:text-xl font-semibold text-indigo-700 dark:text-indigo-400 tracking-tight">
              56K
            </span>
            <span className="font-mono text-[11px] text-slateMuted dark:text-zinc-300">
              Accounts Automated
            </span>
          </div>
          <div className="px-4 py-3.5 rounded-2xl border border-hairline dark:border-darkBorder bg-white/90 dark:bg-darkCard/90 flex flex-col gap-0.5 shadow-sm">
            <span className="font-mono text-lg sm:text-xl font-semibold text-amber-700 dark:text-amber-400 tracking-tight">
              ~35 FTE
            </span>
            <span className="font-mono text-[11px] text-slateMuted dark:text-zinc-300">
              Healthcare RPA Value
            </span>
          </div>
          <div className="px-4 py-3.5 rounded-2xl border border-hairline dark:border-darkBorder bg-white/90 dark:bg-darkCard/90 flex flex-col gap-0.5 shadow-sm">
            <span className="font-mono text-lg sm:text-xl font-semibold text-sky-700 dark:text-sky-400 tracking-tight">
              {experience.short}
            </span>
            <span className="font-mono text-[11px] text-slateMuted dark:text-zinc-300">
              Experience (since &apos;18)
            </span>
          </div>
        </div>
      </section>

      {/* Selected Work / Side Projects Toggle + Cards */}
      <section id="work" className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            className="inline-flex p-1 rounded-full border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard self-start"
            role="tablist"
            aria-label="Project categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={category === 'work'}
              onClick={() => setCategory('work')}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                category === 'work'
                  ? 'bg-ink dark:bg-white text-white dark:text-ink shadow-sm'
                  : 'text-slateMuted dark:text-zinc-300 hover:text-ink dark:hover:text-white'
              }`}
            >
              Selected Work <span className="font-mono opacity-75 ml-1">{PROJECTS.work.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={category === 'side'}
              onClick={() => setCategory('side')}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                category === 'side'
                  ? 'bg-ink dark:bg-white text-white dark:text-ink shadow-sm'
                  : 'text-slateMuted dark:text-zinc-300 hover:text-ink dark:hover:text-white'
              }`}
            >
              Side Projects <span className="font-mono opacity-75 ml-1">{PROJECTS.side.length}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onSwitchView('about')}
            className="text-xs font-mono text-slateMuted dark:text-zinc-300 hover:text-ink dark:hover:text-white transition-colors self-start sm:self-auto"
          >
            More about me &amp; career →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {projects.map((item, idx) => {
            const isFeatured = category === 'work' && idx === 0;
            return (
              <article
                key={item.id}
                onClick={() => onOpenProject(category, item)}
                onMouseMove={handleCardMouseMove}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProject(category, item);
                  }
                }}
                className={`project-card fade-in-up group cursor-pointer rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-5 focus:outline-none focus:ring-2 focus:ring-ink/20 dark:focus:ring-white/20 ${
                  isFeatured
                    ? 'md:col-span-2 border-emerald-500/25 dark:border-emerald-500/25 bg-gradient-to-br from-white via-white to-emerald-50/40 dark:from-darkCard dark:via-darkCard dark:to-emerald-950/20'
                    : 'border-hairline dark:border-darkBorder bg-white dark:bg-darkCard'
                }`}
                style={{ animationDelay: `${idx * 60}ms` }}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-slateMuted dark:text-zinc-300">
                        {item.company}
                      </span>
                      {isFeatured && (
                        <span className="px-2 py-0.5 rounded-full font-mono text-[10px] font-medium bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                          Flagship
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[11px] font-medium bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors"
                        >
                          Live App <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                        {item.metric}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink dark:text-white group-hover:underline decoration-1 underline-offset-4">
                      {item.title}
                    </h3>
                    <p
                      className={`text-sm sm:text-base text-slateMuted dark:text-zinc-300 leading-relaxed ${
                        isFeatured ? 'max-w-3xl' : ''
                      }`}
                    >
                      {item.summary}
                    </p>
                  </div>

                  {/* Compact 1-line pipeline preview */}
                  <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 truncate pt-1">
                    {item.architecture.map((step) => step.label).join(' → ')}
                  </p>
                </div>

                <div className="pt-4 border-t border-hairline/70 dark:border-darkBorder/70 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full font-mono text-[11px] bg-paper dark:bg-darkBg border border-hairline dark:border-darkBorder text-zinc-600 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-xs text-zinc-600 dark:text-zinc-300 group-hover:text-ink dark:group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0">
                    Case study →
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive "Shipping Activity" Widget */}
      <section className="space-y-5 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              Pulse
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Shipping Activity
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
            Hover to inspect · Click a pixel to ping (<span>{pingCount}</span> pings)
          </p>
        </div>

        <div className="relative p-5 sm:p-6 rounded-2xl border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard">
          {tooltip && (
            <div
              className="pointer-events-none fixed z-50 px-3 py-1.5 rounded-lg bg-ink dark:bg-white text-white dark:text-ink font-mono text-[11px] shadow-lg whitespace-nowrap"
              style={{
                left: `${tooltip.x}px`,
                top: `${tooltip.y}px`,
                transform: 'translate(-50%, -100%)',
              }}
            >
              {tooltip.text}
            </div>
          )}

          <div className="overflow-x-auto pb-2">
            <div className="inline-flex flex-col gap-1.5">
              {/* Month Axis Labels */}
              <div className="pl-8 grid grid-cols-6 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {MONTH_LABELS.map((month) => (
                  <span key={month}>{month}</span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {/* Day Axis Labels */}
                <div className="grid grid-rows-7 gap-1.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400 w-7 text-right pr-1 select-none">
                  <span className="h-3 leading-3" />
                  <span className="h-3 leading-3">Mon</span>
                  <span className="h-3 leading-3" />
                  <span className="h-3 leading-3">Wed</span>
                  <span className="h-3 leading-3" />
                  <span className="h-3 leading-3">Fri</span>
                  <span className="h-3 leading-3" />
                </div>

                <div className="inline-grid grid-rows-7 grid-flow-col gap-1.5">
                  {activityCells.map((cell) => (
                    <button
                      key={cell.id}
                      type="button"
                      aria-label={`${cell.note} (${cell.weeksAgo}w ago)`}
                      className={`pixel-cell w-3 h-3 rounded-[3px] cursor-pointer ${
                        LEVEL_CLASSES[cell.level]
                      } ${poppedId === cell.id ? 'pixel-pop' : ''}`}
                      onMouseEnter={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setTooltip({
                          text: `${cell.note} · ${cell.weeksAgo}w ago`,
                          x: rect.left + rect.width / 2,
                          y: rect.top - 10,
                        });
                      }}
                      onMouseLeave={() => setTooltip(null)}
                      onClick={() => {
                        setPingCount((c) => c + 1);
                        setLastPingMsg(`Pinged: ${cell.note} (${cell.weeksAgo}w ago)`);
                        setPoppedId(null);
                        requestAnimationFrame(() => setPoppedId(cell.id));
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-hairline dark:border-darkBorder flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">{lastPingMsg}</p>
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              <span>Less</span>
              <span className="w-2.5 h-2.5 rounded-sm bg-zinc-200 dark:bg-zinc-800" />
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-200 dark:bg-emerald-900/70" />
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 dark:bg-emerald-700" />
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 dark:bg-emerald-500" />
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-700 dark:bg-emerald-400" />
              <span>More</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
