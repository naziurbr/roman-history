/**
 * Ambient soundscape, generated entirely with the WebAudio API — no assets.
 * Wind (filtered noise) + a low drone + a distant bell every so often.
 * Starts muted; only ever created from a user gesture.
 */
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let bellTimer: number | null = null;
let running = false;

function noiseBuffer(c: AudioContext) {
  const len = c.sampleRate * 4;
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02; // brown-ish noise = wind
    d[i] = last * 3.5;
  }
  return buf;
}

function bell(c: AudioContext, out: GainNode) {
  const t = c.currentTime;
  [1, 2.02, 2.99].forEach((mult, i) => {
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = "sine";
    osc.frequency.value = 261.6 * mult;
    const peak = [0.14, 0.06, 0.025][i];
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 6.5);
    osc.connect(g).connect(out);
    osc.start(t);
    osc.stop(t + 7);
  });
}

function scheduleBell(c: AudioContext, out: GainNode) {
  const loop = () => {
    if (!running) return;
    bell(c, out);
    bellTimer = window.setTimeout(loop, 14000 + Math.random() * 14000);
  };
  bellTimer = window.setTimeout(loop, 6000);
}

function build(c: AudioContext) {
  master = c.createGain();
  master.gain.value = 0.0001;
  master.connect(c.destination);

  // --- Wind ---
  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c);
  src.loop = true;
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 620;
  lp.Q.value = 0.7;
  const windGain = c.createGain();
  windGain.gain.value = 0.5;
  const lfo = c.createOscillator();
  lfo.frequency.value = 0.05;
  const lfoGain = c.createGain();
  lfoGain.gain.value = 340;
  lfo.connect(lfoGain).connect(lp.frequency);
  const gust = c.createOscillator();
  gust.frequency.value = 0.033;
  const gustGain = c.createGain();
  gustGain.gain.value = 0.22;
  gust.connect(gustGain).connect(windGain.gain);
  src.connect(lp).connect(windGain).connect(master);
  src.start();
  lfo.start();
  gust.start();

  // --- Drone ---
  const droneBus = c.createGain();
  droneBus.gain.value = 0.1;
  const dlp = c.createBiquadFilter();
  dlp.type = "lowpass";
  dlp.frequency.value = 260;
  droneBus.connect(dlp).connect(master);
  [55, 82.5, 110].forEach((f, i) => {
    const o = c.createOscillator();
    o.type = i === 2 ? "triangle" : "sine";
    o.frequency.value = f;
    const g = c.createGain();
    g.gain.value = [0.5, 0.28, 0.12][i];
    const trem = c.createOscillator();
    trem.frequency.value = 0.07 + i * 0.021;
    const tg = c.createGain();
    tg.gain.value = [0.14, 0.1, 0.06][i];
    trem.connect(tg).connect(g.gain);
    trem.start();
    o.connect(g).connect(droneBus);
    o.start();
  });
}

export async function startAmbient(): Promise<boolean> {
  try {
    const AC: typeof AudioContext | undefined =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return false;
    if (!ctx) {
      ctx = new AC();
      build(ctx);
    }
    await ctx.resume();
    const now = ctx.currentTime;
    master!.gain.cancelScheduledValues(now);
    master!.gain.setValueAtTime(Math.max(master!.gain.value, 0.0001), now);
    master!.gain.exponentialRampToValueAtTime(0.5, now + 3);
    running = true;
    scheduleBell(ctx, master!);
    return true;
  } catch {
    return false;
  }
}

export function stopAmbient(): boolean {
  if (!ctx || !master) return false;
  running = false;
  if (bellTimer) window.clearTimeout(bellTimer);
  const now = ctx.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
  const c = ctx;
  window.setTimeout(() => {
    if (!running) c.suspend().catch(() => {});
  }, 1600);
  return false;
}

export function isAmbientRunning() {
  return running;
}
