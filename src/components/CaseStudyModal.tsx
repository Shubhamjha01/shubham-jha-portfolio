import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Play, Square, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  currentIndex: number;
  totalCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}

export function CaseStudyModal({
  project,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
  onClose,
}: CaseStudyModalProps) {
  const [selectedStep, setSelectedStep] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    setSelectedStep(0);
    setIsSimulating(Boolean(project));
  }, [project?.id]);

  useEffect(() => {
    if (!isSimulating || !project) return;
    const timer = window.setInterval(() => {
      setSelectedStep((prev) => {
        if (prev >= project.architecture.length - 1) {
          setIsSimulating(false);
          return prev;
        }
        return prev + 1;
      });
    }, 850);
    return () => window.clearInterval(timer);
  }, [isSimulating, project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onPrev, onNext]);

  if (!project) return null;

  const activeNode = project.architecture[selectedStep] ?? project.architecture[0];

  const handleToggleSimulation = () => {
    if (isSimulating) {
      setIsSimulating(false);
    } else {
      setSelectedStep(0);
      setIsSimulating(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
    >
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard p-6 sm:p-8 shadow-2xl fade-in-up">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 rounded-full border border-hairline dark:border-darkBorder text-slateMuted hover:text-ink dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-6">
          <div className="space-y-3 pr-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-zinc-600 dark:text-zinc-300">
                {project.company}
              </span>
              <span className="text-hairline dark:text-darkBorder">•</span>
              <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                {project.metric}
              </span>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[11px] font-medium bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors"
                >
                  Live App <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <h3
              id="modalTitle"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink dark:text-white"
            >
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-slateMuted dark:text-zinc-300 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Interactive System Architecture Pipeline */}
          <div className="p-4 rounded-xl bg-paper dark:bg-darkBg border border-hairline dark:border-darkBorder space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                System Architecture Flow
              </h4>
              <button
                type="button"
                onClick={handleToggleSimulation}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 hover:bg-emerald-500/20 transition-colors"
              >
                {isSimulating ? (
                  <>
                    <Square className="w-2.5 h-2.5 fill-current" />
                    Stop
                  </>
                ) : (
                  <>
                    <Play className="w-2.5 h-2.5 fill-current" />
                    Simulate Run
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              {project.architecture.map((step, idx) => {
                const isActive = idx === selectedStep;
                return (
                  <div key={step.label} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsSimulating(false);
                        setSelectedStep(idx);
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-800 dark:text-emerald-300 shadow-sm'
                          : 'bg-white dark:bg-darkCard border-hairline dark:border-darkBorder text-ink dark:text-zinc-200 hover:border-emerald-500/35'
                      }`}
                    >
                      {isActive && isSimulating && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      )}
                      {step.label}
                    </button>
                    {idx < project.architecture.length - 1 && (
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">→</span>
                    )}
                  </div>
                );
              })}
            </div>

            {activeNode && (
              <div className="pt-2 border-t border-hairline/70 dark:border-darkBorder/70 flex items-start gap-2.5 text-xs">
                <span className="px-2 py-0.5 rounded font-mono text-[10px] uppercase bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                  {activeNode.stage}
                </span>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {activeNode.detail}
                </p>
              </div>
            )}
          </div>

          {/* Before vs After Comparison */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl border border-rose-200/70 dark:border-rose-500/20 bg-rose-50/60 dark:bg-rose-950/20 space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-wider text-rose-700 dark:text-rose-400 font-semibold">
                Before
              </p>
              <p className="text-xs sm:text-sm text-ink dark:text-zinc-200">{project.before}</p>
            </div>
            <div className="p-3.5 rounded-xl border border-emerald-200/70 dark:border-emerald-500/25 bg-emerald-50/70 dark:bg-emerald-950/25 space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
                After
              </p>
              <p className="text-xs sm:text-sm text-ink dark:text-zinc-100 font-medium">
                {project.after}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-paper dark:bg-darkBg border border-hairline dark:border-darkBorder space-y-1.5">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                Problem
              </h4>
              <p className="text-sm text-ink dark:text-zinc-200 leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-paper dark:bg-darkBg border border-hairline dark:border-darkBorder space-y-1.5">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                Approach
              </h4>
              <p className="text-sm text-ink dark:text-zinc-200 leading-relaxed">
                {project.approach}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1.5">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Impact &amp; Outcome
            </h4>
            <p className="text-sm text-ink dark:text-zinc-100 leading-relaxed">
              {project.impact}
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full font-mono text-[11px] bg-paper dark:bg-darkBg border border-hairline dark:border-darkBorder text-ink dark:text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Previous / Next Case Study Navigation */}
          {totalCount > 1 && (
            <div className="pt-4 border-t border-hairline dark:border-darkBorder flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-hairline dark:border-darkBorder bg-paper dark:bg-darkBg text-xs font-medium text-ink dark:text-zinc-200 hover:border-emerald-500/40 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Previous
              </button>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {currentIndex + 1} / {totalCount}
              </span>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-hairline dark:border-darkBorder bg-paper dark:bg-darkBg text-xs font-medium text-ink dark:text-zinc-200 hover:border-emerald-500/40 transition-colors"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
