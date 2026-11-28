// Original music bed for the demo video, synthesised from code (no samples, no third-party audio).
// 120 BPM, A minor (Am F C G), one chord per 2 s bar, shaped to the storyboard:
// 0-6 hook (pad), 6-14 premise (+arp), 14-34 demo (+bass, drums), 34-44 result (hit, full),
// 44-52 community (full), 52-57.8 outro (drums out, fade).
// Usage: bun tools/demo-music.ts <out.wav> [seconds]

const SR = 44100;
const out = process.argv[2] ?? 'music.wav';
const DUR = Number(process.argv[3] ?? 57.8);
const N = Math.ceil(DUR * SR);
const L = new Float32Array(N);
const R = new Float32Array(N);

const BEAT = 0.5;
const BAR = 2;
const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

// Am, F, C, G as MIDI chord tones (root position around A3).
const CHORDS = [
  [57, 60, 64],
  [53, 57, 60],
  [48, 52, 55],
  [55, 59, 62],
];
const chordAt = (t: number) => CHORDS[Math.floor(t / BAR) % CHORDS.length]!;

let seed = 1234567;
const noise = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 2147483648 - 1;
};

const add = (i: number, v: number, pan = 0) => {
  if (i < 0 || i >= N) return;
  L[i] += v * (1 - Math.max(0, pan));
  R[i] += v * (1 + Math.min(0, pan));
};

// Section gains, smoothed so entries never click.
const ramp = (t: number, a: number, b: number) =>
  Math.min(1, Math.max(0, (t - a) / (b - a)));
const sections = (t: number) => ({
  pad:
    0.55 +
    0.25 * ramp(t, 12, 14) -
    0.2 * ramp(t, 33.2, 33.9) +
    0.2 * ramp(t, 34, 34.2),
  arp:
    ramp(t, 5.5, 6.5) *
    (1 - 0.6 * ramp(t, 33.2, 33.9) + 0.6 * ramp(t, 34, 34.1)),
  drums: t >= 14 && t < 33.5 ? 1 : t >= 34 && t < 52 ? 1 : 0,
  bass:
    ramp(t, 13.5, 14) * (1 - ramp(t, 52, 54)) * (t >= 33.5 && t < 34 ? 0 : 1),
  master: Math.min(1, t / 1.2) * (1 - ramp(t, DUR - 3, DUR)),
});

// Pad: three detuned soft triangles per chord tone, one-pole low-pass, slow swell each bar.
{
  let lp = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const chord = chordAt(t);
    const inBar = t % BAR;
    const env = 0.75 + 0.25 * Math.sin((Math.PI * inBar) / BAR);
    let s = 0;
    for (const note of chord) {
      const f = hz(note);
      for (const d of [-0.004, 0, 0.004]) {
        const ph = (t * f * (1 + d)) % 1;
        s += (4 * Math.abs(ph - 0.5) - 1) / 9;
      }
    }
    const g = sections(t);
    const x = s * env * g.pad * 0.6;
    lp += 0.08 * (x - lp);
    add(i, lp, 0);
  }
}

// Notes are rendered as short events into the buffers.
const pluck = (
  start: number,
  f: number,
  len: number,
  gain: number,
  pan: number
) => {
  const s0 = Math.floor(start * SR);
  const n = Math.floor(len * SR);
  for (let k = 0; k < n; k++) {
    const t = k / SR;
    const env = Math.exp(-t * 7) * Math.min(1, t * 400);
    const v =
      (Math.sin(2 * Math.PI * f * t) +
        0.35 * Math.sin(4 * Math.PI * f * t) +
        0.12 * Math.sin(6 * Math.PI * f * t)) *
      env *
      gain;
    add(s0 + k, v, pan);
  }
};

// Arp: eighth notes over the chord, two octaves up, with a dotted-eighth echo.
{
  const pattern = [0, 1, 2, 1, 2, 0, 1, 2];
  for (let t = 0; t < DUR; t += BEAT / 2) {
    const g = sections(t);
    if (g.arp <= 0.01) continue;
    const step = Math.round(t / (BEAT / 2)) % pattern.length;
    const note = chordAt(t)[pattern[step]!]! + 12;
    const f = hz(note);
    const gain = 0.14 * g.arp * g.master;
    const pan = step % 2 === 0 ? -0.35 : 0.35;
    pluck(t, f, 0.6, gain, pan);
    pluck(t + 0.375, f, 0.6, gain * 0.35, -pan);
    pluck(t + 0.75, f, 0.6, gain * 0.12, pan);
  }
}

// Bass: root on beats 1 and 3, an octave down, soft sine with a little drive.
for (let t = 0; t < DUR; t += BEAT * 2) {
  const g = sections(t);
  if (g.bass <= 0.01) continue;
  const f = hz(chordAt(t)[0]! - 12);
  const s0 = Math.floor(t * SR);
  const n = Math.floor(0.9 * SR);
  for (let k = 0; k < n; k++) {
    const tt = k / SR;
    const env = Math.exp(-tt * 3) * Math.min(1, tt * 200);
    add(
      s0 + k,
      Math.tanh(1.6 * Math.sin(2 * Math.PI * f * tt)) *
        env *
        0.16 *
        g.bass *
        g.master,
      0
    );
  }
}

// Drums: kick on every beat, closed hat on the off-beats, light clap on 2 and 4.
for (let t = 0; t < DUR; t += BEAT / 2) {
  const g = sections(t);
  if (!g.drums) continue;
  const step = Math.round(t / (BEAT / 2));
  const s0 = Math.floor(t * SR);
  const m = g.master;
  if (step % 2 === 0) {
    let ph = 0;
    for (let k = 0; k < 0.25 * SR; k++) {
      const tt = k / SR;
      ph += (45 + 75 * Math.exp(-tt * 30)) / SR;
      add(
        s0 + k,
        Math.sin(2 * Math.PI * ph) * Math.exp(-tt * 14) * 0.24 * m,
        0
      );
    }
  } else {
    let hp = 0;
    let prev = 0;
    for (let k = 0; k < 0.05 * SR; k++) {
      const x = noise();
      hp = 0.85 * (hp + x - prev);
      prev = x;
      add(s0 + k, hp * Math.exp((-k / SR) * 90) * 0.05 * m, 0.25);
    }
  }
  if (step % 4 === 2) {
    let bp = 0;
    for (let k = 0; k < 0.12 * SR; k++) {
      bp += 0.35 * (noise() - bp);
      add(s0 + k, bp * Math.exp((-k / SR) * 30) * 0.12 * m, -0.1);
    }
  }
}

// Riser into the reveal at 34 s, then a soft low hit.
{
  const a = Math.floor(31.5 * SR);
  const b = Math.floor(34 * SR);
  let lp = 0;
  for (let i = a; i < b; i++) {
    const p = (i - a) / (b - a);
    lp += (0.02 + 0.3 * p * p) * (noise() - lp);
    add(i, lp * p * p * 0.18, 0);
  }
  const s0 = b;
  for (let k = 0; k < 1.6 * SR; k++) {
    const tt = k / SR;
    const v =
      (Math.sin(2 * Math.PI * 55 * tt) +
        0.5 * Math.sin(2 * Math.PI * 110 * tt)) *
      Math.exp(-tt * 2.5) *
      0.22;
    add(s0 + k, v, 0);
  }
}

// Master: fades, soft clip, normalise to -3 dBFS peak.
let peak = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const m = Math.min(1, t / 1.2) * (1 - ramp(t, DUR - 3, DUR));
  L[i] = Math.tanh(L[i]! * m * 1.2);
  R[i] = Math.tanh(R[i]! * m * 1.2);
  peak = Math.max(peak, Math.abs(L[i]!), Math.abs(R[i]!));
}
const norm = peak > 0 ? 0.708 / peak : 1;

const data = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  data.writeInt16LE(
    Math.round(Math.max(-1, Math.min(1, L[i]! * norm)) * 32767),
    i * 4
  );
  data.writeInt16LE(
    Math.round(Math.max(-1, Math.min(1, R[i]! * norm)) * 32767),
    i * 4 + 2
  );
}
const h = Buffer.alloc(44);
h.write('RIFF', 0);
h.writeUInt32LE(36 + data.length, 4);
h.write('WAVE', 8);
h.write('fmt ', 12);
h.writeUInt32LE(16, 16);
h.writeUInt16LE(1, 20);
h.writeUInt16LE(2, 22);
h.writeUInt32LE(SR, 24);
h.writeUInt32LE(SR * 4, 28);
h.writeUInt16LE(4, 32);
h.writeUInt16LE(16, 34);
h.writeUInt32LE(data.length, 40);
h.write('data', 36);
await Bun.write(out, Buffer.concat([h, data]));
console.log(`wrote ${out}: ${DUR}s, peak normalised from ${peak.toFixed(3)}`);
