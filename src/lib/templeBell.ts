/**
 * Deep Cast-Bronze Indian Temple Bell (Ghanta) Web Audio API synthesizer.
 * Zero external audio files; plays strictly on explicit user interaction (never auto-plays).
 */

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  return sharedAudioCtx;
}

function triggerBronzeGhanta(ctx: AudioContext): void {
  const now = ctx.currentTime + 0.015;

  // Low-shelf warmth so heavy bronze body is audible even on phone speakers
  const lowShelf = ctx.createBiquadFilter();
  lowShelf.type = 'lowshelf';
  lowShelf.frequency.setValueAtTime(340, now);
  lowShelf.gain.setValueAtTime(5.5, now);

  // Gentle low-pass sweep so bright brass shimmer melts into deep temple hum
  const toneFilter = ctx.createBiquadFilter();
  toneFilter.type = 'lowpass';
  toneFilter.frequency.setValueAtTime(3600, now);
  toneFilter.frequency.exponentialRampToValueAtTime(720, now + 5.0);
  toneFilter.Q.setValueAtTime(0.9, now);

  // Soft dynamics safety limiter so rich harmonics never distort
  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-14, now);
  compressor.knee.setValueAtTime(16, now);
  compressor.ratio.setValueAtTime(3.5, now);
  compressor.attack.setValueAtTime(0.004, now);
  compressor.release.setValueAtTime(0.25, now);

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.001, now);
  masterGain.gain.exponentialRampToValueAtTime(0.36, now + 0.014);
  masterGain.gain.exponentialRampToValueAtTime(0.0005, now + 5.3);

  lowShelf.connect(toneFilter);
  toneFilter.connect(compressor);
  compressor.connect(masterGain);
  masterGain.connect(ctx.destination);

  // Stone-sanctum multi-tap temple hall reverberation
  [
    { time: 0.085, level: 0.28, cutoff: 1800 },
    { time: 0.185, level: 0.2, cutoff: 1350 },
    { time: 0.32, level: 0.13, cutoff: 980 },
    { time: 0.49, level: 0.075, cutoff: 760 },
  ].forEach(({ time, level, cutoff }) => {
    const delay = ctx.createDelay(0.6);
    delay.delayTime.setValueAtTime(time, now);
    const echoFilter = ctx.createBiquadFilter();
    echoFilter.type = 'lowpass';
    echoFilter.frequency.setValueAtTime(cutoff, now);
    const echoGain = ctx.createGain();
    echoGain.gain.setValueAtTime(level, now);

    toneFilter.connect(delay);
    delay.connect(echoFilter);
    echoFilter.connect(echoGain);
    echoGain.connect(compressor);
  });

  // Heavy bronze clapper impact transient (thud + metallic ring)
  const strikeLength = Math.floor(ctx.sampleRate * 0.036);
  const strikeBuf = ctx.createBuffer(1, strikeLength, ctx.sampleRate);
  const strikeData = strikeBuf.getChannelData(0);
  for (let i = 0; i < strikeLength; i++) {
    const env = Math.pow(1 - i / strikeLength, 2.4);
    strikeData[i] = (Math.random() * 2 - 1) * env;
  }
  const strikeSrc = ctx.createBufferSource();
  strikeSrc.buffer = strikeBuf;
  const strikeFilter = ctx.createBiquadFilter();
  strikeFilter.type = 'bandpass';
  strikeFilter.frequency.setValueAtTime(1750, now);
  strikeFilter.Q.setValueAtTime(2.2, now);
  const strikeGain = ctx.createGain();
  strikeGain.gain.setValueAtTime(0.24, now);
  strikeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
  strikeSrc.connect(strikeFilter);
  strikeFilter.connect(strikeGain);
  strikeGain.connect(lowShelf);
  strikeSrc.start(now);

  // Subtle low bronze strike thump (pitch-dropping warm body impact)
  const thumpOsc = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  thumpOsc.type = 'sine';
  thumpOsc.frequency.setValueAtTime(165, now);
  thumpOsc.frequency.exponentialRampToValueAtTime(92, now + 0.14);
  thumpGain.gain.setValueAtTime(0.32, now);
  thumpGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.19);
  thumpOsc.connect(thumpGain);
  thumpGain.connect(lowShelf);
  thumpOsc.start(now);
  thumpOsc.stop(now + 0.22);

  // Deep cast-bronze Indian temple ghanta partials [freqHz, weight, decaySec, oscType]
  // Centered on D3/D4 (146.8 Hz hum + 293.7 Hz prime) for rich depth on mobile & headphones
  const partials: [number, number, number, OscillatorType][] = [
    [146.83, 0.72, 5.2, 'sine'], // Deep sanctum sub-hum
    [147.85, 0.36, 4.9, 'sine'], // Slow warm hum beating
    [220.0, 0.34, 4.4, 'triangle'], // Warm lower fifth chest resonance
    [293.66, 0.92, 4.7, 'sine'], // Primary heavy bronze prime tone
    [295.3, 0.56, 4.4, 'sine'], // Natural ghanta shimmer beating pair
    [349.23, 0.32, 3.6, 'sine'], // Classical cast-bell minor-third tierce
    [440.0, 0.28, 3.1, 'sine'], // Resonant fifth overtone
    [587.33, 0.38, 2.7, 'sine'], // Nominal octave ring
    [589.8, 0.2, 2.4, 'sine'], // Octave shimmer beating pair
    [880.0, 0.16, 1.8, 'sine'], // Upper bronze ring
    [1176.0, 0.11, 1.2, 'sine'], // Initial brass bell brightness
    [1568.0, 0.06, 0.75, 'sine'], // Delicate metallic edge
  ];

  partials.forEach(([freq, weight, duration, type]) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(weight, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0004, now + duration);

    osc.connect(gain);
    gain.connect(lowShelf);
    osc.start(now);
    osc.stop(now + duration + 0.12);
  });
}

export function playTempleBellChime(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => triggerBronzeGhanta(ctx))
        .catch(() => {});
      return;
    }
    triggerBronzeGhanta(ctx);
  } catch {
    // Gracefully ignore audio restrictions
  }
}
