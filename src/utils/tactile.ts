let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      sharedAudioCtx = new AudioContextClass();
    }
  }
  if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function playClickSound(enabled: boolean): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(320, now);
    filter.connect(ctx.destination);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.028);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);

    osc.connect(gain);
    gain.connect(filter);
    osc.start(now);
    osc.stop(now + 0.04);

    const tickOsc = ctx.createOscillator();
    const tickGain = ctx.createGain();
    tickOsc.type = 'sine';
    tickOsc.frequency.setValueAtTime(1650, now);
    tickOsc.frequency.exponentialRampToValueAtTime(750, now + 0.015);

    tickGain.gain.setValueAtTime(0.0001, now);
    tickGain.gain.linearRampToValueAtTime(0.045, now + 0.002);
    tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

    tickOsc.connect(tickGain);
    tickGain.connect(filter);
    tickOsc.start(now);
    tickOsc.stop(now + 0.022);
  } catch {
    // Ignore Web Audio errors on restricted browsers
  }
}

export function spawnClickSplash(root: HTMLElement | null, x: number, y: number): void {
  if (!root || typeof x !== 'number' || typeof y !== 'number') return;

  const ring = document.createElement('span');
  ring.className = 'click-ring';
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  root.appendChild(ring);

  const dotCount = 6;
  const baseAngle = Math.random() * Math.PI * 2;
  for (let i = 0; i < dotCount; i++) {
    const dot = document.createElement('span');
    dot.className = 'click-dot';
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;

    const angle = baseAngle + (Math.PI * 2 * i) / dotCount + (Math.random() - 0.5) * 0.25;
    const distance = 18 + Math.random() * 14;
    dot.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    dot.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);

    root.appendChild(dot);
    setTimeout(() => dot.remove(), 500);
  }

  setTimeout(() => ring.remove(), 520);
}
