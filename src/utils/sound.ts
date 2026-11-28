// Low-latency Web Audio API synthesizer for tactile jelly-glass feedback

let audioCtx: AudioContext | null = null;
let soundEnabled = true;
let lastHoverSoundAt = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || !soundEnabled) return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
}

/**
 * Subtle, warm low-frequency damped thud for tactile jelly-glass press/selection.
 */
export function playGlassThud(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Warm damped body thud
  const bodyOsc = ctx.createOscillator();
  const bodyGain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(420, now);

  bodyOsc.type = 'sine';
  bodyOsc.frequency.setValueAtTime(155, now);
  bodyOsc.frequency.exponentialRampToValueAtTime(52, now + 0.08);

  bodyGain.gain.setValueAtTime(0.001, now);
  bodyGain.gain.linearRampToValueAtTime(0.11, now + 0.006);
  bodyGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);

  bodyOsc.connect(filter);
  filter.connect(bodyGain);
  bodyGain.connect(ctx.destination);

  bodyOsc.start(now);
  bodyOsc.stop(now + 0.095);

  // Micro glass surface transient
  const tapOsc = ctx.createOscillator();
  const tapGain = ctx.createGain();

  tapOsc.type = 'triangle';
  tapOsc.frequency.setValueAtTime(540, now);
  tapOsc.frequency.exponentialRampToValueAtTime(210, now + 0.022);

  tapGain.gain.setValueAtTime(0.032, now);
  tapGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.025);

  tapOsc.connect(tapGain);
  tapGain.connect(ctx.destination);

  tapOsc.start(now);
  tapOsc.stop(now + 0.028);
}

/**
 * Ultra-subtle crystalline tick for hover entry and tab changes.
 */
export function playGlassTick(bypassCooldown = false): void {
  const nowMs = performance.now();
  if (!bypassCooldown && nowMs - lastHoverSoundAt < 90) return;
  lastHoverSoundAt = nowMs;

  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(1320, now);
  osc.frequency.exponentialRampToValueAtTime(760, now + 0.018);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.024, now + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.022);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.025);
}

/**
 * Clean dual-harmonic confirmation ping for copy actions.
 */
export function playGlassConfirm(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [880, 1318.5];

  notes.forEach((freq, i) => {
    const start = now + i * 0.038;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.035, start + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.075);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + 0.08);
  });
}
