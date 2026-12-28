import type { CSSProperties } from "react";
import Image from "next/image";
import {
  BillingDoc,
  StudioProfile,
  computeTotals,
  docTerms,
  formatINR,
  safeDateLabel,
} from "./types";

interface A4SheetProps {
  doc: BillingDoc;
  profile: StudioProfile;
}

const A4_W = 210;

/* ------------------------------------------------------------------ */
/* Executive palette — crisp, white, printer-friendly (slate/teal)     */
/* ------------------------------------------------------------------ */
const INK = "#0F172A"; // slate-900 — wordmark & rule lines
const BODY = "#111827"; // gray-900 — body text
const MUT = "#475569"; // slate-600 — secondary text
const SOFT = "#64748B"; // slate-500 — eyebrows / sub-brand
const FAINT = "#94A3B8"; // slate-400 — footer strip
const LINE = "#E2E8F0"; // slate-200 — hairline dividers
const TINT = "#F8FAFC"; // slate-50 — soft cards
const THEAD_BG = "#F1F5F9"; // slate-100 — table header
const THEAD_FG = "#334155"; // slate-700 — table header text

const PILL = {
  QUOTATION: { bg: "#F0FDFA", fg: "#0F766E", border: "#CCFBF1" }, // teal-50/700/200
  BILL_OF_SUPPLY: { bg: "#EEF2FF", fg: "#4338CA", border: "#C7D2FE" }, // indigo-50/700/200
} as const;

/* sky-500 -> teal-500 -> indigo-600 */
const ACCENT_BAR =
  "linear-gradient(90deg, #0EA5E9 0%, #14B8A6 50%, #4F46E5 100%)";

export function A4Sheet({ doc, profile }: A4SheetProps) {
  const totals = computeTotals(doc);
  const terms = docTerms(doc, totals);
  const isBill = doc.mode === "BILL_OF_SUPPLY";
  const pill = PILL[doc.mode];
  const hasBank =
    profile.bankName.trim() !== "" || profile.accountNumber.trim() !== "";
  const hasUpi = profile.upiId.trim() !== "";
  const hasReg = profile.pan.trim() !== "" || profile.udyam.trim() !== "";

  const monoNum: CSSProperties = {
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: '"tnum" 1',
  };

  /* Fully blank rows (no name, no description, ₹0) must never print. */
  const visibleItems = doc.items.filter(
    (it) =>
      !(it.name.trim() === "" && it.description.trim() === "" && it.price === 0),
  );

  /* Client contact line, trimmed parts joined with ", " —
     "Dr. Sharma, 7820909193", never "Dr. Sharma , 7820909193". */
  const clientContact = [doc.contactPerson, doc.clientPhone]
    .map((s) => s.trim())
    .filter((s) => s !== "")
    .join(", ");

  const contactMeta = [profile.website, profile.phone, profile.city]
    .map((s) => s.trim())
    .filter((s) => s !== "");

  const cellBase: CSSProperties = {
    padding: "5px 8px",
    borderBottom: `1px solid ${LINE}`,
    verticalAlign: "top",
  };
  const thBase: CSSProperties = {
    padding: "6px 8px",
    background: THEAD_BG,
    color: THEAD_FG,
    fontSize: 8.5,
    fontWeight: 700,
    letterSpacing: "0.05em",
    borderTop: `1px solid ${LINE}`,
    borderBottom: `1px solid ${LINE}`,
  };

  return (
    <div
      className="a4-sheet"
      style={{
        width: `${A4_W}mm`,
        minHeight: "297mm",
        height: "100%",
        background: "#FFFFFF",
        color: BODY,
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        fontSize: 10,
        lineHeight: 1.45,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Slim accent bar — full-bleed on the white sheet */}
      <div style={{ height: 6, background: ACCENT_BAR, flexShrink: 0 }} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "14mm" }}>
        {/* Letterhead */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 16,
            borderBottom: `1px solid ${LINE}`,
            paddingBottom: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* SP monogram (trimmed 512px crop of the canonical 1024px
                lockup) on a crisp #0A0F1C brand tile — the white and
                cyan/silver elements of the mark stay legible on the
                white sheet and print reliably. */}
            <div
              style={{
                width: 48,
                height: 48,
                flexShrink: 0,
                borderRadius: 12,
                background: "#0A0F1C",
                border: "1px solid rgba(30, 41, 59, 0.4)",
                boxShadow: "0 1px 2px rgba(15, 23, 42, 0.12)",
                padding: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                printColorAdjust: "exact",
                WebkitPrintColorAdjust: "exact",
              }}
            >
              <Image
                src="/logo-mark-mono.png"
                alt="Software Pro logo mark"
                width={32}
                height={32}
                priority
                style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
              />
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: "-0.01em", lineHeight: 1.15, color: INK }}>
                {profile.brandName}
              </div>
              <div style={{ fontSize: 9, color: SOFT, marginTop: 1 }}>{profile.subBrand}</div>
              {contactMeta.length > 0 && (
                <div style={{ fontSize: 8.5, color: MUT, marginTop: 4 }}>
                  {contactMeta.join("  •  ")}
                  {profile.fullAddress.trim() !== "" && (
                    <div style={{ maxWidth: 240, overflowWrap: "anywhere" }}>
                      {profile.fullAddress}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 7, flexShrink: 0 }}>
            <div
              style={{
                borderRadius: 999,
                border: `1px solid ${pill.border}`,
                background: pill.bg,
                color: pill.fg,
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: "0.08em",
                padding: "3px 11px",
              }}
            >
              {isBill ? "BILL OF SUPPLY" : "QUOTATION"}
            </div>
            <div style={{ fontSize: 9, color: MUT, display: "flex", flexDirection: "column", gap: 2, textAlign: "right" }}>
              <span>
                Doc No.{" "}
                <span style={{ ...monoNum, fontWeight: 700, color: INK }}>
                  {doc.docNo || "—"}
                </span>
              </span>
              <span>
                Date{" "}
                <span style={{ ...monoNum, fontWeight: 700, color: INK }}>{safeDateLabel(doc.date)}</span>
              </span>
              {!isBill && doc.validUntil !== "" && (
                <span>
                  Valid Until{" "}
                  <span style={{ ...monoNum, fontWeight: 700, color: INK }}>{safeDateLabel(doc.validUntil)}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Prepared For + Project/Validity card */}
        <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
          <div
            style={{
              width: "54%",
              border: `1px solid ${LINE}`,
              background: TINT,
              borderRadius: 4,
              padding: "8px 10px",
            }}
          >
            <div style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: "0.1em", color: FAINT, marginBottom: 3 }}>
              {isBill ? "SUPPLIED TO" : "PREPARED FOR"}
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: INK }}>
              {doc.clientName.trim() === "" ? "—" : doc.clientName}
            </div>
            {clientContact !== "" && (
              <div style={{ fontSize: 9, color: MUT, marginTop: 2 }}>{clientContact}</div>
            )}
            {doc.clientAddress.trim() !== "" && (
              <div style={{ fontSize: 9, color: MUT, marginTop: 2, overflowWrap: "anywhere" }}>
                {doc.clientAddress}
              </div>
            )}
          </div>

          <div
            style={{
              flex: 1,
              border: `1px solid ${LINE}`,
              background: "#FFFFFF",
              borderRadius: 4,
              padding: "8px 10px",
            }}
          >
            <div style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: "0.1em", color: FAINT, marginBottom: 3 }}>
              {isBill ? "SETTLEMENT" : "PROJECT & VALIDITY"}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2, fontSize: 9, color: MUT }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{isBill ? "Amount Received" : "Valid Until"}</span>
                <span style={{ ...monoNum, fontWeight: 600, color: INK }}>
                  {isBill ? formatINR(totals.received) : safeDateLabel(doc.validUntil)}
                </span>
              </div>
              {isBill ? (
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Balance Due</span>
                  <span style={{ ...monoNum, fontWeight: 700, color: INK }}>{formatINR(totals.balance)}</span>
                </div>
              ) : (
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Advance ({doc.advancePct}%)</span>
                  <span style={{ ...monoNum, fontWeight: 600, color: INK }}>{formatINR(totals.advance)}</span>
                </div>
              )}
              {hasReg && (
                <>
                  {profile.pan.trim() !== "" && (
                    <div>
                      PAN: <span style={{ ...monoNum, fontWeight: 600 }}>{profile.pan}</span>
                    </div>
                  )}
                  {profile.udyam.trim() !== "" && (
                    <div>
                      Udyam (MSME): <span style={{ ...monoNum, fontWeight: 600 }}>{profile.udyam}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Middle — line items + financial summary (flex-1 pushes the footer down) */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: 14,
              fontSize: 9.5,
            }}
          >
            <thead>
              <tr>
                <th style={{ ...thBase, textAlign: "left" }}># &amp; Description</th>
                <th style={{ ...thBase, textAlign: "center", width: 32 }}>Qty</th>
                <th style={{ ...thBase, textAlign: "right", width: 58 }}>Unit ₹</th>
                <th style={{ ...thBase, textAlign: "right", width: 70 }}>Amount ₹</th>
              </tr>
            </thead>
            <tbody>
              {visibleItems.map((it, i) => (
                <tr key={it.id} style={{ background: i % 2 === 1 ? TINT : "transparent" }}>
                  <td style={cellBase}>
                    <span style={{ fontWeight: 600, color: INK }}>
                      {i + 1}. {it.name}
                    </span>
                    {it.description.trim() !== "" && (
                      <div style={{ fontSize: 8.5, color: MUT, marginTop: 1 }}>
                        {it.description}
                      </div>
                    )}
                  </td>
                  <td style={{ ...cellBase, ...monoNum, textAlign: "center" }}>{it.qty}</td>
                  <td style={{ ...cellBase, ...monoNum, textAlign: "right" }}>
                    {formatINR(it.price)}
                  </td>
                  <td style={{ ...cellBase, ...monoNum, textAlign: "right", fontWeight: 600 }}>
                    {formatINR(it.qty * it.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Financial summary card — right-aligned under the table */}
          <div
            style={{
              alignSelf: "flex-end",
              width: "47%",
              marginTop: 12,
              border: `1px solid ${LINE}`,
              background: TINT,
              borderRadius: 4,
              padding: "9px 11px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, padding: "2.5px 0", color: MUT }}>
              <span>Subtotal</span>
              <span style={monoNum}>{formatINR(totals.subtotal)}</span>
            </div>
            {totals.discount > 0 && (
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, padding: "2.5px 0", color: MUT }}>
                <span>Discount ({doc.discountType === "PERCENT" ? `${doc.discountValue}%` : "flat"})</span>
                <span style={monoNum}>−{formatINR(totals.discount)}</span>
              </div>
            )}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 12,
                fontWeight: 800,
                color: INK,
                padding: "6px 0 4px",
                borderTop: `1.5px solid ${INK}`,
                marginTop: 3,
              }}
            >
              <span>{isBill ? "GRAND TOTAL" : "TOTAL DUE"}</span>
              <span style={monoNum}>{formatINR(totals.total)}</span>
            </div>
            {isBill ? (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, padding: "2.5px 0", color: MUT }}>
                  <span>Amount Received</span>
                  <span style={monoNum}>{formatINR(totals.received)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, fontWeight: 700, color: INK, padding: "2.5px 0" }}>
                  <span>Balance Due</span>
                  <span style={monoNum}>{formatINR(totals.balance)}</span>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, padding: "2.5px 0", color: MUT }}>
                  <span>Advance Payable ({doc.advancePct}%)</span>
                  <span style={{ ...monoNum, fontWeight: 700, color: INK }}>{formatINR(totals.advance)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, padding: "2.5px 0", color: MUT }}>
                  <span>Balance on Delivery</span>
                  <span style={monoNum}>{formatINR(totals.balance)}</span>
                </div>
              </div>
            )}
          </div>

          {doc.notes.trim() !== "" && (
            <div style={{ fontSize: 8.5, color: MUT, marginTop: 10, borderLeft: "2px solid #14B8A6", paddingLeft: 8 }}>
              Notes: {doc.notes}
            </div>
          )}
        </div>

        {/* Bottom-docked footer block */}
        <div
          style={{
            marginTop: "auto",
            paddingTop: 14,
            borderTop: `1px solid ${LINE}`,
          }}
        >
          <div style={{ display: "flex", gap: 18 }}>
            <div style={{ width: "62%", display: "flex", flexDirection: "column", gap: 5 }}>
              <div style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: "0.08em", color: SOFT }}>
                TERMS &amp; CONDITIONS
              </div>
              <ol style={{ margin: 0, padding: "0 0 0 13px", fontSize: 8, color: MUT }}>
                {terms.map((t, i) => (
                  <li key={i} style={{ margin: "0 0 3px" }}>
                    {t}
                  </li>
                ))}
              </ol>
              <div style={{ fontSize: 8, color: MUT }}>
                GST Not Applicable — Unregistered Service Provider under Sec. 22 of CGST Act, 2017.
              </div>
              {(hasBank || hasUpi) && (
                <div style={{ marginTop: 2 }}>
                  <div style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: "0.08em", color: SOFT, marginBottom: 2 }}>
                    PAYMENT / BANK &amp; UPI
                  </div>
                  {hasUpi && (
                    <div style={{ fontSize: 9, color: INK }}>
                      UPI: <span style={{ ...monoNum, fontWeight: 600 }}>{profile.upiId}</span>
                    </div>
                  )}
                  {hasBank && (
                    <div style={{ fontSize: 8.5, color: MUT, overflowWrap: "anywhere" }}>
                      {profile.bankHolder.trim() !== "" && (
                        <div>Account Holder: {profile.bankHolder}</div>
                      )}
                      <div>
                        {[profile.bankName, profile.accountNumber, profile.ifsc]
                          .filter((v) => v.trim() !== "")
                          .join("  ·  ")}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
              <div style={{ textAlign: "center", width: 175 }}>
                {profile.signatory.trim() !== "" && (
                  <div style={{ fontSize: 9, fontWeight: 500, color: MUT, marginBottom: 26 }}>
                    For {profile.signatory.trim()}
                  </div>
                )}
                {/* Signature slot: reserved height keeps the layout stable
                    whether or not a signature is printed. When present,
                    mix-blend-multiply drops the white PNG background onto
                    the white sheet seamlessly. */}
                <div style={{ height: 44, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
                  {profile.signatureOn && profile.signature !== "" ? (
                    <img
                      src={profile.signature}
                      alt="Digital signature"
                      style={{
                        height: 44,
                        maxWidth: 150,
                        objectFit: "contain",
                        objectPosition: "center bottom",
                        display: "block",
                        mixBlendMode: "multiply",
                      }}
                    />
                  ) : null}
                </div>
                <div
                  style={{
                    borderTop: `1px solid ${MUT}`,
                    paddingTop: 4,
                    fontSize: 9,
                    color: INK,
                    fontWeight: 700,
                  }}
                >
                  Authorized Signatory
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 12,
              paddingTop: 6,
              borderTop: `1px solid ${LINE}`,
              display: "flex",
              justifyContent: "space-between",
              fontSize: 8,
              color: FAINT,
            }}
          >
            <span>
              {profile.brandName} — {profile.subBrand}
            </span>
            <span style={monoNum}>
              {doc.docNo || "—"} • {safeDateLabel(doc.date)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
