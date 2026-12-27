import { FormEvent, useEffect, useRef, useState } from 'react';
import { PROFILE, getAskResponse } from '../data/portfolio';

interface AskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: number;
  question: string;
  answerHtml: string;
}

const PRESETS = [
  { key: 'linkedin', label: 'What did Shubham build at LinkedIn?' },
  { key: 'r1', label: 'R1 RCM & Healthcare RPA?' },
  { key: 'sre', label: 'SRE & Python experience?' },
  { key: 'stack', label: 'Core tech stack?' },
];

export function AskModal({ isOpen, onClose }: AskModalProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages]);

  if (!isOpen) return null;

  const pushQuestion = (question: string) => {
    const answerHtml = getAskResponse(question);
    setMessages((prev) => [...prev, { id: Date.now() + Math.random(), question, answerHtml }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setInput('');
    pushQuestion(q);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="askModalTitle"
    >
      <div className="absolute inset-0 bg-black/45 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-xl rounded-2xl border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard shadow-2xl overflow-hidden fade-in-up">
        <div className="px-5 py-3.5 border-b border-hairline dark:border-darkBorder flex items-center justify-between bg-paper/70 dark:bg-darkBg/70">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-indigo-600 text-white font-mono text-[10px] font-bold flex items-center justify-center">
              {PROFILE.initials}
            </span>
            <h3 id="askModalTitle" className="font-display font-semibold text-sm text-ink dark:text-white">
              Ask Shubham&apos;s AI
            </h3>
            <span className="px-1.5 py-0.5 rounded font-mono text-[10px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              local
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-mono text-slateMuted hover:text-ink dark:hover:text-white px-2 py-1 rounded-md border border-hairline dark:border-darkBorder"
          >
            Esc
          </button>
        </div>

        <div className="p-4 border-b border-hairline dark:border-darkBorder flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.key}
              type="button"
              onClick={() => pushQuestion(preset.label)}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-paper dark:bg-darkBg border border-hairline dark:border-darkBorder hover:border-emerald-500/50 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div ref={logRef} className="p-5 max-h-72 overflow-y-auto space-y-4 text-sm">
          <div className="p-3.5 rounded-xl bg-paper dark:bg-darkBg border border-hairline dark:border-darkBorder text-slateMuted dark:text-zinc-300 leading-relaxed">
            Hi! I&apos;m a lightweight portfolio assistant for{' '}
            <span className="font-medium text-ink dark:text-white">{PROFILE.name}</span>. Click a
            prompt above or type a question below (e.g., <em>&quot;pricing&quot;</em>,{' '}
            <em>&quot;ehr&quot;</em>, <em>&quot;kenvue&quot;</em>, <em>&quot;contact&quot;</em>).
          </div>

          {messages.map((msg) => (
            <div key={msg.id} className="space-y-2.5">
              <div className="flex justify-end">
                <div className="px-3.5 py-2 rounded-xl bg-ink dark:bg-white text-white dark:text-ink text-xs font-medium max-w-[85%]">
                  {msg.question}
                </div>
              </div>
              <div
                className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-ink dark:text-zinc-200 leading-relaxed text-xs sm:text-sm"
                dangerouslySetInnerHTML={{ __html: msg.answerHtml }}
              />
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-3 border-t border-hairline dark:border-darkBorder bg-paper/50 dark:bg-darkBg/50 flex items-center gap-2"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Shubham's work, stack, or impact..."
            className="flex-1 bg-transparent px-3 py-2 text-sm text-ink dark:text-white placeholder:text-slateMuted dark:placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="submit"
            className="px-3.5 py-2 rounded-xl bg-ink dark:bg-white text-white dark:text-ink text-xs font-medium hover:opacity-90 transition-opacity shrink-0"
          >
            Ask →
          </button>
        </form>
      </div>
    </div>
  );
}
