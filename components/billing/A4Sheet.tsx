import type { CSSProperties } from "react";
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

const NAVY = "#0A0F1C";
const TEAL = "#0D9488";
const INK = "#111827";
const MUT = "#4B5563";
const FAINT = "#6B7280";
const LINE = "#E5E7EB";
const STRIPE = "#F3F4F6";

export function A4Sheet({ doc, profile }: A4SheetProps) {
  const totals = computeTotals(doc);
  const terms = docTerms(doc, totals);
  const isBill = doc.mode === "BILL_OF_SUPPLY";
  const hasBank =
    profile.bankName.trim() !== "" || profile.accountNumber.trim() !== "";
  const hasReg =
    profile.pan.trim() !== "" || profile.udyam.trim() !== "";

  const cellBase: CSSProperties = {
    padding: "5px 8px",
    borderBottom: `1px solid ${LINE}`,
    verticalAlign: "top",
  };
  const monoNum: CSSProperties = {
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: '"tnum" 1',
  };

  return (
    <div
      className="a4-sheet"
      style={{
        width: `${A4_W}mm`,
        minHeight: 0,
        height: "100%",
        background: "#FFFFFF",
        color: INK,
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        fontSize: 10,
        lineHeight: 1.45,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Masthead */}
      <div style={{ background: NAVY, position: "relative" }}>
        <div style={{ height: 3, background: TEAL }} />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 16,
            padding: "14px 18px 16px",
            color: "#FFFFFF",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: "#FFFFFF",
              }}
            >
              {profile.brandName}
            </div>
            <div
              style={{
                fontSize: 9.5,
                color: "#94A3B8",
                letterSpacing: "0.04em",
                marginTop: 2,
              }}
            >
              {profile.subBrand}
            </div>
            <div
              style={{
                fontSize: 9,
                color: "#94A3B8",
                marginTop: 8,
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              {profile.website.trim() !== "" && <span>{profile.website}</span>}
              {profile.phone.trim() !== "" && <span>{profile.phone}</span>}
              {profile.city.trim() !== "" && <span>{profile.city}</span>}
              {profile.fullAddress.trim() !== "" && (
                <span style={{ maxWidth: 220, overflowWrap: "anywhere" }}>
                  {profile.fullAddress}
                </span>
              )}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                display: "inline-block",
                border: `1.5px solid ${TEAL}`,
                color: TEAL,
                fontSize: 10.5,
                fontWeight: 800,
                letterSpacing: "0.08em",
                padding: "4px 10px",
              }}
            >
              {isBill ? "BILL OF SUPPLY" : "QUOTATION"}
            </div>
            <div style={{ fontSize: 9, color: "#CBD5E1", marginTop: 8 }}>
              Doc No: <span style={{ ...monoNum, fontWeight: 600 }}>{doc.docNo || "—"}</span>
            </div>
            <div style={{ fontSize: 9, color: "#CBD5E1" }}>
              Date: <span style={{ ...monoNum, fontWeight: 600 }}>{safeDateLabel(doc.date)}</span>
            </div>
            {!isBill && doc.validUntil !== "" && (
              <div style={{ fontSize: 9, color: "#CBD5E1" }}>
                Valid Until: <span style={{ ...monoNum, fontWeight: 600 }}>{safeDateLabel(doc.validUntil)}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div style={{ padding: "14px 18px", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Client card */}
        <div style={{ display: "flex", gap: 14 }}>
          <div
            style={{
              width: "46%",
              border: `1px solid ${LINE}`,
              background: STRIPE,
              borderRadius: 3,
              padding: "9px 11px",
            }}
          >
            <div
              style={{
                fontSize: 8.5,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: FAINT,
                marginBottom: 4,
              }}
            >
              {isBill ? "SUPPLIED TO" : "PREPARED FOR"}
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: INK }}>
              {doc.clientName.trim() === "" ? "—" : doc.clientName}
            </div>
            <div style={{ fontSize: 9, color: MUT, marginTop: 2 }}>
              {doc.contactPerson.trim() !== "" ? `${doc.contactPerson}, ` : ""}
              {doc.clientPhone.trim() !== "" ? doc.clientPhone : ""}
            </div>
            {doc.clientAddress.trim() !== "" && (
              <div style={{ fontSize: 9, color: MUT, marginTop: 2, overflowWrap: "anywhere" }}>
                {doc.clientAddress}
              </div>
            )}
          </div>
          <div style={{ flex: 1, fontSize: 9, color: MUT, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            {hasReg ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {profile.pan.trim() !== "" && (
                  <span>
                    PAN: <span style={monoNum}>{profile.pan}</span>
                  </span>
                )}
                {profile.udyam.trim() !== "" && (
                  <span>
                    Udyam (MSME): <span style={monoNum}>{profile.udyam}</span>
                  </span>
                )}
              </div>
            ) : null}
          </div>
        </div>

        {/* Line items */}
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: 14,
            fontSize: 9.5,
          }}
        >
          <thead>
            <tr style={{ background: NAVY, color: "#FFFFFF" }}>
              <th style={{ ...cellBase, textAlign: "left", fontWeight: 700, borderBottom: "none" }}>
                # &amp; Description
              </th>
              <th style={{ ...cellBase, textAlign: "center", width: 34, borderBottom: "none" }}>Qty</th>
              <th style={{ ...cellBase, textAlign: "right", width: 56, borderBottom: "none" }}>Unit ₹</th>
              <th style={{ ...cellBase, textAlign: "right", width: 70, borderBottom: "none" }}>Amount ₹</th>
            </tr>
          </thead>
          <tbody>
            {doc.items.map((it, i) => (
              <tr key={it.id} style={{ background: i % 2 === 1 ? STRIPE : "transparent" }}>
                <td style={cellBase}>
                  <span style={{ fontWeight: 600, color: INK }}>{it.name.trim() === "" ? "—" : it.name}</span>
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

        {/* Totals + terms */}
        <div style={{ display: "flex", gap: 14, marginTop: 12 }}>
          <div style={{ width: "52%", display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 8.5, color: FAINT, fontWeight: 600, letterSpacing: "0.08em" }}>
              TERMS &amp; CONDITIONS
            </div>
            <ol style={{ margin: 0, padding: "0 0 0 14px", fontSize: 8.5, color: MUT }}>
              {terms.map((t, i) => (
                <li key={i} style={{ margin: "0 0 3px" }}>
                  {t}
                </li>
              ))}
            </ol>
            <div style={{ fontSize: 8.5, color: MUT }}>
              GST Not Applicable — Unregistered Service Provider under Sec. 22 of CGST Act, 2017.
            </div>
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, padding: "3px 0", color: MUT }}>
                <span>Subtotal</span>
                <span style={monoNum}>{formatINR(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, padding: "3px 0", color: MUT }}>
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
                  padding: "6px 0",
                  borderTop: `1.5px solid ${INK}`,
                  marginTop: 2,
                }}
              >
                <span>TOTAL DUE</span>
                <span style={monoNum}>{formatINR(totals.total)}</span>
              </div>
              {isBill ? (
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, padding: "3px 0", color: MUT }}>
                    <span>Amount Received</span>
                    <span style={monoNum}>{formatINR(totals.received)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, fontWeight: 700, color: INK, padding: "3px 0" }}>
                    <span>Balance Due</span>
                    <span style={monoNum}>{formatINR(totals.balance)}</span>
                  </div>
                </div>
              ) : (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, padding: "3px 0", color: MUT }}>
                  <span>Advance Payable ({doc.advancePct}%)</span>
                  <span style={{ ...monoNum, fontWeight: 700, color: INK }}>{formatINR(totals.advance)}</span>
                </div>
              )}
            </div>

            {/* Payment block — only when at least one field is set */}
            {(hasBank || profile.upiId.trim() !== "") && (
              <div
                style={{
                  marginTop: 10,
                  border: `1px solid ${LINE}`,
                  borderRadius: 3,
                  background: STRIPE,
                  padding: "8px 10px",
                }}
              >
                <div style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: "0.1em", color: FAINT, marginBottom: 4 }}>
                  PAYMENT DETAILS
                </div>
                {profile.upiId.trim() !== "" && (
                  <div style={{ fontSize: 9, color: INK }}>
                    UPI: <span style={{ ...monoNum, fontWeight: 600 }}>{profile.upiId}</span>
                  </div>
                )}
                {hasBank && (
                  <div style={{ fontSize: 9, color: MUT, marginTop: 2, overflowWrap: "anywhere" }}>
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
        </div>

        {doc.notes.trim() !== "" && (
          <div style={{ fontSize: 8.5, color: MUT, marginTop: 10, borderLeft: `2px solid ${TEAL}`, paddingLeft: 8 }}>
            Notes: {doc.notes}
          </div>
        )}

        {/* Signatory */}
        <div
          style={{
            marginTop: "auto",
            paddingTop: 18,
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <div style={{ textAlign: "center", width: 190 }}>
            <div style={{ fontSize: 9, fontWeight: 600, color: MUT, marginBottom: 24 }}>
              For {profile.signatory}
            </div>
            <div style={{ borderTop: `1px solid ${INK}`, paddingBottom: 3, fontSize: 9, color: INK, fontWeight: 600 }}>
              Authorized Signatory
            </div>
            <div style={{ fontSize: 8.5, color: FAINT, marginTop: 4 }}>
              Name &amp; Signature
            </div>
          </div>
        </div>

        {/* Footer strip */}
        <div
          style={{
            marginTop: 14,
            borderTop: `1px solid ${LINE}`,
            paddingTop: 6,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 8,
            color: FAINT,
          }}
        >
          <span>{profile.brandName} — {profile.subBrand}</span>
          <span style={monoNum}>
            {doc.docNo || "—"} · {safeDateLabel(doc.date)}
          </span>
        </div>
      </div>
    </div>
  );
}
