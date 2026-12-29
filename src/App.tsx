import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutView } from './components/AboutView';
import { AskModal } from './components/AskModal';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { ActiveView, Header } from './components/Header';
import { WorkView } from './components/WorkView';
import { PROFILE, PROJECTS, ProjectCategory, ProjectItem } from './data/portfolio';
import { playClickSound, spawnClickSplash } from './utils/tactile';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>(() =>
    window.location.hash === '#about' ? 'about' : 'work'
  );
  const [selectedRef, setSelectedRef] = useState<{
    category: ProjectCategory;
    index: number;
  } | null>(null);
  const [isAskOpen, setIsAskOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('theme') === 'dark';
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('clickSound') !== 'off';
  });

  const splashRootRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const selectedList = selectedRef ? PROJECTS[selectedRef.category] : [];
  const selectedProject = selectedRef ? selectedList[selectedRef.index] ?? null : null;

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Sync sound preference
  useEffect(() => {
    localStorage.setItem('clickSound', soundEnabled ? 'on' : 'off');
  }, [soundEnabled]);

  // Lock body scroll when a modal is open
  useEffect(() => {
    document.body.style.overflow =
      selectedProject || isAskOpen || isContactOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, isAskOpen, isContactOpen]);

  // Global keyboard shortcuts (Cmd/Ctrl+K and Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsAskOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        if (isAskOpen) setIsAskOpen(false);
        if (isContactOpen) setIsContactOpen(false);
        if (selectedRef) setSelectedRef(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAskOpen, isContactOpen, selectedRef]);

  // Global tactile click audio + splash effect
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      playClickSound(soundEnabled);
      spawnClickSplash(splashRootRef.current, e.clientX, e.clientY);
    };
    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [soundEnabled]);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2400);
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(PROFILE.email)
        .then(() => showToast(`Copied ${PROFILE.email} to clipboard!`))
        .catch(() => showToast(`Email: ${PROFILE.email}`));
    } else {
      showToast(`Email: ${PROFILE.email}`);
    }
  }, [showToast]);

  const handleSwitchView = useCallback((view: ActiveView) => {
    setActiveView(view);
    window.history.replaceState(null, '', view === 'about' ? '#about' : '#work');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenProject = useCallback((category: ProjectCategory, project: ProjectItem) => {
    const idx = PROJECTS[category].findIndex((p) => p.id === project.id);
    setSelectedRef({ category, index: idx >= 0 ? idx : 0 });
  }, []);

  const handlePrevProject = useCallback(() => {
    setSelectedRef((prev) => {
      if (!prev) return null;
      const len = PROJECTS[prev.category].length;
      return { category: prev.category, index: (prev.index - 1 + len) % len };
    });
  }, []);

  const handleNextProject = useCallback(() => {
    setSelectedRef((prev) => {
      if (!prev) return null;
      const len = PROJECTS[prev.category].length;
      return { category: prev.category, index: (prev.index + 1) % len };
    });
  }, []);

  return (
    <>
      <div ref={splashRootRef} className="click-splash-root" aria-hidden="true" />

      <Header
        activeView={activeView}
        onSwitchView={handleSwitchView}
        onOpenAsk={() => setIsAskOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main id="top" className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-20">
        {activeView === 'work' ? (
          <WorkView
            onOpenProject={handleOpenProject}
            onSwitchView={handleSwitchView}
            onOpenContact={() => setIsContactOpen(true)}
            onOpenAsk={() => setIsAskOpen(true)}
          />
        ) : (
          <AboutView
            onCopyEmail={handleCopyEmail}
            onOpenContact={() => setIsContactOpen(true)}
          />
        )}

        <Footer
          onCopyEmail={handleCopyEmail}
          onOpenContact={() => setIsContactOpen(true)}
        />
      </main>

      <CaseStudyModal
        project={selectedProject}
        currentIndex={selectedRef?.index ?? 0}
        totalCount={selectedList.length}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        onClose={() => setSelectedRef(null)}
      />
      <AskModal isOpen={isAskOpen} onClose={() => setIsAskOpen(false)} />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        onSuccessToast={showToast}
      />

      {/* Toast Notification */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-full bg-ink dark:bg-white text-white dark:text-ink font-mono text-xs shadow-xl pointer-events-none flex items-center gap-2 transition-all duration-200 ${
          toastMsg ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span>{toastMsg ?? ''}</span>
      </div>
    </>
  );
}
