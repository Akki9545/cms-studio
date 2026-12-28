"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  Eraser,
  ImageUp,
  PenLine,
  Trash2,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { SIGNATURE_MAX_CHARS, StudioProfile } from "./types";

/* ------------------------------------------------------------------ */
/* Digital Signature — draw on canvas or upload a raster image.        */
/* Persisted ONLY in localStorage (device-only), never in the repo.   */
/* SVG is strictly rejected (scriptable = XSS vector); uploads are    */
/* auto-resized to <= 400px width and stored as PNG data URLs.        */
/* ------------------------------------------------------------------ */

const INKS = [
  { id: "ink", label: "Dark ink", value: "#0F172A" },
  { id: "cobalt", label: "Cobalt ink", value: "#1E3A8A" },
] as const;

const UPLOAD_MAX_BYTES = 500 * 1024; // 500 KB
const UPLOAD_MAX_WIDTH = 400;
const CANVAS_H = 148;
const STROKE_W = 2.6;
const SAFE_TYPES: ReadonlySet<string> = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
]);

const btnCls =
  "flex items-center justify-center gap-1.5 rounded-[9px] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 text-[10.5px] font-bold text-[var(--text)] transition-colors hover:border-[var(--ring)]";

interface SignaturePanelProps {
  profile: StudioProfile;
  onProfileChange: (p: StudioProfile) => void;
}

export function SignaturePanel({
  profile,
  onProfileChange,
}: SignaturePanelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ink, setInk] = useState<string>(INKS[0].value);
  const [msg, setMsg] = useState("");
  const drawing = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const lastMid = useRef({ x: 0, y: 0 });

  /* Prepare the backing store at device resolution so strokes stay crisp. */
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.max(1, Math.round(c.clientWidth * dpr));
    c.height = Math.round(CANVAS_H * dpr);
    const ctx = c.getContext("2d");
    if (ctx) ctx.scale(dpr, dpr);
  }, []);

  const getPos = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const r = canvasRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const c = canvasRef.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    c.setPointerCapture(e.pointerId);
    drawing.current = true;
    const p = getPos(e);
    last.current = p;
    lastMid.current = p;
    ctx.fillStyle = ink;
    ctx.strokeStyle = ink;
    ctx.lineWidth = STROKE_W;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    /* Dot so a single tap leaves a mark. */
    ctx.beginPath();
    ctx.arc(p.x, p.y, STROKE_W / 2, 0, Math.PI * 2);
    ctx.fill();
    setMsg("");
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const c = canvasRef.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const p = getPos(e);
    const mid = {
      x: (last.current.x + p.x) / 2,
      y: (last.current.y + p.y) / 2,
    };
    /* Quadratic through midpoints = smooth, natural ink. */
    ctx.strokeStyle = ink;
    ctx.lineWidth = STROKE_W;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(lastMid.current.x, lastMid.current.y);
    ctx.quadraticCurveTo(last.current.x, last.current.y, mid.x, mid.y);
    ctx.stroke();
    last.current = p;
    lastMid.current = mid;
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    drawing.current = false;
    const c = canvasRef.current;
    if (c && c.hasPointerCapture(e.pointerId)) c.releasePointerCapture(e.pointerId);
  };

  const clearPad = () => {
    const c = canvasRef.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.restore();
    setMsg("");
  };

  const savePad = () => {
    const c = canvasRef.current;
    if (!c) return;
    const dataUrl = c.toDataURL("image/png");
    if (dataUrl.length > SIGNATURE_MAX_CHARS) {
      setMsg(
        "Signature is too large to store on this device - keep the drawing short.",
      );
      return;
    }
    onProfileChange({ ...profile, signature: dataUrl, signatureOn: true });
    setMsg("Signature saved to this device - it now prints on the sheet.");
  };

  const onUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow re-selecting the same file
    if (!file) return;
    if (!SAFE_TYPES.has(file.type)) {
      setMsg("Only PNG, JPEG or WebP files are accepted - SVG is rejected.");
      return;
    }
    if (file.size > UPLOAD_MAX_BYTES) {
      setMsg("Image is over 500 KB - use a smaller file.");
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, UPLOAD_MAX_WIDTH / Math.max(1, image.width));
      const w = Math.max(1, Math.round(image.width * scale));
      const h = Math.max(1, Math.round(image.height * scale));
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const ctx = c.getContext("2d");
      URL.revokeObjectURL(objectUrl);
      if (!ctx) return;
      ctx.drawImage(image, 0, 0, w, h);
      const dataUrl = c.toDataURL("image/png");
      if (dataUrl.length > SIGNATURE_MAX_CHARS) {
        setMsg("Still too large after resizing - use a smaller image.");
        return;
      }
      onProfileChange({ ...profile, signature: dataUrl, signatureOn: true });
      setMsg("Signature saved to this device - it now prints on the sheet.");
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      setMsg("Could not read that image - try a PNG or WebP.");
    };
    image.src = objectUrl;
  };

  const removeSignature = () => {
    onProfileChange({ ...profile, signature: "", signatureOn: false });
    clearPad();
    setMsg("Signature removed - the sheet keeps a blank signing space.");
  };

  const saved = profile.signature !== "";

  return (
    <div className="rounded-[12px] border border-[var(--border)] bg-[var(--card-2)] p-3">
      <div className="mb-2 flex items-center gap-2">
        <PenLine size={13} style={{ color: "var(--accent-bright)" }} />
        <span className="text-[12px] font-bold" style={{ color: "var(--text)" }}>
          Digital Signature
        </span>
      </div>
      <div className="mb-2 text-[10px] text-[var(--text-muted)]">
        Draw or upload - printed above the signatory line on every A4 sheet.
        Stored on this device only.
      </div>

      {/* Drawing pad */}
      <canvas
        ref={canvasRef}
        aria-label="Signature drawing pad"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="w-full cursor-crosshair touch-none rounded-[9px] border border-[var(--border)]"
        style={{
          height: CANVAS_H,
          background: "#FFFFFF",
          boxShadow: "inset 0 1px 3px rgba(15, 23, 42, 0.08)",
        }}
      />

      {/* Ink choice + pad actions */}
      <div className="mt-2 flex items-center gap-1.5">
        {INKS.map((k) => (
          <button
            key={k.id}
            type="button"
            aria-label={`${k.label} ink`}
            aria-pressed={ink === k.value}
            onClick={() => setInk(k.value)}
            className={cn(
              "flex h-6 items-center gap-1.5 rounded-full border px-2 text-[9.5px] font-semibold transition-colors",
              ink === k.value
                ? "border-[var(--ring)]"
                : "border-[var(--border)] text-[var(--text-muted)]",
            )}
          >
            <span
              className="h-3 w-3 rounded-full border border-black/10"
              style={{ background: k.value }}
            />
            {k.label}
          </button>
        ))}
        <div className="ml-auto flex gap-1.5">
          <button type="button" onClick={clearPad} className={btnCls}>
            <Eraser size={11} />
            Clear
          </button>
          <button
            type="button"
            onClick={savePad}
            className="rounded-[9px] bg-[var(--accent)] px-3 text-[10.5px] font-bold text-[var(--accent-text)] transition-opacity hover:opacity-90"
          >
            Save Signature
          </button>
        </div>
      </div>

      {/* Upload alternative */}
      <div className="mt-2 flex items-center gap-2">
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={onUpload}
          className="sr-only"
          id="signature-upload"
        />
        <label
          htmlFor="signature-upload"
          className={btnCls}
          style={{ cursor: "pointer" }}
        >
          <ImageUp size={11} />
          Upload Signature Image
        </label>
        <span className="text-[9.5px] text-[var(--text-muted)]">
          PNG / JPEG / WebP, max 500 KB - resized to 400px wide
        </span>
      </div>

      {msg !== "" && (
        <div className="mt-2 text-[10px] font-medium text-[var(--accent-bright)]">
          {msg}
        </div>
      )}

      {/* Saved signature preview + controls */}
      {saved && (
        <div className="mt-3 rounded-[10px] border border-[var(--border)] bg-[#FFFFFF] p-2.5">
          <img
            src={profile.signature}
            alt="Saved digital signature"
            className="mx-auto h-12 max-w-[220px] object-contain mix-blend-multiply"
          />
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <label className="flex cursor-pointer items-center gap-1.5 text-[10px] font-semibold text-[var(--text-muted)]">
              <input
                type="checkbox"
                checked={profile.signatureOn}
                onChange={(e) =>
                  onProfileChange({ ...profile, signatureOn: e.target.checked })
                }
                className="h-3.5 w-3.5 accent-[var(--accent)]"
              />
              Show signature on PDF
            </label>
            <button
              type="button"
              onClick={removeSignature}
              className="flex items-center gap-1.5 rounded-[8px] border border-[var(--border)] px-2 py-1 text-[9.5px] font-bold text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              <Trash2 size={10} />
              Remove Signature
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
