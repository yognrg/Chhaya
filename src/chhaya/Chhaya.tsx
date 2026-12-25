"use client";

import { useCallback, useEffect, useState } from "react";
import { type Photo, photoFromFile } from "./camera";
import { Camera, type CameraMode } from "./components/Camera";
import { Develop, type Tab } from "./components/Develop";
import { DEFAULT_EDIT, type Edit, mergeEdit } from "./edit";
import { Intro } from "./components/Intro";
import { NO_LOOK } from "./looks";
import { cameraEdit, getCamera } from "./cameras";
import { loadImportedLuts } from "./lut-import";
import { DEFAULT_GRID } from "./grids";

type Screen = "intro" | "camera" | "develop";

/** Shoot → develop. Print and Studio arrive in later phases. */
export function Chhaya() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [from, setFrom] = useState<"intro" | "camera">("intro");
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [shot, setShot] = useState(0);
  const [look, setLook] = useState(NO_LOOK);
  const [body, setBody] = useState<string | null>(null);
  const [mode, setMode] = useState<CameraMode>("photo");
  const [grid, setGrid] = useState(DEFAULT_GRID);
  const [start, setStart] = useState<{ edit: Edit; tab: Tab; preset?: string | null }>({ edit: DEFAULT_EDIT, tab: "looks" });
  const [error, setError] = useState<string | null>(null);

  // LUTs imported on an earlier visit become looks again.
  useEffect(() => void loadImportedLuts(), []);

  const open = useCallback((p: Photo, origin: "intro" | "camera", shotMode: CameraMode = "photo", gridId = DEFAULT_GRID) => {
    // The camera's look carries over; ASCII and strip shots open ready to go.
    // A camera body brings its whole kit; a strip still gets its grid.
    const cam = origin === "camera" ? getCamera(body) : undefined;
    const base = cam ? cameraEdit(cam) : DEFAULT_EDIT;
    setStart({
      edit: mergeEdit(base, {
        look: cam ? base.look : origin === "camera" ? look : NO_LOOK,
        ascii: { enabled: shotMode === "ascii" },
        frame: p.strip > 1 ? { kind: "grid", grid: gridId } : cam ? {} : { kind: "none" },
      }),
      tab: shotMode === "ascii" ? "ascii" : p.strip > 1 ? "print" : cam ? "cameras" : "looks",
      preset: cam ? `camera-${cam.id}` : null,
    });
    setPhoto((old) => {
      old?.bitmap.close();
      return p;
    });
    setShot((n) => n + 1);
    setFrom(origin);
    setScreen("develop");
  }, [look, body]);

  const upload = useCallback(
    (file: File, origin: "intro" | "camera") => {
      setError(null);
      photoFromFile(file)
        .then((p) => open(p, origin))
        .catch(() => setError("couldn't open that file. try a JPG, PNG or HEIC exported as JPG."));
    },
    [open],
  );

  // Drop a photo anywhere to edit it.
  useEffect(() => {
    const over = (e: DragEvent) => e.preventDefault();
    const drop = (e: DragEvent) => {
      e.preventDefault();
      const f = [...(e.dataTransfer?.files ?? [])].find((x) => x.type.startsWith("image/"));
      if (f) upload(f, screen === "camera" ? "camera" : "intro");
    };
    window.addEventListener("dragover", over);
    window.addEventListener("drop", drop);
    return () => {
      window.removeEventListener("dragover", over);
      window.removeEventListener("drop", drop);
    };
  }, [upload, screen]);

  return (
    <main className="ch-app">
      {screen === "intro" && <Intro onStart={() => setScreen("camera")} onUpload={(f) => upload(f, "intro")} />}
      {screen === "camera" && (
        <Camera
          look={look}
          body={body}
          onBodyChange={(id) => {
            setBody(id);
            setLook(getCamera(id)?.edit.look ?? NO_LOOK);
          }}
          mode={mode}
          onModeChange={setMode}
          onLookChange={(id) => {
            // Picking a plain look leaves the camera body.
            setBody(null);
            setLook(id);
          }}
          onCapture={(p, m, g) => open(p, "camera", m, g)}
          grid={grid}
          onGridChange={setGrid}
          onUpload={(f) => upload(f, "camera")}
          onClose={() => setScreen("intro")}
        />
      )}
      {screen === "develop" && photo && (
        <Develop key={shot} photo={photo} initialEdit={start.edit} initialTab={start.tab} initialPreset={start.preset} onBack={() => setScreen(from)} />
      )}
      {error && (
        <p className="ch-toast" role="alert" onClick={() => setError(null)}>
          {error}
        </p>
      )}
    </main>
  );
}
