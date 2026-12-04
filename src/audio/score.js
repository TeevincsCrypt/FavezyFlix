/**
 * FAVEZYFLIX original score.
 * A slow, warm, cinematic ambient piece synthesised live with the Web Audio API:
 * detuned string-like pads, a soft sub bass and a sparse bell motif, through a
 * generated reverb. No audio files and no licensing needed.
 *
 * If a `src` is passed, that audio file is played (looped) instead.
 */

const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Bb maj7 → F add9 → C sus → D m7   (warm, hopeful, cinematic)
const PROGRESSION = [
  { bass: 34, pad: [58, 62, 65, 69], bells: [77, 74, 70, 81] },
  { bass: 29, pad: [53, 57, 60, 67], bells: [72, 76, 79, 77] },
  { bass: 36, pad: [55, 60, 64, 67], bells: [79, 76, 72, 74] },
  { bass: 38, pad: [57, 62, 65, 69], bells: [74, 77, 81, 76] },
];
const CHORD_SECONDS = 6.4;

function makeImpulse(ctx, seconds = 4.5, decay = 2.8) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const buffer = ctx.createBuffer(2, length, rate);
  for (let c = 0; c < 2; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
  }
  return buffer;
}

export function createScore({ src } = {}) {
  const Ctx = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
  if (!Ctx) return null;

  const ctx = new Ctx();
  const master = ctx.createGain();
  master.gain.value = 0;
  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = -18;
  compressor.ratio.value = 3;
  master.connect(compressor).connect(ctx.destination);

  const reverb = ctx.createConvolver();
  reverb.buffer = makeImpulse(ctx);
  const wet = ctx.createGain();
  wet.gain.value = 0.6;
  reverb.connect(wet).connect(master);

  const dry = ctx.createGain();
  dry.gain.value = 0.55;
  dry.connect(master);

  const bus = ctx.createGain();
  bus.connect(dry);
  bus.connect(reverb);

  let mediaEl = null;
  let timer = null;
  let nextTime = 0;
  let step = 0;
  let running = false;

  /* ---------- voices ---------- */

  function pad(notes, t, dur) {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(500, t);
    filter.frequency.linearRampToValueAtTime(1300, t + dur * 0.5);
    filter.frequency.linearRampToValueAtTime(600, t + dur + 2);
    filter.Q.value = 0.6;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.07, t + 2.2);
    env.gain.setValueAtTime(0.07, t + dur - 0.4);
    env.gain.linearRampToValueAtTime(0.0001, t + dur + 2.6);
    filter.connect(env).connect(bus);

    notes.forEach((n) => {
      [-7, 7].forEach((detune) => {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.value = midiToHz(n);
        osc.detune.value = detune;
        osc.connect(filter);
        osc.start(t);
        osc.stop(t + dur + 2.8);
      });
    });
  }

  function bass(note, t, dur) {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = midiToHz(note + 12);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.16, t + 1.4);
    env.gain.linearRampToValueAtTime(0.0001, t + dur + 1.2);
    osc.connect(env).connect(dry);
    osc.start(t);
    osc.stop(t + dur + 1.4);
  }

  function bell(note, t, gain = 0.045) {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = midiToHz(note);
    const over = ctx.createOscillator();
    over.type = 'triangle';
    over.frequency.value = midiToHz(note + 12);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(gain, t + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
    const overGain = ctx.createGain();
    overGain.gain.value = 0.25;
    osc.connect(env);
    over.connect(overGain).connect(env);
    env.connect(bus);
    osc.start(t);
    over.start(t);
    osc.stop(t + 3.3);
    over.stop(t + 3.3);
  }

  function scheduleChord(t) {
    const chord = PROGRESSION[step % PROGRESSION.length];
    pad(chord.pad, t, CHORD_SECONDS);
    bass(chord.bass, t, CHORD_SECONDS);
    // bells enter after the first full progression
    if (step >= PROGRESSION.length) {
      chord.bells.forEach((n, i) => bell(n, t + 0.8 + i * 1.35, i === 0 ? 0.05 : 0.035));
    }
    step++;
  }

  function tick() {
    while (nextTime < ctx.currentTime + 1.5) {
      scheduleChord(nextTime);
      nextTime += CHORD_SECONDS;
    }
  }

  /* ---------- public API ---------- */

  function start() {
    if (running) return;
    running = true;
    if (ctx.state === 'suspended') ctx.resume();
    if (src) {
      mediaEl = new Audio(src);
      mediaEl.loop = true;
      mediaEl.crossOrigin = 'anonymous';
      ctx.createMediaElementSource(mediaEl).connect(master);
      mediaEl.play().catch(() => {});
      return;
    }
    nextTime = ctx.currentTime + 0.4;
    tick();
    timer = setInterval(tick, 400);
  }

  /** An original opening "swell" for the Play button: a deep hit and a rising shimmer. */
  function swell() {
    if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime + 0.02;

    const boom = ctx.createOscillator();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(95, t);
    boom.frequency.exponentialRampToValueAtTime(34, t + 1.6);
    const boomEnv = ctx.createGain();
    boomEnv.gain.setValueAtTime(0.0001, t);
    boomEnv.gain.exponentialRampToValueAtTime(0.55, t + 0.03);
    boomEnv.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
    boom.connect(boomEnv).connect(dry);
    boomEnv.connect(reverb);
    boom.start(t);
    boom.stop(t + 2.5);

    [70, 74, 77, 82].forEach((n, i) => bell(n, t + 0.25 + i * 0.12, 0.05));
  }

  function setVolume(v) {
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(Math.max(0, Math.min(1, v)) * 0.9, now, 0.25);
  }

  function suspend() {
    if (ctx.state === 'running') ctx.suspend();
  }
  function resume() {
    if (ctx.state === 'suspended') ctx.resume();
  }

  function destroy() {
    clearInterval(timer);
    mediaEl?.pause();
    ctx.close();
  }

  return { start, swell, setVolume, suspend, resume, destroy };
}
