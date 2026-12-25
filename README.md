<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/logo-dark.png">
    <img src="docs/assets/logo-light.png" alt="Chhaya. a film camera for moments" width="420">
  </picture>
</p>

<p align="center">
  <a href="https://chhaya-two.vercel.app"><strong>Open the app</strong></a> ·
  <a href="docs/plan.md">Product plan</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="CREDITS.md">Credits</a>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-141413"></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-141413">
  <img alt="WebGL2" src="https://img.shields.io/badge/WebGL2-shader%20pipeline-141413">
  <img alt="On-device" src="https://img.shields.io/badge/photos-never%20uploaded-FF4F9A">
</p>

**Chhaya** (छाया, "shadow, image" in Marathi) is a camera booth on the web. Shoot film-look photos, turn them into ASCII art, and print them as Polaroids and photo strips. Everything runs in your browser: no sign-in, no uploads.

<p align="center">
  <img src="docs/assets/screens.jpg" alt="Chhaya on a phone: intro, presets, an Instant 600 print and ASCII art with CRT glow" width="100%">
</p>

## Features

**Shoot**
- Live viewfinder with the look already applied. Swipe to change looks.
- Photo, Strip and live ASCII modes, with a camera toolbar:
  - **Grid:** 12 photo-booth layouts from 2 to 6 shots (strips, side by side, 2×2, 3×2).
  - **Filter:** pick any look by family.
  - **Light:** turns the screen into a ring light in 15 colours (warm, skin-flattering tones and fun ones), plus any custom colour and a brightness slider. The flash uses the same colour.
  - **Timer:** Off, 3s, 5s or 10s.
- Flash, front/back camera, mirror on/off. Full-resolution stills where the browser supports it.
- Upload or drag and drop instead of shooting.

**Looks and presets**
- 125 looks: 40 hand-tuned film looks plus 85 recipe looks (Instagram style, vintage, film stocks, black and white, cinematic, soft). Strength 0–12.
- 101 presets in six categories, with a 0–100 intensity slider, ★ favourites and saving your own.
- Import your own LUTs: `.cube` or HaldCLUT `.png`.

**Cameras**
- 36 camera bodies in five groups (Digital, Film, Instant, Toy, Mono), each a full kit: look, lens, grain or CCD noise, fringing, chemistry, print frame, date stamp and shutter sound. For example Pocket CCD, Webcam '06, Compact 35, Cine 16, Instant Square, Lomo Cross, Pinhole, Infrared and Sun Print.
- Kept apart from filters: a Camera button on the camera screen, and a Cameras tab in the editor for any photo.
- Phone flash on the back camera: Off, Auto, On or Light, where the browser allows it.
- Shutter sounds made in the browser (film SLR, instant, digicam, toy), with an on/off switch in the Timer panel.

**Edit**
- 32 tools in six groups:
  - Light: exposure, contrast, highlights, shadows, whites/blacks, highlight rolloff.
  - Colour: temperature, tint, saturation, vibrance, skin tone, skin guard, HSL (8 colours), split tone.
  - Detail: clarity, texture, sharpness, dehaze.
  - Film: grain (amount, size, roughness), fade, dust, halation, bloom, CCD noise, uneven chemistry, light leaks.
  - Effects: vignette, lens corners, colour fringing, barrel and fisheye lens, blur and tilt-shift.
  - Crop: 8 ratios, rotate, flip, straighten.
- Hold the photo to compare, plus undo and redo.

**ASCII**
- 5 styles: characters, pixel art, halftone, mosaic and bricks.
- 18 one-tap recipes, such as Terminal, Matrix, Newsprint, Game Boy, PICO-8, CGA, 1-bit, Mosaic, Bricks and VHS glitch.
- 8 character sets, including braille, blocks, matrix and moon phases. 40–240 columns (16+ cells for picture styles).
- 11 colour styles, including tint and the Game Boy, PICO-8 and CGA palettes. Edge lines and 4 dithering modes (including Floyd–Steinberg and Atkinson), which also dither pixel art to its palette.
- Effects: CRT glow with screen curve, glitch (RGB split and torn lines) and film grain.
- 4 fonts and any background.
- Export as PNG or JPG; character art also as TXT or HTML, or copy the text.

**Print**
- Instant 600, SX-70, Mini, Wide, 35mm film, plain border and all 12 photo-booth grids (a single photo is repeated into each cell).
- Caption, orange date stamp, paper texture, and a develop-from-white animation.
- Every photo carries a small "Chhaya." watermark that switches between light and dark ink to suit the photo.

**Save**
- PNG or JPG through the same GPU pipeline as the preview, at least 3000px on the long side so text and the watermark stay sharp when zoomed. Prints are capped at 14 MP so phones can save them.
- A save sheet that works on every device, inside a fresh tap so phones don't block it:
  - iPhone/iPad: **Save to Photos** (share sheet) or Save to Files.
  - Android: **Download** (lands in Downloads and the Gallery) or Share.
  - Mac/Windows: downloads straight away, plus Download again, Copy image and Share where supported.
  - Instagram, WhatsApp and other in-app browsers: press and hold the preview to save, with a hint to open the page in Safari or Chrome.
  - If a phone runs out of memory on a big print, it saves a smaller version instead of failing.

<p align="center">
  <img src="docs/assets/desktop.jpg" alt="Chhaya on desktop: photo in the centre, presets and tools in a slim right column" width="100%">
</p>

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. The camera needs `localhost` or HTTPS. Other scripts: `npm run build`, `npm start`, `npm run typecheck`.

Deploys to Vercel with no settings: `vercel.json` pins the Next.js preset.

## How it works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/pipeline-dark.png">
    <img src="docs/assets/pipeline-light.png" alt="Pipeline: camera or photo, then the WebGL2 shader (geometry, tone, colour, HSL), the film look (33³ 3D LUT), finishing (grain, dust, halation, leaks, vignette), optional ASCII, the print frame with watermark, and save as PNG, JPG, TXT or HTML" width="100%">
  </picture>
</p>

- One shader pass does the whole edit. The live viewfinder, preview, thumbnails and export all use it, so they always match. Blurs (clarity, halation, tilt-shift) read the source's mipmaps, so it stays live on phones.
- Every look ends up as a 33³ LUT. Hand-tuned looks are colour settings, recipe looks are short lists of colour steps, and imported LUTs are resampled. All three render the same way.
- ASCII and print frames are drawn on a 2D canvas after the GPU pass.

## Project structure

```
src/
  app/                   Next.js app: layout, page, global styles, icons
  chhaya/
    Chhaya.tsx           screens: intro → camera → develop
    components/          Camera, Develop, Adjust/ASCII/Print panels, slider, icons
    gl/                  WebGL2 renderer and shaders
    data/
      recipe-looks.json  85 recipe looks (one entry per look)
      presets.json       101 presets (one entry per preset)
    looks.ts             the 40 hand-tuned looks and LUT baking
    recipes.ts           recipe steps: CSS filters, blend modes, colour matrix
    presets.ts           categories, intensity blending, favourites
    lut-import.ts        .cube and HaldCLUT import
    cameras.ts           camera bodies (look + effects + frame + sound)
    sounds.ts            shutter sounds made with Web Audio
    edit.ts              the edit model and the 32 tools
    ascii.ts             photo → characters
    frames.ts            prints and the watermark
    icons/               Lucide line icons (SVG), map.json and the generated set
scripts/build-icons.mjs  rebuilds the icon set: npm run icons
docs/                    product plan, filter guide, logo and screenshots
```

## Add a look or preset

Looks and presets are data, so adding one means adding one JSON entry.

A recipe look in `src/chhaya/data/recipe-looks.json`:

```json
{
  "code": "V14", "name": "Monsoon Fade", "family": "Vintage",
  "inspiredBy": "rainy-day prints", "character": "Cool, soft, faded",
  "recipe": [["css-contrast", 0.9], ["rgb", 0.95, 1.0, 1.06], ["add", 18, 20, 24]],
  "grain": 0.2, "grainSize": 1, "halation": 0, "vignette": 0.1,
  "source": "Chhaya (own recipe)"
}
```

A preset in `src/chhaya/data/presets.json`:

```json
{
  "id": "monsoon-fade", "name": "Monsoon Fade", "category": "Vintage",
  "goodFor": "Rainy streets", "intensity": 90,
  "edit": { "look": "v14", "grain": 15, "dust": 10 }
}
```

The recipe steps are listed in `src/chhaya/recipes.ts`. Categories are Vintage, Film, Instagram style, Cinematic, Black and white and Soft.

## Icons

Interface icons come from [Lucide](https://lucide.dev) (ISC), drawn at a 1.5 line weight. The SVGs we use are kept in `src/chhaya/icons/lucide/`. To change or add one, edit `src/chhaya/icons/map.json` (our name → Lucide name) and run `npm run icons`.

## Import a LUT

In the editor, open **Looks** and tap **+ LUT**. Pick a `.cube` file (any size) or a HaldCLUT `.png`. The LUT becomes a look and a preset under **Mine**, and it's saved in your browser. Check the license of any LUT pack before you share images made with it.

## Privacy

Photos are processed in your browser and never uploaded. The camera is only requested when you tap "start camera". Presets, favourites and imported LUTs are stored in your browser's local storage on that device.

## Fonts

The design uses **Cirka** (display) and **Gilroy** (UI). Until their files are added to `public/fonts` (see `src/app/globals.css`), the app uses Instrument Serif and Plus Jakarta Sans, with Tiro Devanagari Marathi for छ. All fonts are self-hosted at build time by `next/font`.

## Roadmap

- Tone curve editor
- ASCII GIF loop
- Studio gallery of past shots
- Preset from a before/after photo pair
- Sounds and haptics polish

## Contributing

Issues and pull requests are welcome. Keep looks and presets as data. Credit any reused values in `CREDITS.md`, and only reuse values from openly licensed sources.

## License

[MIT](LICENSE) © 2026 Yog Urkundwar. Values reused from other open source projects are credited in [CREDITS.md](CREDITS.md).
