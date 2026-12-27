import { Mail, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export type ActiveView = 'work' | 'about';

interface HeaderProps {
  activeView: ActiveView;
  onSwitchView: (view: ActiveView) => void;
  onOpenAsk: () => void;
  onCopyEmail: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({
  activeView,
  onSwitchView,
  onOpenAsk,
  onCopyEmail,
  soundEnabled,
  onToggleSound,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline/80 dark:border-darkBorder/80 bg-paper/85 dark:bg-darkBg/85 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onSwitchView('work')}
          className="flex items-center gap-2.5 group shrink-0 text-left"
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-indigo-600 text-white font-mono text-xs font-semibold flex items-center justify-center tracking-tight shadow-sm shadow-emerald-500/20">
            {PROFILE.initials}
          </span>
          <span className="font-display font-semibold text-sm tracking-tight hidden sm:inline">
            {PROFILE.name}
          </span>
        </button>

        <nav className="flex items-center gap-5 sm:gap-8" aria-label="Primary views">
          <button
            type="button"
            onClick={() => onSwitchView('work')}
            className={`nav-tab text-sm cursor-pointer ${
              activeView === 'work'
                ? 'active font-semibold text-ink dark:text-white'
                : 'font-medium text-slateMuted dark:text-zinc-400 hover:text-ink dark:hover:text-white'
            }`}
          >
            work
          </button>
          <button
            type="button"
            onClick={() => onSwitchView('about')}
            className={`nav-tab text-sm cursor-pointer ${
              activeView === 'about'
                ? 'active font-semibold text-ink dark:text-white'
                : 'font-medium text-slateMuted dark:text-zinc-400 hover:text-ink dark:hover:text-white'
            }`}
          >
            about
          </button>
          <button
            type="button"
            onClick={onOpenAsk}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors cursor-pointer"
            title="Ask Shubham's AI Assistant (⌘K)"
          >
            <span>ask s.</span>
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded font-mono text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400">
              ⌘K
            </kbd>
          </button>
        </nav>

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="p-2 rounded-full text-slateMuted dark:text-zinc-400 hover:text-ink dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors hidden sm:inline-flex"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>
          <button
            type="button"
            onClick={onCopyEmail}
            aria-label="Copy Email"
            title={`Copy ${PROFILE.email}`}
            className="p-2 rounded-full text-slateMuted dark:text-zinc-400 hover:text-ink dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors hidden sm:inline-flex"
          >
            <Mail className="w-4 h-4" />
          </button>

          <span className="hidden sm:inline-block w-px h-4 bg-hairline dark:bg-darkBorder mx-1" />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSound();
            }}
            aria-label="Toggle click sound"
            aria-pressed={soundEnabled}
            title={soundEnabled ? 'Click sound: On' : 'Click sound: Off'}
            className="p-2 rounded-full border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard text-slateMuted dark:text-zinc-300 hover:text-ink dark:hover:text-white transition-colors"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard text-slateMuted dark:text-zinc-300 hover:text-ink dark:hover:text-white transition-colors"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
