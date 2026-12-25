# Changelog

## Phone flash on the back camera

- A flash button (next to mirror) uses the phone's own light on the back camera. Tap to cycle: **Off → Auto → On → Light**.
  - Auto fires only when the scene is dark; On fires for every shot (each photo of a strip too); Light stays on.
  - The light comes on about 0.6 s before the shot so the camera can adjust, then goes off.
- The button only appears where the browser can control the light (Chrome on Android, and iPhones whose Safari supports it). The choice is remembered.

## 20 more cameras (36 in all)

- **Digital:** Webcam '06, Phone '10, Neon CCD, Tilt Mini.
- **Film:** Half Frame, Rangefinder, Slide 64, Medium Format, Landscape 50, Cine 16, Golden 200, Expired '98.
- **Toy:** Lomo Cross, Redscale, Pinhole, Kids Cam.
- **Mono:** Night 3200, Infrared, Sepia Box, Sun Print.
- Cameras are grouped into Digital, Film, Instant, Toy and Mono, with chips to filter them on the camera screen and in the editor's Cameras tab.

## Cameras in their own place

- Camera bodies are separate from filters and presets: a **Camera** button on the camera screen (after Timer) and a **Cameras** tab in the editor (after Presets).
- Filter shows looks only, and Presets shows presets only.
- A photo taken with a camera opens on the Cameras tab with that camera picked and its intensity slider ready.
- The camera toolbar buttons share the width on narrow phones, and the editor's six tabs fit in one row.

## Louder shutter sounds

- Shutter sounds are about 20 dB louder on phone speakers: bass a phone can't play is cut, the 2–4 kHz range is lifted, and the sound is compressed and soft-clipped so it is loud without crackling.

## Security update

- Next.js upgraded from 16.4.3 to 16.5.3, which fixes the published Next.js security advisories for 16.0.0–16.4.4. A `semver` advisory in the build tooling is fixed too; `npm audit` reports none.

## Camera bodies, new film effects and shutter sounds

- **16 camera bodies:** each sets the look, lens, grain or noise, fringing, chemistry, print frame, date stamp and shutter sound together. In the camera's Filter panel (Cameras) and in Presets → Cameras for uploaded photos.
- **8 new tools (32 in all):** highlight rolloff, skin guard, bloom, CCD noise, uneven chemistry, lens corners, colour fringing, and a barrel or fisheye lens with strength.
- **Date stamp colours:** orange, red, yellow, blue or white.
- **Shutter sounds:** film SLR, instant, digicam and toy, made in the browser with no audio files. Switch them off in the Timer panel.
- Preset intensity no longer blends choice settings (lens, leak style, blur mode) into in-between values.

## More ASCII: styles, recipes and effects

- **Styles:** characters, plus pixel art, halftone, mosaic and bricks (square cells, drawn at full export size).
- **Recipes:** 18 one-tap looks: Classic, Colour text, Terminal, Amber CRT, Matrix, Braille sketch, Blueprint, Newsprint, Pop art, Pixel art, Game Boy, PICO-8, CGA, 1-bit, Mosaic, Bricks, VHS glitch and Neon tint.
- **Colour:** tint (any colour) and the Game Boy, PICO-8 and CGA palettes. Pixel art dithers to its palette.
- **Effects:** glitch (RGB split and torn lines), film grain and CRT screen curve. They work with every style and are seeded, so the preview matches the saved file.
- Character-only tools (Chars, Edges, Font, Copy) are disabled for picture styles, and TXT/HTML saving is offered only for character art.

## Saving works on every device

- **Save sheet:** after a photo develops, a sheet shows the photo with buttons that work because they are tapped directly. Before, the share sheet or download started seconds after the tap, so iPhones and some Android phones refused it.
  - iPhone/iPad: Save to Photos (share sheet) or Save to Files.
  - Android: Download (Downloads and Gallery) or Share.
  - Mac/Windows: downloads at once; Download again, Copy image, and Share where supported.
- **In-app browsers** (Instagram, WhatsApp, Facebook, Snapchat, TikTok…): a hint to press and hold the photo or open the page in Safari/Chrome. The preview uses a data URL so press-and-hold saving works there.
- **Downloads no longer cut off:** the file link stays valid for a minute instead of 2 seconds.
- **Memory fallback:** if a phone can't make a full-size image, it retries at 2048px, then half size, instead of failing.

## Camera tools, grids and sharper saves

- **Camera toolbar:**
  - **Grid:** 12 photo-booth layouts (2, 3, 4 and 6 shots).
  - **Filter:** looks by family.
  - **Light:** a screen ring light with 15 colours, a custom colour and brightness. The flash takes the light's colour.
  - **Timer:** Off, 3s, 5s or 10s.
- **Print:** all 12 grids, plus the existing frames.
- **Sharper saves:** exports are at least 3000px on the long side. Frames use high-quality scaling, and photo mode takes a full-resolution still where the browser allows (Chrome on Android and desktop).
- **New switch-camera icon** and a छ favicon (`favicon.ico`).

## Filters and presets from the repo guide

### Added

- **85 new looks**, written as JSON recipes (`src/chhaya/data/recipe-looks.json`) and baked into the same 33³ LUT as the original 40, so they also work live in the camera. 125 looks in total.
  - Instagram style (I1–I41): 1977, Aden, Amaro, Ashby, Brannan, Brooklyn, Charmes, Clarendon, Crema, Dogpatch, Earlybird, Gingham, Ginza, Hefe, Helena, Hudson, Inkwell, Juno, Kelvin, Lark, Lo-Fi, Ludwig, Maven, Mayfair, Moon, Nashville, Perpetua, Poprocket, Reyes, Rise, Sierra, Skyline, Slumber, Stinson, Sutro, Toaster, Valencia, Vesper, Walden, Willow, X-Pro II.
  - Vintage (V1–V13): Faded Film, Sepia Print, Cross Process, Bleach Bypass, Warm 70s, Cool 90s, Expired Film, Cream Instant, Square Instant, New Instant, Autumn Roll, Golden Sunset, City Heat.
  - Film (L1–L7): Portrait 400, Vivid 100, Consumer Gold, Slide 50, Slide 100, Soft Slide, Everyday 400.
  - Black and white (B1–B7): Press 400, Silver 100, Street 400, Night 3200, Fine 50, Blue Mood, Envy.
  - Cinematic (M1–M10): Teal & Orange, Blockbuster, Code Green, Desert Orange, Amber Haze, Moonlight, Stairwell, Pastel Symmetry, Hero, Night Steel.
  - Soft (A1–A7): Calm, Romantic, Spring, Nordic, Melancholy, Soft Gingham, Soft Slumber.
- **85 new presets** (101 in total), stored as data in `src/chhaya/data/presets.json`. Each has a name, category, default intensity and a preview thumbnail rendered from your photo. The original 16 moved into the same file unchanged.
- **Preset categories**: Vintage, Film, Instagram style, Cinematic, Black and white, Soft, plus Favourites and Mine.
- **Intensity slider** (0–100) for presets, blending from your edit to the full preset.
- **Favourites**: tap ★ on a preset; saved on this device.
- **LUT import**: `.cube` (any size) and HaldCLUT `.png`, from the Looks tab. They're resampled to 33³, saved on this device, and also listed as presets under Mine.
- **Dust**: a new finishing effect in Adjust → Film (sparse specks and fine scratches).

### Not added

- Building a preset from a before/after photo pair (preset-from-pair). It needs a two-photo picker and a fitting step; better as its own feature.
- G'MIC CLUT packs: licenses vary per pack and the site isn't reachable from the build environment. Use LUT import instead.
- Core Image photo effects (cifilter.app): Apple doesn't publish their numeric values.
- iOS-Image-Filters cross process, magic hour and toy camera: they depend on bundled texture images.
