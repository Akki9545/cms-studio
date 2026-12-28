import { phoneDisplay } from "@/config/site";

/* ------------------------------------------------------------------ */
/* Billing Studio — shared types, catalog, and pure helpers.          */
/* All money is whole-rupee INR, formatted with en-IN grouping.        */
/* ------------------------------------------------------------------ */

export type BillingMode = "QUOTATION" | "BILL_OF_SUPPLY";
export type DiscountType = "FLAT" | "PERCENT";

export interface LineItem {
  id: string;
  name: string;
  description: string;
  qty: number;
  price: number;
}

export interface BillingDoc {
  mode: BillingMode;
  docNo: string;
  date: string; // yyyy-mm-dd
  validUntil: string; // yyyy-mm-dd (QUOTATION)
  notes: string;
  clientName: string;
  contactPerson: string;
  clientPhone: string;
  clientAddress: string;
  items: LineItem[];
  discountType: DiscountType;
  discountValue: number;
  advancePct: number;
  amountReceived: number; // BILL_OF_SUPPLY only
}

export interface StudioProfile {
  brandName: string;
  subBrand: string;
  website: string;
  phone: string;
  city: string;
  fullAddress: string;
  pan: string;
  udyam: string;
  bankHolder: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
  upiId: string;
  signatory: string;
  /** data:image/png|webp;base64 signature, "" when none (device-only). */
  signature: string;
  signatureOn: boolean;
}

export interface HistoryEntry {
  id: string;
  savedAt: string;
  doc: BillingDoc;
  profile: StudioProfile;
}

export interface Preset {
  id: string;
  title: string;
  price: number;
  description: string;
}

export const STORAGE_KEYS = {
  pin: "sp.billing.pin",
  stayUnlocked: "sp.billing.stayUnlocked",
  profile: "sp.billing.profile",
  history: "sp.billing.history",
  counterQuotation: "sp.billing.counter.quotation",
  counterBill: "sp.billing.counter.bill",
} as const;

export const DEFAULT_PIN = "9545";
export const HISTORY_CAP = 40;

export const MODE_LABEL: Record<BillingMode, string> = {
  QUOTATION: "Quotation",
  BILL_OF_SUPPLY: "Bill of Supply",
};

export const MODE_PREFIX: Record<BillingMode, string> = {
  QUOTATION: "SP-QT",
  BILL_OF_SUPPLY: "SP-BOS",
};

export const DEFAULT_PROFILE: StudioProfile = {
  brandName: "SOFTWARE PRO",
  subBrand: "by Climbing Management Services",
  website: "softwarepro.online",
  phone: phoneDisplay,
  city: "Nagpur, Maharashtra",
  fullAddress: "",
  pan: "",
  udyam: "",
  bankHolder: "",
  bankName: "",
  accountNumber: "",
  ifsc: "",
  upiId: "",
  signatory: "Climbing Management Services",
  signature: "",
  signatureOn: true,
};

export const PRESETS: Preset[] = [
  {
    id: "clinic-spatial",
    title: "Clinic Spatial Web System + Admin Panel",
    price: 24000,
    description:
      "3-language rate card, QR standee, 0% EMI estimator, WhatsApp booking, live /admin console",
  },
  {
    id: "founder-package",
    title: "Founding Nagpur Clinic Package",
    price: 15500,
    description:
      "Launch offer: complete spatial clinic web app, 3-language rate card, live admin & WhatsApp booking",
  },
  {
    id: "portfolio-site",
    title: "Custom Business Portfolio Website",
    price: 14000,
    description:
      "Responsive Next.js website, SEO setup, WhatsApp lead capture & custom domain setup",
  },
  {
    id: "mvp-app",
    title: "Web / Android App MVP",
    price: 35000,
    description:
      "Custom UI/UX, auth, database integration & production deployment",
  },
  {
    id: "amc",
    title: "Monthly Hosting, Support & Updates (AMC)",
    price: 1500,
    description:
      "Uptime monitoring, content/rate updates & priority WhatsApp support",
  },
  {
    id: "qr-standee",
    title: "Reception A5 QR Standee Print File",
    price: 1200,
    description: "Print-ready tri-lingual rate card & booking QR artwork",
  },
];

/* ------------------------------------------------------------------ */
/* Small pure helpers                                                 */
/* ------------------------------------------------------------------ */

export function uid(): string {
  try {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
      return crypto.randomUUID();
    }
  } catch {
    /* fall through */
  }
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Whole-rupee INR with Indian digit grouping: 24000 -> "₹24,000". */
export function formatINR(value: number): string {
  const safe = Number.isFinite(value) ? Math.round(value) : 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(safe);
}

function safeNum(v: unknown): number {
  return typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : 0;
}

/** Clamp a user-typed number into [min, max]; NaN / -ve collapse to min. */
export function clampDocValue(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, Math.round(v)));
}

export function todayISO(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function addDaysISO(iso: string, days: number): string {
  const base = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso : todayISO();
  const [y, m, d] = base.split("-").map((n) => parseInt(n, 10));
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + days);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

/** "2026-02-07" -> "07 Feb 2026" (no timezone drift). */
export function safeDateLabel(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "—";
  const [y, m, d] = iso.split("-").map((n) => parseInt(n, 10));
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${String(d).padStart(2, "0")} ${months[m - 1] ?? ""} ${y}`;
}

export function blankItem(): LineItem {
  return { id: uid(), name: "", description: "", qty: 1, price: 0 };
}

export function createDefaultDoc(): BillingDoc {
  const today = todayISO();
  return {
    mode: "QUOTATION",
    docNo: "",
    date: today,
    validUntil: addDaysISO(today, 7),
    notes: "",
    clientName: "",
    contactPerson: "",
    clientPhone: "",
    clientAddress: "",
    items: [blankItem()],
    discountType: "FLAT",
    discountValue: 0,
    advancePct: 50,
    amountReceived: 0,
  };
}

/* ------------------------------------------------------------------ */
/* Numbering                                                          */
/* ------------------------------------------------------------------ */

export function nextDocNo(mode: BillingMode, seq: number): string {
  const n = Number.isFinite(seq) && seq > 0 ? Math.floor(seq) : 1;
  return `${MODE_PREFIX[mode]}-${new Date().getFullYear()}-${String(n).padStart(3, "0")}`;
}

/** Extract the trailing sequence from a well-formed doc number, else 0. */
export function parseDocNoSeq(docNo: string): number {
  const m = /^SP-(?:QT|BOS)-\d{4}-(\d{1,6})$/.exec(docNo.trim());
  return m ? parseInt(m[1], 10) : 0;
}

export function isSeqForMode(docNo: string, mode: BillingMode): boolean {
  return docNo.startsWith(MODE_PREFIX[mode] + "-");
}

/* ------------------------------------------------------------------ */
/* Money math                                                         */
/* ------------------------------------------------------------------ */

export interface Totals {
  subtotal: number;
  discount: number;
  total: number;
  advance: number;
  balance: number;
  received: number;
}

export function computeTotals(doc: BillingDoc): Totals {
  const subtotal = Math.round(
    doc.items.reduce((sum, it) => sum + safeNum(it.qty) * safeNum(it.price), 0),
  );
  const discount = Math.round(
    doc.discountType === "FLAT"
      ? safeNum(doc.discountValue)
      : (subtotal * safeNum(doc.discountValue)) / 100,
  );
  const total = Math.max(0, subtotal - Math.min(discount, subtotal));
  const advancePct = Math.min(100, Math.max(0, safeNum(doc.advancePct)));
  const advance = Math.round((total * advancePct) / 100);
  const received = Math.min(safeNum(doc.amountReceived), total);
  const balance =
    doc.mode === "BILL_OF_SUPPLY"
      ? total - received
      : total - advance;
  return { subtotal, discount, total, advance, balance: Math.max(0, balance), received };
}

/* ------------------------------------------------------------------ */
/* Terms (concise 4-point block printed on the sheet)                 */
/* ------------------------------------------------------------------ */

export function docTerms(doc: BillingDoc, totals: Totals): string[] {
  const terms: string[] = [];
  terms.push(
    "Scope & delivery — Services are limited to the line items listed above; any addition or change is estimated and approved separately before work begins.",
  );
  if (doc.mode === "QUOTATION") {
    terms.push(
      `Payment — ${doc.advancePct}% advance (${formatINR(totals.advance)}) on acceptance of this quotation; balance of ${formatINR(totals.balance)} payable on completion of delivery.`,
    );
    terms.push(
      `Validity — This quotation is valid until ${safeDateLabel(doc.validUntil)}. Prices assume the scope stated above.`,
    );
  } else {
    terms.push(
      `Payment — Amount received against this bill: ${formatINR(totals.received)}. Balance of ${formatINR(totals.balance)} payable within 7 days of delivery.`,
    );
    terms.push(
      "Digital services once delivered and accepted are final; no refunds on completed work.",
    );
  }
  terms.push(
    "Ownership — Intellectual property of the delivered code, design and content transfers to the client on receipt of full and final payment; third-party platforms and licensed services remain the client's to retain.",
  );
  return terms;
}

/* ------------------------------------------------------------------ */
/* WhatsApp share                                                     */
/* ------------------------------------------------------------------ */

/** Digits-only, control characters stripped; empty when unusable. */
export function sanitizeSharePhone(raw: string): string {
  const digits = raw.replace(/[^\d]/g, "");
  return digits.length >= 5 && digits.length <= 15 ? digits : "";
}

export function buildWhatsAppShare(doc: BillingDoc, profile: StudioProfile): { url: string; text: string } {
  const totals = computeTotals(doc);
  const lines: string[] = [
    `${profile.brandName} ${profile.subBrand}`,
    `${MODE_LABEL[doc.mode]} ${doc.docNo || "(draft)"}`,
    doc.clientName ? `Client: ${doc.clientName}` : "",
    `Date: ${safeDateLabel(doc.date)}`,
    "",
    "Items:",
    ...doc.items
      .filter((it) => it.name.trim() !== "")
      .map((it, i) => `${i + 1}) ${it.name} x${it.qty} — ${formatINR(safeNum(it.qty) * safeNum(it.price))}`),
    "",
    `Total: ${formatINR(totals.total)}`,
    doc.mode === "BILL_OF_SUPPLY"
      ? `Amount Received: ${formatINR(totals.received)} | Balance Due: ${formatINR(totals.balance)}`
      : `Advance Payable (${doc.advancePct}%): ${formatINR(totals.advance)}`,
  ];
  if (profile.upiId.trim() !== "") lines.push(`Pay via UPI: ${profile.upiId.trim()}`);
  const text = lines.filter((l, i) => !(l === "" && i === lines.length - 1)).join("\n");
  const digits = sanitizeSharePhone(doc.clientPhone);
  const base = digits === "" ? "https://wa.me" : `https://wa.me/${digits}`;
  return { url: `${base}/?text=${encodeURIComponent(text)}`, text };
}

/* ------------------------------------------------------------------ */
/* Print title                                                        */
/* ------------------------------------------------------------------ */

export function slugifyClientName(raw: string): string {
  const s = raw
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 40);
  return s === "" ? "Draft" : s;
}

export function printTitle(doc: BillingDoc): string {
  const kind = doc.mode === "QUOTATION" ? "Quotation" : "Bill";
  return `SoftwarePro-${kind}-${slugifyClientName(doc.clientName)}`;
}

/* ------------------------------------------------------------------ */
/* Safe localStorage hydration (shape-guarded, no crashes)            */
/* ------------------------------------------------------------------ */

export function readJSON<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function writeJSON(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — silently degrade */
  }
}

export function removeKey(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

const str = (v: unknown): string => (typeof v === "string" ? v : "");
const num = (v: unknown): number =>
  typeof v === "number" && Number.isFinite(v) ? v : 0;

/** Pick known fields only — rejects malformed / polluted storage. */
export function pickDoc(raw: unknown): BillingDoc | null {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return null;
  const o = raw as Record<string, unknown>;
  if (o.mode !== "QUOTATION" && o.mode !== "BILL_OF_SUPPLY") return null;
  const items: LineItem[] = Array.isArray(o.items)
    ? o.items.slice(0, 60).map((it) => {
        const r = (it ?? {}) as Record<string, unknown>;
        return {
          id: str(r.id) || uid(),
          name: str(r.name).slice(0, 200),
          description: str(r.description).slice(0, 500),
          qty: Math.min(999, Math.max(0, num(r.qty) || 1)),
          price: Math.min(9_999_999, Math.max(0, num(r.price))),
        };
      })
    : [];
  const date = /^\d{4}-\d{2}-\d{2}$/.test(str(o.date)) ? str(o.date) : todayISO();
  return {
    mode: o.mode,
    docNo: str(o.docNo).slice(0, 32),
    date,
    validUntil: /^\d{4}-\d{2}-\d{2}$/.test(str(o.validUntil)) ? str(o.validUntil) : addDaysISO(date, 7),
    notes: str(o.notes).slice(0, 500),
    clientName: str(o.clientName).slice(0, 120),
    contactPerson: str(o.contactPerson).slice(0, 80),
    clientPhone: str(o.clientPhone).slice(0, 24),
    clientAddress: str(o.clientAddress).slice(0, 300),
    items: items.length > 0 ? items : [blankItem()],
    discountType: o.discountType === "PERCENT" ? "PERCENT" : "FLAT",
    discountValue: Math.min(100000000, Math.max(0, num(o.discountValue))),
    advancePct: Math.min(100, Math.max(0, num(o.advancePct) || 50)),
    amountReceived: Math.min(100000000, Math.max(0, num(o.amountReceived))),
  };
}

/**
 * A signature is only accepted as a PNG or WebP data URL with pure
 * base64 payload — SVG (scriptable) and remote URLs are rejected, and
 * the ~85 KB cap keeps localStorage comfortable. Prototype-pollution
 * keys are still ignored by the field-by-field pick below.
 */
const SIGNATURE_RE = /^data:image\/(png|webp);base64,[A-Za-z0-9+/=]+$/;
export const SIGNATURE_MAX_CHARS = 85_000;

export function pickProfile(raw: unknown): StudioProfile | null {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return null;
  const o = raw as Record<string, unknown>;
  const p: StudioProfile = { ...DEFAULT_PROFILE };
  (Object.keys(p) as Array<Exclude<keyof StudioProfile, "signatureOn">>).forEach(
    (k) => {
      const v = o[k];
      if (typeof v === "string") p[k] = v.slice(0, 200);
    },
  );
  // signature & signatureOn need dedicated guards — the loop above would
  // either truncate the data URL to 200 chars or skip the boolean entirely.
  p.signature =
    typeof o.signature === "string" &&
    SIGNATURE_RE.test(o.signature) &&
    o.signature.length <= SIGNATURE_MAX_CHARS
      ? o.signature
      : "";
  p.signatureOn = typeof o.signatureOn === "boolean" ? o.signatureOn : p.signature !== "";
  return p;
}

/**
 * History snapshots keep only what the document needs to re-open;
 * device-only signature blobs are dropped so 40 entries stay light.
 */
export function withoutSignature(p: StudioProfile): StudioProfile {
  const { signature, ...rest } = p;
  void signature;
  return { ...rest, signature: "", signatureOn: true };
}

export function pickHistory(raw: unknown): HistoryEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(0, HISTORY_CAP)
    .map((e) => {
      const entry = (e ?? {}) as Record<string, unknown>;
      const doc = pickDoc(entry.doc);
      const profile = withoutSignature(pickProfile(entry.profile) ?? DEFAULT_PROFILE);
      if (!doc) return null;
      return {
        id: typeof entry.id === "string" ? entry.id.slice(0, 64) : uid(),
        savedAt: typeof entry.savedAt === "string" ? entry.savedAt.slice(0, 40) : new Date().toISOString(),
        doc,
        profile,
      } satisfies HistoryEntry;
    })
    .filter((e): e is HistoryEntry => e !== null);
}

export function pickCounter(raw: unknown, fallback = 0): number {
  return typeof raw === "number" && Number.isFinite(raw) && raw >= 0
    ? Math.floor(raw)
    : fallback;
}

export function pickPin(raw: unknown): string | null {
  return typeof raw === "string" && /^\d{4}$/.test(raw) ? raw : null;
}
