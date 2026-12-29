import { FormEvent, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Copy, ExternalLink, Loader2, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessToast: (msg: string) => void;
}

const INQUIRY_TYPES = [
  'Full-Time Role',
  'Automation / AI Consulting',
  'Project Collaboration',
  'General Inquiry',
];

export function ContactModal({ isOpen, onClose, onSuccessToast }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');
  const [fallbackMailto, setFallbackMailto] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setErrorText('');
      setFallbackMailto('');
      requestAnimationFrame(() => nameRef.current?.focus());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry (${inquiryType}) - ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${inquiryType}\n\n${message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honey) return;
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const mailtoUrl = buildMailtoUrl();
    setFallbackMailto(mailtoUrl);

    if (!PROFILE.web3formsKey) {
      // No API key configured yet: open pre-filled email draft immediately without hanging
      window.location.href = mailtoUrl;
      setStatus('sent');
      onSuccessToast('Opened pre-filled inquiry draft!');
      return;
    }

    setStatus('submitting');
    setErrorText('');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: PROFILE.web3formsKey,
          name: name.trim(),
          email: email.trim(),
          subject: `Portfolio Inquiry (${inquiryType}) from ${name.trim()}`,
          inquiry_type: inquiryType,
          message: message.trim(),
        }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to send message');
      }

      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
      onSuccessToast(`Inquiry sent to ${PROFILE.name}!`);
    } catch {
      setStatus('error');
      setErrorText('Form delivery timed out. Use the button below to send via email instead.');
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contactModalTitle"
    >
      <div className="absolute inset-0 bg-black/45 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg rounded-2xl border border-hairline dark:border-darkBorder bg-white dark:bg-darkCard p-6 sm:p-7 shadow-2xl fade-in-up">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact form"
          className="absolute top-5 right-5 p-2 rounded-full border border-hairline dark:border-darkBorder text-slateMuted hover:text-ink dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {status === 'sent' ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-xl font-bold text-ink dark:text-white">
                {PROFILE.web3formsKey ? 'Message sent' : 'Ready to send'}
              </h3>
              <p className="text-sm text-slateMuted dark:text-zinc-400 max-w-sm mx-auto">
                {PROFILE.web3formsKey ? (
                  <>
                    Thanks for reaching out! Your inquiry has been delivered directly to{' '}
                    <span className="font-medium text-ink dark:text-white">{PROFILE.name}</span>.
                  </>
                ) : (
                  <>
                    Your inquiry details are ready to send to{' '}
                    <span className="font-medium text-ink dark:text-white">{PROFILE.email}</span>.
                  </>
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {!PROFILE.web3formsKey && fallbackMailto && (
                <a
                  href={fallbackMailto}
                  className="px-4 py-2 rounded-full border border-hairline dark:border-darkBorder text-xs font-medium text-ink dark:text-white inline-flex items-center gap-1.5 hover:border-emerald-500/40"
                >
                  Open Mail App <ExternalLink className="w-3 h-3" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-full bg-ink dark:bg-white text-white dark:text-ink text-xs font-medium hover:opacity-90 transition-opacity"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="space-y-1.5 pr-8">
              <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Get in touch
              </p>
              <h3
                id="contactModalTitle"
                className="font-display text-2xl font-bold tracking-tight text-ink dark:text-white"
              >
                Send an inquiry
              </h3>
              <p className="text-xs sm:text-sm text-slateMuted dark:text-zinc-400">
                Share what you&apos;re looking to build or discuss, and it goes straight to my
                inbox.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="_honey"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contactName"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slateMuted dark:text-zinc-400"
                  >
                    Name
                  </label>
                  <input
                    ref={nameRef}
                    id="contactName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-paper dark:bg-darkBg border border-hairline dark:border-darkBorder text-sm text-ink dark:text-white placeholder:text-slateMuted/60 focus:outline-none focus:border-emerald-500/60"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="contactEmail"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slateMuted dark:text-zinc-400"
                  >
                    Email
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-paper dark:bg-darkBg border border-hairline dark:border-darkBorder text-sm text-ink dark:text-white placeholder:text-slateMuted/60 focus:outline-none focus:border-emerald-500/60"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-slateMuted dark:text-zinc-400">
                  What&apos;s this about?
                </span>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                        inquiryType === type
                          ? 'bg-ink dark:bg-white text-white dark:text-ink border-ink dark:border-white'
                          : 'bg-paper dark:bg-darkBg text-slateMuted dark:text-zinc-300 border-hairline dark:border-darkBorder hover:border-emerald-500/40'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contactMessage"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slateMuted dark:text-zinc-400"
                >
                  Details &amp; Needs
                </label>
                <textarea
                  id="contactMessage"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, workflow challenge, or project..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-paper dark:bg-darkBg border border-hairline dark:border-darkBorder text-sm text-ink dark:text-white placeholder:text-slateMuted/60 focus:outline-none focus:border-emerald-500/60 resize-none"
                />
              </div>

              {status === 'error' && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
                  <p className="text-xs font-mono text-rose-600 dark:text-rose-400">{errorText}</p>
                  <div className="flex flex-wrap gap-2">
                    {fallbackMailto && (
                      <a
                        href={fallbackMailto}
                        className="px-3 py-1.5 rounded-full bg-ink dark:bg-white text-white dark:text-ink text-xs font-medium inline-flex items-center gap-1.5"
                      >
                        Send via Email App <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(PROFILE.email);
                        onSuccessToast(`Copied ${PROFILE.email}`);
                      }}
                      className="px-3 py-1.5 rounded-full border border-hairline dark:border-darkBorder text-xs font-medium inline-flex items-center gap-1.5"
                    >
                      <Copy className="w-3 h-3" /> Copy Email
                    </button>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-full border border-hairline dark:border-darkBorder text-xs font-medium text-slateMuted dark:text-zinc-300 hover:text-ink dark:hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="px-5 py-2 rounded-full bg-ink dark:bg-white text-white dark:text-ink text-xs font-medium hover:opacity-90 transition-opacity inline-flex items-center gap-1.5 disabled:opacity-60"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Send Inquiry
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
