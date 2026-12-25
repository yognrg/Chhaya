import { DEFAULT_EDIT, type Edit, mergeEdit } from "./edit";
import type { ShutterSound } from "./sounds";

/**
 * Camera bodies: a look plus the camera's character (grain, noise, fringing,
 * lens, chemistry…), its print frame and date stamp, and its shutter sound.
 * Picking one gives the whole feel at once. Names are our own; the "era"
 * says what kind of camera inspired it.
 */
export type CameraBody = {
  id: string;
  name: string;
  /** Short label for chips and the toolbar. */
  code: string;
  era: string;
  blurb: string;
  sound: ShutterSound;
  /** Swatch colours for the picker. */
  swatch: [string, string];
  edit: Parameters<typeof mergeEdit>[1];
};

export const CAMERAS: CameraBody[] = [
  {
    id: "pocket-ccd",
    name: "Pocket CCD",
    code: "CCD",
    era: "early-2000s compact digital",
    blurb: "Cool blue-green, crisp, colour noise and fringing",
    sound: "digital",
    swatch: ["#7fb3c8", "#1f3a4a"],
    edit: {
      look: "n1", strength: 10, sharpness: 45, noise: 30, fringe: 35, bloom: 15, rolloff: 20, corners: 20, protect: 40,
      frame: { date: true, dateColor: "orange" },
    },
  },
  {
    id: "flash-ccd",
    name: "Flash CCD",
    code: "FLS",
    era: "2000s digicam with the flash on",
    blurb: "Hard flash, bright faces, dark corners, warm date",
    sound: "digital",
    swatch: ["#f0d2b4", "#2a2420"],
    edit: {
      look: "c3", strength: 11, exposure: 0.2, contrast: 15, sharpness: 40, noise: 22, fringe: 25, corners: 45, protect: 50,
      frame: { date: true, dateColor: "orange" },
    },
  },
  {
    id: "digital-09",
    name: "Digital '09",
    code: "D09",
    era: "late-2000s point-and-shoot",
    blurb: "Clean, slightly warm, soft highlights",
    sound: "digital",
    swatch: ["#e9d5b0", "#4a5a6a"],
    edit: { look: "p4", strength: 8, temperature: 8, rolloff: 40, noise: 10, fringe: 15, protect: 30 },
  },
  {
    id: "compact-35",
    name: "Compact 35",
    code: "C35",
    era: "90s 35mm point-and-shoot",
    blurb: "Warm consumer film, grain, red date stamp",
    sound: "mechanical",
    swatch: ["#e8b46a", "#5a3a22"],
    edit: {
      look: "k2", strength: 11, grain: 30, halation: 15, rolloff: 35, corners: 30, chemistry: 8,
      frame: { kind: "film", date: true, dateColor: "red" },
    },
  },
  {
    id: "portrait-35",
    name: "Portrait 35",
    code: "P35",
    era: "pro portrait film",
    blurb: "Soft pastel colour, gentle skin, fine grain",
    sound: "mechanical",
    swatch: ["#f2cdb8", "#7a8a7a"],
    edit: { look: "k1", strength: 12, grain: 18, halation: 10, rolloff: 45, bloom: 10, protect: 60 },
  },
  {
    id: "indoor-400",
    name: "Indoor 400",
    code: "I40",
    era: "consumer 400 film under room light",
    blurb: "Green-cyan shadows, flash, punchy grain",
    sound: "mechanical",
    swatch: ["#a8c8a0", "#2a3a30"],
    edit: {
      look: "f3", strength: 12, grain: 35, halation: 12, corners: 25, chemistry: 6, protect: 45,
      frame: { date: true, dateColor: "yellow" },
    },
  },
  {
    id: "throwaway",
    name: "Throwaway",
    code: "THR",
    era: "disposable film camera",
    blurb: "Flash, warm, soft plastic lens, light leaks",
    sound: "toy",
    swatch: ["#f0c88a", "#5a4a3a"],
    edit: {
      look: "t6", strength: 12, grain: 40, fringe: 30, corners: 55, leak: 25, leakStyle: 0, lens: 1, lensAmount: 25, sharpness: 0,
      frame: { date: true, dateColor: "orange" },
    },
  },
  {
    id: "instant-square",
    name: "Instant Square",
    code: "SQ",
    era: "square instant film",
    blurb: "Creamy, faded, uneven chemistry, classic white frame",
    sound: "instant",
    swatch: ["#e8d6b4", "#6f8a72"],
    edit: {
      look: "t3", strength: 12, chemistry: 45, rolloff: 50, bloom: 12, corners: 20, grain: 10,
      frame: { kind: "instant" },
    },
  },
  {
    id: "instant-dream",
    name: "Instant Dream",
    code: "DRM",
    era: "70s folding instant camera",
    blurb: "Dreamy, low contrast, blotchy and warm",
    sound: "instant",
    swatch: ["#efe0c2", "#b49a8a"],
    edit: {
      look: "t4", strength: 12, chemistry: 65, rolloff: 60, bloom: 20, corners: 30,
      frame: { kind: "sx70" },
    },
  },
  {
    id: "instant-mini",
    name: "Instant Mini",
    code: "MIN",
    era: "credit-card instant film",
    blurb: "Bright, cool whites, slim frame",
    sound: "instant",
    swatch: ["#e6eef2", "#7a8aa0"],
    edit: { look: "f7", strength: 12, chemistry: 25, rolloff: 40, bloom: 15, frame: { kind: "mini" } },
  },
  {
    id: "instant-wide",
    name: "Instant Wide",
    code: "WID",
    era: "wide-format instant film",
    blurb: "Bright, saturated, warm, wide frame",
    sound: "instant",
    swatch: ["#f0d8a8", "#4a6a8a"],
    edit: { look: "v10", strength: 11, chemistry: 25, rolloff: 35, saturation: 10, frame: { kind: "wide" } },
  },
  {
    id: "fisheye",
    name: "Fisheye",
    code: "FSH",
    era: "toy fisheye film camera",
    blurb: "Round frame, bent lines, saturated colour",
    sound: "toy",
    swatch: ["#e05a8a", "#1a2a5a"],
    edit: { look: "k3", strength: 12, lens: 2, lensAmount: 60, saturation: 15, grain: 25, fringe: 40, vignette: 25 },
  },
  {
    id: "street-mono",
    name: "Street Mono",
    code: "STR",
    era: "pocket street camera in black and white",
    blurb: "Hard contrast, deep blacks, gritty grain",
    sound: "mechanical",
    swatch: ["#d8d8d4", "#141413"],
    edit: { look: "k6", strength: 12, contrast: 20, grain: 45, grainRough: 70, corners: 35, rolloff: 20 },
  },
  {
    id: "silver-classic",
    name: "Silver Classic",
    code: "SLV",
    era: "fine-grain black and white film",
    blurb: "Smooth silver tones, soft highlights",
    sound: "mechanical",
    swatch: ["#e8e6e0", "#3a3a38"],
    edit: { look: "f6", strength: 12, grain: 20, rolloff: 45, corners: 15 },
  },
  {
    id: "aqua-300",
    name: "Aqua 300",
    code: "AQ3",
    era: "waterproof film camera",
    blurb: "Blue-green, clear and soft, beach-day colour",
    sound: "toy",
    swatch: ["#6ac8c8", "#1a4a6a"],
    edit: { look: "l7", strength: 10, temperature: -15, tint: -8, saturation: 10, grain: 25, corners: 30, bloom: 15 },
  },
  {
    id: "camcorder",
    name: "Camcorder",
    code: "VHS",
    era: "90s home video camera",
    blurb: "Soft, colour bleed, noisy shadows",
    sound: "digital",
    swatch: ["#8ab0c8", "#c85a8a"],
    edit: { look: "t7", strength: 12, sharpness: 0, noise: 45, fringe: 55, bloom: 20, rolloff: 30, frame: { date: true, dateColor: "white" } },
  },
];

export const getCamera = (id: string | null | undefined) => CAMERAS.find((c) => c.id === id);

/** The full edit a camera body sets up, on top of the defaults. */
export function cameraEdit(c: CameraBody, base: Edit = DEFAULT_EDIT): Edit {
  return mergeEdit(base, c.edit);
}
