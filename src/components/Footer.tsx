import { PROFILE } from '../data/portfolio';

interface FooterProps {
  onCopyEmail: () => void;
  onOpenContact: () => void;
}

export function Footer({ onCopyEmail, onOpenContact }: FooterProps) {
  return (
    <footer
      id="contact"
      className="mt-20 sm:mt-24 pt-12 border-t border-hairline dark:border-darkBorder flex flex-col sm:flex-row sm:items-center justify-between gap-6"
    >
      <div className="space-y-1.5">
        <p className="font-display font-semibold text-base text-ink dark:text-white">
          Built with intent in Bengaluru · Let&apos;s connect
        </p>
        <p className="font-mono text-xs text-slateMuted dark:text-zinc-500">
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard text-xs font-medium hover:border-ink/40 dark:hover:border-zinc-500 transition-colors"
        >
          LinkedIn ↗
        </a>
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard text-xs font-medium hover:border-ink/40 dark:hover:border-zinc-500 transition-colors"
        >
          GitHub ↗
        </a>
        <button
          type="button"
          onClick={onCopyEmail}
          className="px-4 py-2 rounded-full border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard text-xs font-medium hover:border-ink/40 dark:hover:border-zinc-500 transition-colors"
        >
          Copy Email
        </button>
        <button
          type="button"
          onClick={onOpenContact}
          className="px-4 py-2 rounded-full bg-ink dark:bg-white text-white dark:text-ink text-xs font-medium hover:opacity-90 transition-opacity"
        >
          Get in Touch
        </button>
      </div>
    </footer>
  );
}
