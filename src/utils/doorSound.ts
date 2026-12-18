let sfxMuted = false;

export function setSfxMuted(muted: boolean): void {
  sfxMuted = muted;
}

export interface FlowerBurstDetail {
  x: number;
  y: number;
  intensity?: 'soft' | 'grand';
}

export function emitFlowerBurst(x: number, y: number, intensity: 'soft' | 'grand' = 'soft'): void {
  window.dispatchEvent(
    new CustomEvent<FlowerBurstDetail>('tet:flower-burst', {
      detail: { x, y, intensity },
    })
  );
}

export function emitElementFlowerBurst(el: HTMLElement | null, intensity: 'soft' | 'grand' = 'soft'): void {
  if (!el) return;
  const rect = el.getBoundingClientRect();
  emitFlowerBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, intensity);
}

function getAudioContext(): AudioContext | null {
  if (sfxMuted) return null;
  const AudioCtx =
    window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  return new AudioCtx();
}

/**
 * Synthesizes a brief, atmospheric temple/stadium gate-opening SFX
 * (warm heavy wood creak + bright festive golden chime + breeze whoosh).
 */
export function playDoorOpenSfx(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.42, now);
    master.connect(ctx.destination);

    // 1. Soft wooden door resonance (0.0s -> 0.72s)
    const thudOsc = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thudOsc.type = 'sine';
    thudOsc.frequency.setValueAtTime(105, now);
    thudOsc.frequency.exponentialRampToValueAtTime(44, now + 0.28);
    thudGain.gain.setValueAtTime(0.48, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    thudOsc.connect(thudGain);
    thudGain.connect(master);
    thudOsc.start(now);
    thudOsc.stop(now + 0.34);

    // Gentle wooden hinge glide
    const creakOsc = ctx.createOscillator();
    const creakFilter = ctx.createBiquadFilter();
    const creakGain = ctx.createGain();
    creakOsc.type = 'triangle';
    creakOsc.frequency.setValueAtTime(165, now + 0.05);
    creakOsc.frequency.linearRampToValueAtTime(228, now + 0.35);
    creakOsc.frequency.linearRampToValueAtTime(182, now + 0.72);
    creakFilter.type = 'bandpass';
    creakFilter.frequency.setValueAtTime(380, now + 0.05);
    creakFilter.Q.setValueAtTime(5.0, now + 0.05);

    creakGain.gain.setValueAtTime(0.001, now + 0.05);
    creakGain.gain.linearRampToValueAtTime(0.14, now + 0.18);
    creakGain.gain.exponentialRampToValueAtTime(0.001, now + 0.76);

    creakOsc.connect(creakFilter);
    creakFilter.connect(creakGain);
    creakGain.connect(master);
    creakOsc.start(now + 0.05);
    creakOsc.stop(now + 0.78);

    // 2. Silky spring breeze whoosh
    const bufferSize = Math.floor(ctx.sampleRate * 0.8);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(260, now + 0.1);
    noiseFilter.frequency.exponentialRampToValueAtTime(1200, now + 0.55);
    noiseFilter.Q.setValueAtTime(1.1, now + 0.1);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, now + 0.1);
    noiseGain.gain.linearRampToValueAtTime(0.18, now + 0.3);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(master);
    noise.start(now + 0.1);

    // 3. Festive golden pentatonic shimmer bell
    const chimeFreqs = [587.33, 739.99, 880.0, 1174.66]; // D5, F#5, A5, D6
    chimeFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = now + 0.2 + idx * 0.08;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.1, t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.82);
      osc.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + 0.85);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 1700);
  } catch {
    // Ignore audio context restrictions
  }
}

/**
 * Warm Vietnamese Tết festival drumbeat ("Tùng!") when clicking the 3D Drum prop.
 */
export function playDrumHitSfx(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.36);
    gain.gain.setValueAtTime(0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.44);

    // Subtle drumskin attack transient
    const overtone = ctx.createOscillator();
    const oGain = ctx.createGain();
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(270, now);
    overtone.frequency.exponentialRampToValueAtTime(88, now + 0.12);
    oGain.gain.setValueAtTime(0.22, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    overtone.connect(oGain);
    oGain.connect(ctx.destination);
    overtone.start(now);
    overtone.stop(now + 0.15);

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 600);
  } catch {}
}

/**
 * Sparkling auspicious golden chime when clicking the 3D Trophy or TVQ Crest.
 */
export function playTrophyChimeSfx(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const notes = [659.25, 830.61, 987.77, 1318.51]; // E5, G#5, B5, E6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = now + idx * 0.055;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.12, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.58);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 850);
  } catch {}
}

/**
 * Playful jade/bell pop when clicking Couplets, Lanterns, Chibi Goats, or Player Portrait.
 */
export function playLuckyBounceSfx(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const notes = [523.25, 783.99, 1046.5]; // C5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = now + idx * 0.045;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 600);
  } catch {}
}
