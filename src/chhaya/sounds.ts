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

export function playShutter(kind: ShutterSound = "soft") {
  if (!soundOn()) return;
  try {
    unlockAudio();
    const a = ctx;
    if (!a) return;
    const out = a.createGain();
    out.gain.value = 0.6;
    out.connect(a.destination);
    const t = a.currentTime + 0.01;
    switch (kind) {
      case "mechanical":
        // Mirror slap, then the shutter curtain and a body thunk.
        burst(a, out, t, 0.035, 2400, 1.2, 0.9);
        tone(a, out, t, 0.08, 180, 90, 0.5);
        burst(a, out, t + 0.07, 0.03, 3200, 1.5, 0.7);
        burst(a, out, t + 0.075, 0.09, 700, 0.8, 0.35, "lowpass");
        break;
      case "instant":
        // A soft clunk, then the motor pushing the print out.
        burst(a, out, t, 0.05, 900, 1, 0.8);
        tone(a, out, t, 0.06, 140, 80, 0.4);
        for (let i = 0; i < 9; i++) tone(a, out, t + 0.12 + i * 0.055, 0.05, 210, 190, 0.12, "sawtooth");
        burst(a, out, t + 0.12, 0.5, 400, 0.7, 0.08, "lowpass");
        break;
      case "digital":
        // A fake shutter click with a little confirmation beep.
        burst(a, out, t, 0.025, 4200, 2, 0.6);
        burst(a, out, t + 0.05, 0.03, 3000, 2, 0.5);
        tone(a, out, t + 0.12, 0.07, 2600, 2600, 0.12, "square");
        break;
      case "toy":
        // A plastic snap and a thumb-wheel wind.
        burst(a, out, t, 0.03, 1800, 3, 0.9);
        tone(a, out, t, 0.04, 600, 300, 0.25, "triangle");
        for (let i = 0; i < 5; i++) burst(a, out, t + 0.18 + i * 0.045, 0.015, 2600, 4, 0.35);
        break;
      default:
        burst(a, out, t, 0.03, 2000, 0.8, 0.35);
        burst(a, out, t + 0.04, 0.03, 1500, 0.8, 0.25);
    }
  } catch {
    // Audio is a nicety; never let it break a capture.
  }
}
