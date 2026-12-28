"use client";

import { useEffect, useState } from "react";
import {
  Banknote,
  ChevronDown,
  ChevronUp,
  FilePlus,
  IndianRupee,
  Package,
  Pencil,
  Plus,
  Settings2,
  Trash2,
  Upload,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  BillingDoc,
  StudioProfile,
  MODE_LABEL,
  PRESETS,
  blankItem,
  buildWhatsAppShare,
  clampDocValue,
  computeTotals,
  formatINR,
  isSeqForMode,
  nextDocNo,
  parseDocNoSeq,
  pickCounter,
  printTitle,
  readJSON,
  sanitizeSharePhone,
  STORAGE_KEYS,
  writeJSON,
} from "./types";

/* ------------------------------------------------------------------ */
/* Field primitives (theme-aware, no hard-coded palette)              */
/* ------------------------------------------------------------------ */

const inputCls =
  "w-full rounded-[10px] border border-[var(--border)] bg-[var(--card-2)] px-3 py-2 text-[13px] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--ring)] focus:outline-none transition-colors";

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex items-baseline justify-between">
        <span className="text-[11px] font-semibold text-[var(--text-muted)]">
          {label}
        </span>
        {hint ? (
          <span className="font-mono tabular text-[10px] text-[var(--text-muted)] opacity-70">
            {hint}
          </span>
        ) : null}
      </span>
      {children}
    </label>
  );
}

function SectionCard({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="rounded-[14px] border border-[var(--border)] bg-[var(--card)]"
      style={{ padding: 16 }}
    >
      <header className="mb-3 flex items-baseline gap-2.5">
        <span
          className="font-mono tabular text-[10px] font-semibold tracking-[0.14em]"
          style={{ color: "var(--accent-bright)" }}
        >
          {eyebrow}
        </span>
        <h3
          className="font-display text-[14px] font-bold tracking-[-0.01em]"
          style={{ color: "var(--text)" }}
        >
          {title}
        </h3>
      </header>
      {children}
    </section>
  );
}

function SummaryTile({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="rounded-[10px] border border-[var(--border)] bg-[var(--card-2)] px-3 py-2">
      <div className="text-[9.5px] font-semibold tracking-[0.08em] text-[var(--text-muted)]">
        {label.toUpperCase()}
      </div>
      <div
        className="font-mono tabular text-[13px]"
        style={{
          color: strong ? "var(--accent-bright)" : "var(--text)",
          fontWeight: strong ? 700 : 600,
        }}
      >
        {value}
      </div>
    </div>
  );
}

function HistoryIcon() {
  return <FilePlus size={13} style={{ color: "var(--accent-bright)" }} />;
}

function RupeeMark() {
  return (
    <IndianRupee
      size={11}
      className="pointer-events-none absolute left-1.5 top-1/2 -translate-y-1/2"
      style={{ color: "var(--text-muted)" }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Editor                                                             */
/* ------------------------------------------------------------------ */

export interface BillingEditorProps {
  doc: BillingDoc;
  onDocChange: (updater: (d: BillingDoc) => BillingDoc) => void;
  profile: StudioProfile;
  onOpenSettings: () => void;
  onOpenHistory: () => void;
}

export function BillingEditor({
  doc,
  onDocChange,
  profile,
  onOpenSettings,
  onOpenHistory,
}: BillingEditorProps) {
  const totals = computeTotals(doc);

  const [seqInput, setSeqInput] = useState(doc.docNo);
  const seqDirty = seqInput.trim() !== doc.docNo;

  /* Re-sync the number field when the doc changes from outside
     (mode switch, history load, convert-to-bill). Typing only updates
     local state until commit, so this never fights the keyboard. */
  useEffect(() => {
    setSeqInput(doc.docNo);
  }, [doc.docNo]);

  const counterKey = (mode: BillingDoc["mode"]) =>
    mode === "QUOTATION" ? STORAGE_KEYS.counterQuotation : STORAGE_KEYS.counterBill;

  const commitDocNo = () => {
    onDocChange((d) => {
      let value = seqInput.trim();
      if (value === "") {
        value = nextDocNo(
          d.mode,
          pickCounter(readJSON<number>(counterKey(d.mode))) + 1,
        );
      } else {
        value = value.slice(0, 32);
        const seq = parseDocNoSeq(value);
        if (isSeqForMode(value, d.mode) && seq > 0) {
          writeJSON(counterKey(d.mode), seq);
        }
      }
      return { ...d, docNo: value };
    });
  };

  const shareOnWhatsApp = () => {
    const { url } = buildWhatsAppShare(doc, profile);
    if (/^https:\/\/wa\.me(\/\d+)?\/\?text=/.test(url)) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const downloadPdf = () => {
    try {
      document.title = printTitle(doc);
    } catch {
      /* ignore */
    }
    window.print();
  };

  const setItems = (
    fn: (items: BillingDoc["items"]) => BillingDoc["items"],
  ) => onDocChange((d) => ({ ...d, items: fn(d.items) }));

  const moveItem = (idx: number, dir: -1 | 1) =>
    setItems((items) => {
      const to = idx + dir;
      if (to < 0 || to >= items.length) return items;
      const next = [...items];
      const [row] = next.splice(idx, 1);
      next.splice(to, 0, row);
      return next;
    });

  const removeItem = (idx: number) =>
    setItems((items) =>
      items.length <= 1 ? items : items.filter((_, i) => i !== idx),
    );

  const addPreset = (presetId: string) => {
    const p = PRESETS.find((x) => x.id === presetId);
    if (!p) return;
    const presetItem: BillingDoc["items"][number] = {
      id: blankItem().id,
      name: p.title,
      description: p.description,
      qty: 1,
      price: p.price,
    };
    setItems((items) => {
      /* If the only row is still the untouched default (blank name, ₹0),
         the preset REPLACES it instead of appending below a blank ₹0 row. */
      const isLoneBlankRow =
        items.length === 1 &&
        items[0].name.trim() === "" &&
        items[0].description.trim() === "" &&
        items[0].price === 0;
      if (isLoneBlankRow) return [presetItem];
      return [...items, presetItem];
    });
  };

  const switchMode = (mode: BillingDoc["mode"]) => {
    if (mode === doc.mode) return;
    onDocChange((d) => ({
      ...d,
      mode,
      docNo: nextDocNo(mode, pickCounter(readJSON<number>(counterKey(mode))) + 1),
    }));
  };

  const clientPhoneDigits = sanitizeSharePhone(doc.clientPhone);

  return (
    <div className="flex flex-col gap-3">
      {/* Toolbar row */}
      <div className="flex flex-wrap items-center gap-2" style={{ padding: "4px 0" }}>
        <div
          role="tablist"
          aria-label="Document type"
          className="flex rounded-[11px] border border-[var(--border)] bg-[var(--card)] p-0.5"
        >
          {(["QUOTATION", "BILL_OF_SUPPLY"] as const).map((m) => {
            const active = doc.mode === m;
            return (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchMode(m)}
                className={cn(
                  "rounded-[9px] px-3 py-1.5 text-[11px] font-bold tracking-[-0.01em] transition-colors",
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-text)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]",
                )}
              >
                {MODE_LABEL[m]}
              </button>
            );
          })}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenHistory}
            className="flex items-center gap-1.5 rounded-[10px] border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-[11.5px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            <HistoryIcon />
            History
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            className="flex items-center gap-1.5 rounded-[10px] border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-[11.5px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            <Settings2 size={13} />
            Settings
          </button>
        </div>
      </div>

      {/* Document + client details */}
      <SectionCard eyebrow="DOC-01" title="Document & Client">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Document No." hint={seqDirty ? "press Enter" : "auto"}>
            <input
              value={seqInput}
              onChange={(e) => setSeqInput(e.target.value.slice(0, 32))}
              onBlur={commitDocNo}
              onKeyDown={(e) => {
                if (e.key === "Enter") (e.target as HTMLInputElement).blur();
              }}
              placeholder="SP-QT-2026-001"
              className={cn(inputCls, "font-mono tabular text-[12px]")}
            />
          </Field>
          <Field label="Date">
            <input
              type="date"
              value={doc.date}
              onChange={(e) => onDocChange((d) => ({ ...d, date: e.target.value }))}
              className={inputCls}
            />
          </Field>
          {doc.mode === "QUOTATION" ? (
            <Field label="Valid Until" hint="+7d default">
              <input
                type="date"
                value={doc.validUntil}
                onChange={(e) =>
                  onDocChange((d) => ({ ...d, validUntil: e.target.value }))
                }
                className={inputCls}
              />
            </Field>
          ) : (
            <Field label="Amount Received (INR)" hint="BOS only">
              <input
                type="number"
                min={0}
                value={doc.amountReceived}
                onChange={(e) =>
                  onDocChange((d) => ({
                    ...d,
                    amountReceived: clampDocValue(
                      parseFloat(e.target.value),
                      0,
                      999999999,
                    ),
                  }))
                }
                className={cn(inputCls, "font-mono tabular")}
              />
            </Field>
          )}
          <div className="col-span-2 grid grid-cols-2 gap-3">
            <Field label="Client / Clinic Name">
              <input
                value={doc.clientName}
                onChange={(e) =>
                  onDocChange((d) => ({
                    ...d,
                    clientName: e.target.value.slice(0, 120),
                  }))
                }
                placeholder="Aarogya Dental Clinic"
                className={inputCls}
              />
            </Field>
            <Field label="Contact Person" hint="optional">
              <input
                value={doc.contactPerson}
                onChange={(e) =>
                  onDocChange((d) => ({
                    ...d,
                    contactPerson: e.target.value.slice(0, 80),
                  }))
                }
                placeholder="Dr. Priya"
                className={inputCls}
              />
            </Field>
            <Field label="Phone / WhatsApp">
              <input
                value={doc.clientPhone}
                onChange={(e) =>
                  onDocChange((d) => ({
                    ...d,
                    clientPhone: e.target.value.slice(0, 24),
                  }))}
                placeholder="+91 98XXXXXX00"
                inputMode="tel"
                className={cn(inputCls, "font-mono tabular")}
              />
            </Field>
            <Field label="City / Address">
              <input
                value={doc.clientAddress}
                onChange={(e) =>
                  onDocChange((d) => ({
                    ...d,
                    clientAddress: e.target.value.slice(0, 300),
                  }))
                }
                placeholder="Nagpur, Maharashtra"
                className={inputCls}
              />
            </Field>
          </div>
        </div>
      </SectionCard>

      {/* Line items */}
      <SectionCard eyebrow="DOC-02" title="Line Items">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => addPreset(p.id)}
              title={p.description}
              className="group flex items-center gap-1.5 rounded-[9px] border border-[var(--border)] bg-[var(--card-2)] px-2.5 py-1.5 text-[10.5px] font-semibold text-[var(--text-muted)] transition-colors hover:border-[var(--ring)] hover:text-[var(--text)]"
            >
              <Package size={11} style={{ color: "var(--accent-bright)" }} />
              {p.title.length > 26 ? `${p.title.slice(0, 26)}...` : p.title}
              <span className="font-mono tabular" style={{ color: "var(--accent-bright)" }}>
                {formatINR(p.price)}
              </span>
              <Plus size={10} className="opacity-40 group-hover:opacity-100" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setItems((items) => [...items, blankItem()])}
            className="flex items-center gap-1.5 rounded-[9px] border border-dashed border-[var(--border)] px-2.5 py-1.5 text-[10.5px] font-semibold text-[var(--text-muted)] transition-colors hover:border-[var(--ring)] hover:text-[var(--text)]"
          >
            <Plus size={11} />
            Add Custom Manual Item
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {doc.items.map((it, i) => (
            <div
              key={it.id}
              className="grid grid-cols-[24px_1fr_52px_84px] gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--card-2)] p-2 sm:grid-cols-[24px_minmax(0,2.2fr)_minmax(0,1.6fr)_52px_80px_88px_64px]"
            >
              <div className="flex items-center justify-center text-[10px] font-bold text-[var(--text-muted)]">
                {String(i + 1).padStart(2, "0")}
              </div>
              <input
                value={it.name}
                onChange={(e) =>
                  setItems((items) =>
                    items.map((x) =>
                      x.id === it.id
                        ? { ...x, name: e.target.value.slice(0, 120) }
                        : x,
                    ),
                  )
                }
                placeholder="Item / service title"
                className={cn(inputCls, "py-1.5 text-[12px]")}
                aria-label={`Item ${i + 1} name`}
              />
              <input
                value={it.description}
                onChange={(e) =>
                  setItems((items) =>
                    items.map((x) =>
                      x.id === it.id
                        ? { ...x, description: e.target.value.slice(0, 300) }
                        : x,
                    ),
                  )
                }
                placeholder="Deliverables (short)"
                className={cn(inputCls, "hidden py-1.5 text-[11px] sm:block")}
                aria-label={`Item ${i + 1} description`}
              />
              <input
                type="number"
                min={0}
                max={999}
                value={it.qty}
                onChange={(e) =>
                  setItems((items) =>
                    items.map((x) =>
                      x.id === it.id
                        ? {
                            ...x,
                            qty: clampDocValue(
                              parseInt(e.target.value, 10),
                              0,
                              999,
                            ),
                          }
                        : x,
                    ),
                  )
                }
                className={cn(inputCls, "py-1.5 text-center font-mono tabular")}
                aria-label={`Item ${i + 1} quantity`}
              />
              <div className="relative">
                <RupeeMark />
                <input
                  type="number"
                  min={0}
                  max={9999999}
                  step={100}
                  value={it.price}
                  onChange={(e) =>
                    setItems((items) =>
                      items.map((x) =>
                        x.id === it.id
                          ? {
                              ...x,
                              price: clampDocValue(
                                parseFloat(e.target.value),
                                0,
                                9999999,
                              ),
                            }
                          : x,
                      ),
                    )
                  }
                  className={cn(inputCls, "py-1.5 pl-5 pr-1.5 text-right font-mono tabular")}
                  aria-label={`Item ${i + 1} unit price in INR`}
                />
              </div>
              <div className="col-span-4 grid grid-cols-2 gap-1.5 sm:col-span-1 sm:grid-cols-4">
                <button
                  type="button"
                  onClick={() => moveItem(i, -1)}
                  disabled={i === 0}
                  aria-label={`Move item ${i + 1} up`}
                  className="flex items-center justify-center rounded-[7px] border border-[var(--border)] py-1 text-[var(--text-muted)] transition-colors hover:text-[var(--text)] disabled:opacity-30"
                >
                  <ChevronUp size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(i, 1)}
                  disabled={i === doc.items.length - 1}
                  aria-label={`Move item ${i + 1} down`}
                  className="flex items-center justify-center rounded-[7px] border border-[var(--border)] py-1 text-[var(--text-muted)] transition-colors hover:text-[var(--text)] disabled:opacity-30"
                >
                  <ChevronDown size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(i)}
                  disabled={doc.items.length <= 1}
                  aria-label={`Delete item ${i + 1}`}
                  className="flex items-center justify-center rounded-[7px] border border-[var(--border)] py-1 transition-colors hover:bg-[var(--card)] disabled:opacity-30"
                  style={{ color: "var(--destructive)" }}
                >
                  <Trash2 size={12} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setItems((items) =>
                      items.map((x) =>
                        x.id === it.id
                          ? { ...x, name: "", description: "", qty: 1, price: 0 }
                          : x,
                      ),
                    )
                  }
                  aria-label={`Clear item ${i + 1}`}
                  className="flex items-center justify-center rounded-[7px] border border-[var(--border)] py-1 text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                >
                  <Pencil size={12} />
                </button>
              </div>
              <div className="col-span-4 pr-1 text-right font-mono tabular text-[11px] font-semibold sm:col-span-1" style={{ color: "var(--text)" }}>
                {formatINR(it.qty * it.price)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setItems(() => [blankItem()])}
            className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-muted)] transition-colors"
          >
            <Trash2 size={12} />
            Clear all items
          </button>
          <div className="text-right">
            <div className="font-mono tabular text-[10px] text-[var(--text-muted)]">
              Subtotal
            </div>
            <div className="font-mono tabular text-[15px] font-bold" style={{ color: "var(--text)" }}>
              {formatINR(totals.subtotal)}
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Discount / advance / notes */}
      <SectionCard eyebrow="DOC-03" title="Adjustments & Notes">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Discount Type">
            <div className="flex rounded-[10px] border border-[var(--border)] bg-[var(--card-2)] p-0.5">
              {(["FLAT", "PERCENT"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => onDocChange((d) => ({ ...d, discountType: t }))}
                  className={cn(
                    "flex-1 rounded-[8px] px-2 py-1.5 text-[11px] font-bold transition-colors",
                    doc.discountType === t
                      ? "bg-[var(--accent)] text-[var(--accent-text)]"
                      : "text-[var(--text-muted)]",
                  )}
                >
                  {t === "FLAT" ? "Flat" : "Percent"}
                </button>
              ))}
            </div>
          </Field>
          <Field label={doc.discountType === "FLAT" ? "Discount Amount (INR)" : "Discount Percent"}>
            <input
              type="number"
              min={0}
              max={doc.discountType === "PERCENT" ? 100 : 99999999}
              value={doc.discountValue}
              onChange={(e) =>
                onDocChange((d) => ({
                  ...d,
                  discountValue: clampDocValue(
                    parseFloat(e.target.value),
                    0,
                    d.discountType === "PERCENT" ? 100 : 99999999,
                  ),
                }))
              }
              className={cn(inputCls, "font-mono tabular")}
            />
          </Field>
          {doc.mode === "QUOTATION" ? (
            <Field label="Advance Payment Percent">
              <input
                type="number"
                min={0}
                max={100}
                value={doc.advancePct}
                onChange={(e) =>
                  onDocChange((d) => ({
                    ...d,
                    advancePct: clampDocValue(
                      parseInt(e.target.value, 10),
                      0,
                      100,
                    ),
                  }))
                }
                className={cn(inputCls, "font-mono tabular")}
              />
            </Field>
          ) : (
            <Field label="Balance Due" hint="auto">
              <input
                value={formatINR(totals.balance)}
                disabled
                className={cn(inputCls, "font-mono tabular opacity-70")}
              />
            </Field>
          )}
          <Field label="Optional Notes" hint="printed">
            <input
              value={doc.notes}
              onChange={(e) =>
                onDocChange((d) => ({ ...d, notes: e.target.value.slice(0, 200) }))
              }
              placeholder="e.g. Delivery within 5 working days"
              className={inputCls}
            />
          </Field>
        </div>
        {doc.mode === "BILL_OF_SUPPLY" && (
          <div className="mt-2 rounded-[10px] border border-[var(--border)] bg-[var(--card-2)] px-3 py-2 text-[11px] text-[var(--text-muted)]">
            Advance percent is ignored on a Bill of Supply - set Amount
            Received above instead.
          </div>
        )}
      </SectionCard>

      {/* Summary + actions */}
      <div
        className="rounded-[14px] border border-[var(--border)] bg-[var(--card)]"
        style={{ padding: 16 }}
      >
        <div className="mb-3 flex items-baseline gap-2.5">
          <span
            className="font-mono tabular text-[10px] font-semibold tracking-[0.14em]"
            style={{ color: "var(--accent-bright)" }}
          >
            DOC-04
          </span>
          <h3
            className="font-display text-[14px] font-bold"
            style={{ color: "var(--text)" }}
          >
            Summary & Actions
          </h3>
        </div>

        <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <SummaryTile label="Subtotal" value={formatINR(totals.subtotal)} />
          <SummaryTile
            label={
              doc.discountType === "PERCENT"
                ? `Discount ${doc.discountValue}%`
                : "Discount"
            }
            value={totals.discount > 0 ? `-${formatINR(totals.discount)}` : formatINR(0)}
          />
          <SummaryTile label="Total Due" value={formatINR(totals.total)} strong />
          {doc.mode === "QUOTATION" ? (
            <SummaryTile
              label={`Advance ${doc.advancePct}%`}
              value={formatINR(totals.advance)}
            />
          ) : (
            <SummaryTile label="Balance Due" value={formatINR(totals.balance)} />
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={downloadPdf}
            className="flex items-center gap-2 rounded-[11px] bg-[var(--accent)] px-4 py-2.5 text-[12.5px] font-bold text-[var(--accent-text)] transition-opacity hover:opacity-90"
          >
            <Upload size={14} />
            Download / Print A4 PDF
          </button>
          <button
            type="button"
            onClick={shareOnWhatsApp}
            className="flex items-center gap-2 rounded-[11px] border border-transparent bg-[#25d366] px-4 py-2.5 text-[12.5px] font-bold text-[#053e1f] transition-opacity hover:opacity-90"
          >
            <Banknote size={14} />
            Share Summary on WhatsApp
          </button>
        </div>
        <p className="mt-2 text-[10.5px] text-[var(--text-muted)]">
          {clientPhoneDigits
            ? `WhatsApp opens pre-filled to ${clientPhoneDigits}. Printing opens your browser dialog - choose "Save as PDF" for a crisp vector file.`
            : "No client phone set - WhatsApp opens with the summary ready to copy."}{" "}
          Print title:{" "}
          <span className="font-mono tabular">{printTitle(doc)}</span>
        </p>
      </div>
    </div>
  );
}
