// Futuristic J.A.R.V.I.S. HUD Audio Synthesizer via Web Audio API

let audioCtx: AudioContext | null = null;
let muted = false;

export const setMuted = (value: boolean) => {
  muted = value;
};

export const getMuted = () => {
  return muted;
};

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch((err) => console.log('Audio Context resume failed:', err));
  }
  return audioCtx;
}

/**
 * Standard interface beep
 */
export const playBeep = (freq = 800, duration = 0.06, type: OscillatorType = 'sine', volume = 0.1) => {
  if (muted) return;
  try {
    const ctx = initAudio();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    // Smooth envelope to avoid audio clicks
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch (error) {
    // Fail silently if audio blocked
  }
};

/**
 * Sci-Fi UI Click
 */
export const playClick = () => {
  playBeep(1200, 0.04, 'sine', 0.12);
};

/**
 * Hover Navigation chime
 */
export const playHover = () => {
  playBeep(980, 0.03, 'sine', 0.04);
};

/**
 * Keystroke click for terminal typing
 */
export const playKeystroke = () => {
  // A dual frequency short pop for typing simulation
  if (muted) return;
  try {
    const ctx = initAudio();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    // Add minor variation in frequency for organic mechanical keyboard feel
    const randomFreq = 1600 + Math.random() * 200;
    osc.frequency.setValueAtTime(randomFreq, ctx.currentTime);

    gain.gain.setValueAtTime(0.015, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.02);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.02);
  } catch (e) {}
};

/**
 * Arc Reactor Power Up / Charging sound
 */
export const playPowerUp = () => {
  if (muted) return;
  try {
    const ctx = initAudio();
    if (!ctx) return;

    const duration = 1.8;
    const now = ctx.currentTime;

    // Sub-bass rumble
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(40, now);
    subOsc.frequency.linearRampToValueAtTime(120, now + duration);
    subGain.gain.setValueAtTime(0.2, now);
    subGain.gain.linearRampToValueAtTime(0.01, now + duration);
    subOsc.connect(subGain);
    subGain.connect(ctx.destination);

    // High frequency charge sweep
    const sweepOsc = ctx.createOscillator();
    const sweepGain = ctx.createGain();
    sweepOsc.type = 'triangle';
    sweepOsc.frequency.setValueAtTime(120, now);
    // Exponential sweep up to represent intense power accumulation
    sweepOsc.frequency.exponentialRampToValueAtTime(1400, now + duration);

    sweepGain.gain.setValueAtTime(0.001, now);
    sweepGain.gain.linearRampToValueAtTime(0.12, now + duration - 0.4);
    sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    sweepOsc.connect(sweepGain);
    sweepGain.connect(ctx.destination);

    subOsc.start(now);
    subOsc.stop(now + duration);

    sweepOsc.start(now);
    sweepOsc.stop(now + duration);

    // Final blast chime
    setTimeout(() => {
      playBeep(1600, 0.4, 'sine', 0.2);
      setTimeout(() => {
        playBeep(2000, 0.5, 'sine', 0.1);
      }, 80);
    }, duration * 1000 - 150);

  } catch (e) {}
};

/**
 * System Exit / Power down whine
 */
export const playPowerDown = () => {
  if (muted) return;
  try {
    const ctx = initAudio();
    if (!ctx) return;

    const duration = 1.2;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(900, now);
    osc.frequency.exponentialRampToValueAtTime(50, now + duration);

    // Low-pass filter to make it sound muffled and descending
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, now);
    filter.frequency.linearRampToValueAtTime(100, now + duration);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  } catch (e) {}
};

/**
 * Diagnostic confirm chime
 */
export const playSuccess = () => {
  if (muted) return;
  try {
    const ctx = initAudio();
    if (!ctx) return;
    
    // Quick dual ascending note
    playBeep(650, 0.08, 'sine', 0.1);
    setTimeout(() => {
      playBeep(980, 0.15, 'sine', 0.12);
    }, 90);
  } catch (e) {}
};

/**
 * Warning indicator beep
 */
export const playWarning = () => {
  if (muted) return;
  try {
    playBeep(420, 0.12, 'square', 0.05);
    setTimeout(() => {
      playBeep(420, 0.12, 'square', 0.05);
    }, 180);
  } catch (e) {}
};
