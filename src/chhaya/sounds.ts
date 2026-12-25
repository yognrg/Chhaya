/**
 * Shutter sounds, synthesised with Web Audio: no audio files to download.
 * Each one is a short mix of filtered noise bursts and tones, shaped to
 * suggest a kind of camera.
 */
export type ShutterSound = "mechanical" | "instant" | "digital" | "toy" | "soft";

export const SHUTTER_SOUNDS: { id: ShutterSound; label: string }[] = [
  { id: "mechanical", label: "Film SLR" },
  { id: "instant", label: "Instant" },
  { id: "digital", label: "Digicam" },
  { id: "toy", label: "Toy" },
  { id: "soft", label: "Soft" },
];

const KEY = "chhaya.sound.v1";

export function soundOn(): boolean {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

export function setSoundOn(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Private mode: the choice lasts for this visit only.
  }
}

let ctx: AudioContext | null = null;

/** Call from a tap so browsers let the audio start (iOS needs this). */
export function unlockAudio() {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
  } catch {
    ctx = null;
  }
}

function noiseBuffer(a: AudioContext, seconds: number) {
  const len = Math.max(1, Math.round(a.sampleRate * seconds));
  const b = a.createBuffer(1, len, a.sampleRate);
  const d = b.getChannelData(0);
  let s = 22222;
  for (let i = 0; i < len; i++) {
    s = (s * 16807) % 2147483647;
    d[i] = (s / 2147483647) * 2 - 1;
  }
  return b;
}

/** A filtered noise burst. */
function burst(a: AudioContext, out: AudioNode, at: number, dur: number, freq: number, q: number, gain: number, type: BiquadFilterType = "bandpass") {
  const src = a.createBufferSource();
  src.buffer = noiseBuffer(a, dur);
  const f = a.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = a.createGain();
  g.gain.setValueAtTime(gain, at);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.connect(f).connect(g).connect(out);
  src.start(at);
  src.stop(at + dur + 0.01);
}

/** A short tone with a falling pitch. */
function tone(a: AudioContext, out: AudioNode, at: number, dur: number, f0: number, f1: number, gain: number, type: OscillatorType = "sine") {
  const o = a.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f0, at);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), at + dur);
  const g = a.createGain();
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(gain, at + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(out);
  o.start(at);
  o.stop(at + dur + 0.02);
}

/**
 * Where every sound goes. Phone speakers are tiny: they play almost nothing
 * below ~400 Hz and are loudest around 2-4 kHz. So cut the bass they can't
 * play, lift the range they can, then compress and turn it up so the click
 * is loud without distorting.
 */
function output(a: AudioContext): AudioNode {
  const hp = a.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 300;
  const presence = a.createBiquadFilter();
  presence.type = "peaking";
  presence.frequency.value = 3000;
  presence.Q.value = 0.8;
  presence.gain.value = 6;
  const comp = a.createDynamicsCompressor();
  comp.threshold.value = -24;
  comp.knee.value = 6;
  comp.ratio.value = 8;
  comp.attack.value = 0.001;
  comp.release.value = 0.1;
  const makeup = a.createGain();
  makeup.gain.value = 2.8;
  // A soft clipper: rounds off the loudest peaks so nothing crackles.
  const clip = a.createWaveShaper();
  const curve = new Float32Array(1025);
  for (let i = 0; i < curve.length; i++) curve[i] = Math.tanh(((i / 512 - 1) * 1.5)) / Math.tanh(1.5) * 0.95;
  clip.curve = curve;
  hp.connect(presence).connect(comp).connect(makeup).connect(clip).connect(a.destination);
  return hp;
}

export function playShutter(kind: ShutterSound = "soft") {
  if (!soundOn()) return;
  try {
    unlockAudio();
    const a = ctx;
    if (!a) return;
    const out = output(a);
    const t = a.currentTime + 0.01;
    switch (kind) {
      case "mechanical":
        // Mirror slap, then the shutter curtain and the body's knock.
        burst(a, out, t, 0.05, 2600, 0.9, 1);
        tone(a, out, t, 0.07, 520, 260, 0.6, "triangle");
        burst(a, out, t + 0.075, 0.045, 3400, 1, 0.9);
        burst(a, out, t + 0.08, 0.1, 1200, 0.7, 0.5);
        break;
      case "instant":
        // A clunk, then the motor pushing the print out.
        burst(a, out, t, 0.06, 1400, 0.8, 1);
        tone(a, out, t, 0.06, 420, 240, 0.5, "triangle");
        for (let i = 0; i < 9; i++) tone(a, out, t + 0.12 + i * 0.055, 0.05, 420, 380, 0.22, "sawtooth");
        burst(a, out, t + 0.12, 0.5, 900, 0.6, 0.18);
        break;
      case "digital":
        // A fake shutter click with a little confirmation beep.
        burst(a, out, t, 0.04, 3800, 1.2, 1);
        burst(a, out, t + 0.06, 0.045, 2800, 1.2, 0.85);
        tone(a, out, t + 0.14, 0.08, 2600, 2600, 0.22, "square");
        break;
      case "toy":
        // A plastic snap and a thumb-wheel wind.
        burst(a, out, t, 0.045, 2200, 1.5, 1);
        tone(a, out, t, 0.05, 900, 450, 0.4, "triangle");
        for (let i = 0; i < 5; i++) burst(a, out, t + 0.18 + i * 0.045, 0.022, 2800, 2, 0.6);
        break;
      default:
        burst(a, out, t, 0.045, 2400, 0.8, 0.8);
        burst(a, out, t + 0.05, 0.045, 1800, 0.8, 0.6);
    }
  } catch {
    // Audio is a nicety; never let it break a capture.
  }
}
