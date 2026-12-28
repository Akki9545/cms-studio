"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  FileDown,
  Pencil,
  Printer,
  Save,
  Share,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { A4Sheet } from "./A4Sheet";
import { BillingEditor } from "./BillingEditor";
import { HistoryDrawer, loadHistory } from "./HistoryDrawer";
import { PinGate } from "./PinGate";
import { SettingsDrawer, loadProfile } from "./SettingsDrawer";
import {
  BillingDoc,
  HistoryEntry,
  StudioProfile,
  HISTORY_CAP,
  MODE_LABEL,
  buildWhatsAppShare,
  createDefaultDoc,
  nextDocNo,
  pickCounter,
  printTitle,
  readJSON,
  STORAGE_KEYS,
  uid,
  withoutSignature,
  writeJSON,
} from "./types";
import "./billing.css";

/* 210mm x 297mm at 96dpi (browser default) */
const A4_W_PX = 794;
const A4_H_PX = 1123;

type MobileTab = "edit" | "preview";

export function BillingStudio() {
  const [hydrated, setHydrated] = useState(false);
  const [locked, setLocked] = useState(true);
  const [tab, setTab] = useState<MobileTab>("edit");
  const [doc, setDoc] = useState<BillingDoc>(() => createDefaultDoc());
  const [profile, setProfile] = useState<StudioProfile>(loadProfile);
  const [history, setHistory] = useState<HistoryEntry[]>(() => loadHistory());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);

  /* Mount-time hydration: seed the auto number + auto-unlock flag. */
  useEffect(() => {
    const stay = readJSON<boolean>(STORAGE_KEYS.stayUnlocked);
    if (stay === true) {
      setLocked(false);
    }
    const counter = pickCounter(readJSON<unknown>(STORAGE_KEYS.counterQuotation));
    setDoc((d) => (d.docNo === "" ? { ...d, docNo: nextDocNo("QUOTATION", counter + 1) } : d));
    setHydrated(true);
  }, []);

  /* Persist profile edits after first mount. */
  const profileTouched = useRef(false);
  useEffect(() => {
    if (!hydrated || !profileTouched.current) return;
    writeJSON(STORAGE_KEYS.profile, profile);
  }, [profile, hydrated]);

  /* ---------------- actions ---------------- */
  const unlock = useCallback(() => setLocked(false), []);

  const updateDoc = useCallback(
    (fn: (d: BillingDoc) => BillingDoc) => setDoc((d) => fn(d)),
    [],
  );

  const saveToHistory = useCallback((d: BillingDoc, p: StudioProfile) => {
    const entry: HistoryEntry = {
      id: uid(),
      savedAt: new Date().toISOString(),
      doc: d,
      /* Strip the device-only signature blob - history stays light and the
         live profile (with its signature) always wins at print time. */
      profile: withoutSignature(p),
    };
    setHistory((prev) => {
      const next = [entry, ...prev].slice(0, HISTORY_CAP);
      writeJSON(STORAGE_KEYS.history, next);
      return next;
    });
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 1400);
  }, []);

  /* Keep a stable ref so the print title follows the latest doc. */
  const docRef = useRef(doc);
  docRef.current = doc;

  const triggerPrint = useCallback(() => {
    try {
      document.title = printTitle(docRef.current);
    } catch {
      /* ignore */
    }
    window.print();
  }, []);

  const share = useCallback((url: string) => {
    if (/^https:\/\/wa\.me(\/\d+)?\/\?text=/.test(url)) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }, []);

  const loadEntry = useCallback(
    (entry: HistoryEntry) => {
      setDoc(entry.doc);
      setHistoryOpen(false);
      setTab("preview");
      saveToHistory(entry.doc, entry.profile);
    },
    [saveToHistory],
  );

  const convertEntry = useCallback(
    (entry: HistoryEntry) => {
      const seq = pickCounter(readJSON<unknown>(STORAGE_KEYS.counterBill)) + 1;
      writeJSON(STORAGE_KEYS.counterBill, seq);
      const converted: BillingDoc = {
        ...entry.doc,
        mode: "BILL_OF_SUPPLY",
        docNo: nextDocNo("BILL_OF_SUPPLY", seq),
        amountReceived: 0,
        discountType: "FLAT",
        discountValue: 0,
        items: entry.doc.items.map((it) => ({ ...it, id: uid() })),
      };
      setDoc(converted);
      setHistoryOpen(false);
      setTab("edit");
      saveToHistory(converted, entry.profile);
    },
    [saveToHistory],
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
    writeJSON(STORAGE_KEYS.history, []);
  }, []);

  const handleProfileChange = useCallback((p: StudioProfile) => {
    profileTouched.current = true;
    setProfile(p);
  }, []);

  const onPrintSave = useCallback(() => {
    saveToHistory(doc, profile);
    triggerPrint();
  }, [doc, profile, saveToHistory, triggerPrint]);

  /* ---------------- preview fit-scaling ---------------- */
  const previewRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    const compute = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(Math.min(1, w / A4_W_PX));
    };
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    return () => ro.disconnect();
  }, [hydrated]);

  if (!hydrated) {
    return (
      <div className="billing-page-root no-print mx-auto min-h-[70vh] w-full max-w-[1180px] px-4 sm:px-5">
        <div className="grid min-h-[70vh] place-items-center">
          <div className="font-mono tabular text-[11px] text-[var(--text-muted)]">
            Preparing studio...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="billing-page-root mx-auto w-full max-w-[1180px] px-3 pb-16 pt-3 sm:px-5">
      {/* Page header — hidden on print */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 pt-2">
        <div>
          <div
            className="font-mono tabular text-[10px] font-semibold tracking-[0.16em]"
            style={{ color: "var(--accent-bright)" }}
          >
            INTERNAL TOOL
          </div>
          <h1
            className="font-display text-[22px] font-bold leading-tight tracking-[-0.03em]"
            style={{ color: "var(--text)" }}
          >
            Quotation &amp; Bill of Supply Studio
          </h1>
          <p className="text-[11.5px] text-[var(--text-muted)]">
            One-page A4 sheets with vector PDF export and WhatsApp summary.
          </p>
        </div>
        {!locked && (
          <div
            className="hidden rounded-[10px] border border-[var(--border)] bg-[var(--card)] px-3 py-2 font-mono tabular text-[11px] sm:block"
            style={{ color: "var(--text-muted)" }}
          >
            {MODE_LABEL[doc.mode]} {doc.docNo}
          </div>
        )}
      </div>

      {locked ? (
        <div className="no-print">
          <PinGate onUnlocked={unlock} />
        </div>
      ) : (
        <>
          {/* Mobile tab switch */}
          <div className="no-print mb-3 flex gap-1.5 lg:hidden">
            {(["edit", "preview"] as const).map((t) => {
              const active = tab === t;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTab(t)}
                  className={cn(
                    "flex flex-1 items-center justify-center gap-1.5 rounded-[10px] border border-[var(--border)] px-3 py-2 text-[11.5px] font-bold transition-colors",
                    active ? "bg-[var(--accent)] text-[var(--accent-text)]" : "bg-[var(--card)] text-[var(--text-muted)]",
                  )}
                >
                  {t === "edit" ? <Pencil size={12} /> : <Printer size={12} />}
                  {t === "edit" ? "Edit" : "Preview A4"}
                </button>
              );
            })}
          </div>

          <div className="lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start lg:gap-4">
            {/* Editor column — hidden on print */}
            <div className={cn("no-print", tab === "edit" ? "block" : "hidden lg:block")}>
              <BillingEditor
                doc={doc}
                onDocChange={updateDoc}
                profile={profile}
                onOpenSettings={() => setSettingsOpen(true)}
                onOpenHistory={() => setHistoryOpen(true)}
              />
            </div>

            {/* Preview column */}
            <div
              className={cn(
                "billing-preview-col",
                tab === "preview" ? "block" : "hidden lg:block",
                "lg:sticky lg:top-4",
              )}
            >
              <div className="no-print mb-2 flex flex-wrap items-center gap-1.5">
                <div
                  className="mr-auto flex items-center gap-1.5 text-[10.5px] font-semibold text-[var(--text-muted)]"
                >
                  <Sparkles size={12} style={{ color: "var(--accent-bright)" }} />
                  Live A4 preview
                  {savedFlash && (
                    <span className="font-mono tabular text-[10px]" style={{ color: "var(--live)" }}>
                      saved
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => share(buildWhatsAppShare(doc, profile).url)}
                  className="flex items-center gap-1.5 rounded-[9px] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 text-[10.5px] font-bold text-[var(--text)] transition-colors hover:border-[var(--ring)]"
                >
                  <Share size={11} />
                  Share
                </button>
                <button
                  type="button"
                  onClick={() => saveToHistory(doc, profile)}
                  className="flex items-center gap-1.5 rounded-[9px] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 text-[10.5px] font-bold text-[var(--text)] transition-colors hover:border-[var(--ring)]"
                >
                  <Save size={11} />
                  Save
                </button>
                <button
                  type="button"
                  onClick={onPrintSave}
                  className="flex items-center gap-1.5 rounded-[9px] bg-[var(--accent)] px-2.5 py-1.5 text-[10.5px] font-bold text-[var(--accent-text)] transition-opacity hover:opacity-90"
                >
                  <FileDown size={11} />
                  PDF
                </button>
              </div>

              <div
                ref={previewRef}
                className="a4-preview"
                style={{ height: A4_H_PX * scale }}
              >
                <div
                  className="a4-sheet-wrap"
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: A4_W_PX,
                    height: A4_H_PX,
                    transform: `scale(${scale})`,
                    transformOrigin: "top left",
                    boxShadow: "0 24px 48px rgba(0,0,0,0.35)",
                    borderRadius: 2,
                  }}
                >
                  <A4Sheet doc={doc} profile={profile} />
                </div>
              </div>
              <p className="no-print mt-2 text-center font-mono tabular text-[10px] text-[var(--text-muted)]">
                Sheet is laid out to fit exactly one A4 page - overflow is clipped on export.
              </p>
            </div>
          </div>
        </>
      )}

      <SettingsDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        profile={profile}
        onProfileChange={handleProfileChange}
      />
      <HistoryDrawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        entries={history}
        onLoad={loadEntry}
        onConvertToBill={convertEntry}
        onClearAll={clearHistory}
      />
    </div>
  );
}
