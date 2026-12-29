/**
 * Zero-dependency Web Audio tactile editorial SFX engine.
 * Synthesizes crisp mechanical shutter clicks, paper page rustles,
 * rubber ink stamp thuds, Nikon AF-lock double beeps, and festive pops
 * with 0ms latency and zero extra network downloads.
 */

let audioCtx: AudioContext | null = null;
let sfxEnabled = true;

function getContext(): AudioContext | null {
  if (!sfxEnabled || typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setSfxEnabled(enabled: boolean) {
  sfxEnabled = enabled;
}

export function unlockSfx() {
  getContext();
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/** Soft uncoated cotton-paper page turn rustle */
export function playPageFlip() {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, 0.14);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1100, now);
  filter.frequency.exponentialRampToValueAtTime(2400, now + 0.12);
  filter.Q.value = 1.4;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.065, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.14);
}

/** Warm slipcase unseal swoosh + soft sunlit chord */
export function playUnseal() {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  playPageFlip();

  const freqs = [349.23, 440.0, 523.25, 659.25]; // Fmaj7 warm lift
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(f, now + idx * 0.045);

    const gain = ctx.createGain();
    const t0 = now + idx * 0.045;
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(0.04, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.55);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.58);
  });
}

/** Crisp mechanical 35mm SLR camera shutter click */
export function playShutter() {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // First curtain click + second curtain snap (42ms apart)
  [0, 0.042].forEach((offset, i) => {
    const t0 = now + offset;
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.032);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = i === 0 ? 2200 : 1650;
    filter.Q.value = 1.8;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(i === 0 ? 0.14 : 0.1, t0 + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.03);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(t0);
    noise.stop(t0 + 0.032);
  });
}

/** Satisfying heavy rubber-ink stamp thud onto archival paper */
export function playStamp() {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(165, now);
  osc.frequency.exponentialRampToValueAtTime(48, now + 0.11);

  const oscGain = ctx.createGain();
  oscGain.gain.setValueAtTime(0.001, now);
  oscGain.gain.linearRampToValueAtTime(0.22, now + 0.008);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.14);

  // Subtle paper contact slap
  const slap = ctx.createBufferSource();
  slap.buffer = createNoiseBuffer(ctx, 0.045);
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 900;
  const slapGain = ctx.createGain();
  slapGain.gain.setValueAtTime(0.09, now);
  slapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);

  slap.connect(lp);
  lp.connect(slapGain);
  slapGain.connect(ctx.destination);
  slap.start(now);
  slap.stop(now + 0.045);
}

/** Playful crisp sparkle/bubble pop (lucky badge, Polaroid flip, meme toast) */
export function playPop() {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(460, now);
  osc.frequency.exponentialRampToValueAtTime(860, now + 0.075);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.085, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}

/** Classic Nikon camera AF-LOCK double focus confirmation beep */
export function playFocusBeep() {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  [0, 0.075].forEach((offset) => {
    const t0 = now + offset;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2480, t0);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(0.055, t0 + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.06);
  });
}

/** Gentle liquid bubble blip during hold-to-pour */
export function playPourTick(pitchRatio = 0.5) {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const base = 300 + Math.min(1.5, Math.max(0, pitchRatio)) * 380;
  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(base, now);
  osc.frequency.exponentialRampToValueAtTime(base * 1.32, now + 0.045);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.042, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.055);
}

/** Festive crystal glass clink / celebratory chime */
export function playGlassClink() {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  [1760, 2637, 3520].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.055 / (i + 1), now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.42 - i * 0.07);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.45);
  });
}

/** Subtle cardstock swoosh when flipping HoloCard or tearing Paddock VIP ticket */
export function playCardFlip() {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, 0.16);
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(750, now);
  filter.frequency.exponentialRampToValueAtTime(1950, now + 0.14);
  filter.Q.value = 1.2;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.075, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.16);
}
