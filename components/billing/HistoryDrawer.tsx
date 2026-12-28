"use client";

import { ArrowRightLeft, FileText, Trash2, X } from "lucide-react";

import {
  BillingDoc,
  HistoryEntry,
  MODE_LABEL,
  STORAGE_KEYS,
  formatINR,
  pickCounter,
  pickHistory,
  readJSON,
  safeDateLabel,
  uid,
} from "./types";

interface HistoryDrawerProps {
  open: boolean;
  onClose: () => void;
  entries: HistoryEntry[];
  onLoad: (entry: HistoryEntry) => void;
  onConvertToBill: (entry: HistoryEntry) => void;
  onClearAll: () => void;
}

export function loadHistory(): HistoryEntry[] {
  return pickHistory(readJSON<unknown>(STORAGE_KEYS.history));
}

export function HistoryDrawer({
  open,
  onClose,
  entries,
  onLoad,
  onConvertToBill,
  onClearAll,
}: HistoryDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Recent documents">
      <button
        type="button"
        aria-label="Close history"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
        style={{ background: "color-mix(in srgb, var(--bg) 72%, transparent)", backdropFilter: "blur(2px)" }}
      />
      <aside
        className="absolute right-0 top-0 h-full w-[min(400px,100vw)] overflow-y-auto border-l border-[var(--border)] bg-[var(--card)]"
        style={{ boxShadow: "var(--shadow-hover)" }}
      >
        <div
          className="sticky top-0 flex items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-4 py-3"
          style={{ zIndex: 1 }}
        >
          <div>
            <div className="font-display text-[14px] font-bold" style={{ color: "var(--text)" }}>
              Recent Documents
            </div>
            <div className="text-[10.5px] text-[var(--text-muted)]">
              {entries.length} saved on this device (max 40).
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {entries.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                aria-label="Clear all saved documents"
                className="grid h-8 w-8 place-items-center rounded-[9px] border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:text-[var(--destructive)]"
              >
                <Trash2 size={13} />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close history drawer"
              className="grid h-8 w-8 place-items-center rounded-[9px] border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2 p-4">
          {entries.length === 0 && (
            <div
              className="rounded-[12px] border border-dashed border-[var(--border)] p-5 text-center text-[11.5px] text-[var(--text-muted)]"
            >
              <FileText size={18} className="mx-auto mb-2 opacity-50" />
              No saved documents yet.
              <br />
              Use Save in the sheet preview to keep a copy here.
            </div>
          )}
          {entries.map((e) => (
            <HistoryRow
              key={e.id}
              entry={e}
              onLoad={() => onLoad(e)}
              onConvert={() => onConvertToBill(e)}
            />
          ))}
        </div>
      </aside>
    </div>
  );
}

function HistoryRow({
  entry,
  onLoad,
  onConvert,
}: {
  entry: HistoryEntry;
  onLoad: () => void;
  onConvert: () => void;
}) {
  const doc = entry.doc;
  const isQuotation = doc.mode === "QUOTATION";
  const itemSummary = doc.items
    .filter((it) => it.name.trim() !== "")
    .slice(0, 2)
    .map((it) => it.name)
    .join(", ");

  const savedWhen = /^\d{4}-/.test(entry.savedAt)
    ? safeDateLabel(entry.savedAt.slice(0, 10))
    : entry.savedAt;

  return (
    <div
      className="rounded-[12px] border border-[var(--border)] bg-[var(--card-2)] p-3"
    >
      <div className="flex items-center justify-between gap-2">
        <div
          className="rounded-[6px] px-2 py-0.5 text-[9.5px] font-bold tracking-[0.06em]"
          style={{
            background: isQuotation
              ? "color-mix(in srgb, var(--accent) 18%, transparent)"
              : "color-mix(in srgb, var(--live) 22%, transparent)",
            color: isQuotation ? "var(--accent-bright)" : "var(--live)",
          }}
        >
          {MODE_LABEL[doc.mode].toUpperCase()}
        </div>
        <span className="font-mono tabular text-[10px] text-[var(--text-muted)]">
          {savedWhen}
        </span>
      </div>

      <div className="mt-2 font-mono tabular text-[11px] font-semibold" style={{ color: "var(--text)" }}>
        {doc.docNo || "No number"}
      </div>
      <div className="text-[11.5px] text-[var(--text-muted)]">
        {doc.clientName.trim() === "" ? "Unnamed client" : doc.clientName}
        {itemSummary !== "" ? ` - ${itemSummary}${doc.items.length > 2 ? "..." : ""}` : ""}
      </div>
      <div className="mt-1 font-mono tabular text-[11px]" style={{ color: "var(--text)" }}>
        {formatINR(doc.items.reduce((s, it) => s + it.qty * it.price, 0))}
      </div>

      <div className="mt-2.5 flex gap-1.5">
        <button
          type="button"
          onClick={onLoad}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-[8px] bg-[var(--accent)] py-1.5 text-[10.5px] font-bold text-[var(--accent-text)] transition-opacity hover:opacity-90"
        >
          <FileText size={11} />
          Load
        </button>
        {isQuotation && (
          <button
            type="button"
            onClick={onConvert}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-[8px] border border-[var(--border)] py-1.5 text-[10.5px] font-bold text-[var(--text)] transition-colors hover:border-[var(--ring)]"
          >
            <ArrowRightLeft size={11} />
            Convert to Bill of Supply
          </button>
        )}
      </div>
    </div>
  );
}

/** Clone a saved quotation into a fresh Bill of Supply with the next number. */
export function convertQuotationToBill(
  entry: HistoryEntry,
): { doc: BillingDoc; nextSeq: number } {
  const counterKey = STORAGE_KEYS.counterBill;
  const nextSeq = pickCounter(readJSON<unknown>(counterKey)) + 1;
  const billNo = `SP-BOS-${new Date().getFullYear()}-${String(nextSeq).padStart(3, "0")}`;
  return {
    doc: {
      ...entry.doc,
      mode: "BILL_OF_SUPPLY",
      docNo: billNo,
      amountReceived: 0,
      discountType: "FLAT",
      discountValue: 0,
      validUntil: entry.doc.validUntil,
      items: entry.doc.items.map((it) => ({ ...it, id: uid() })),
    },
    nextSeq,
  };
}
