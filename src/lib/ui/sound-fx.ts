'use client';

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  peakGain = 0.14
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Crisp two-note upward chime for a correct answer */
export function playCorrectSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 587.33, 0, 0.14, 'triangle', 0.14);     // D5
  playTone(ctx, 880.0, 0.09, 0.22, 'triangle', 0.15);   // A5
}

/** Soft low double-thud for an incorrect answer */
export function playWrongSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 220, 0, 0.12, 'sawtooth', 0.06);        // A3
  playTone(ctx, 185, 0.09, 0.18, 'sawtooth', 0.06);     // F#3
}

/** Uplifting 4-note fanfare when completing a chapter or unit */
export function playCelebrateSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 523.25, 0, 0.15, 'triangle', 0.14);     // C5
  playTone(ctx, 659.25, 0.1, 0.15, 'triangle', 0.14);   // E5
  playTone(ctx, 783.99, 0.2, 0.18, 'triangle', 0.15);   // G5
  playTone(ctx, 1046.5, 0.31, 0.38, 'triangle', 0.16);  // C6
}
