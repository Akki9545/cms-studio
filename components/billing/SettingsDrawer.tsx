"use client";

import { useState } from "react";
import { Check, KeyRound, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { SignaturePanel } from "./SignaturePanel";
import {
  StudioProfile,
  DEFAULT_PROFILE,
  pickProfile,
  readJSON,
  removeKey,
  STORAGE_KEYS,
  writeJSON,
} from "./types";

interface SettingsDrawerProps {
  open: boolean;
  onClose: () => void;
  profile: StudioProfile;
  onProfileChange: (p: StudioProfile) => void;
}

/* Signature / signatureOn are managed by SignaturePanel, not the field grid. */
type FieldKey = Exclude<keyof StudioProfile, "signature" | "signatureOn">;

const GROUPS: Array<{
  title: string;
  hint: string;
  keys: FieldKey[];
  label: Record<FieldKey, string>;
  ph: Record<FieldKey, string>;
}> = [
  {
    title: "Brand Header",
    hint: "Printed on every sheet",
    keys: ["brandName", "subBrand", "website", "phone", "city", "fullAddress"],
    label: {
      brandName: "Brand Name",
      subBrand: "Sub-brand",
      website: "Website",
      phone: "Phone",
      city: "City",
      fullAddress: "Full Address",
      pan: "",
      udyam: "",
      bankHolder: "",
      bankName: "",
      accountNumber: "",
      ifsc: "",
      upiId: "",
      signatory: "",
    },
    ph: {
      brandName: "SOFTWARE PRO",
      subBrand: "by Climbing Management Services",
      website: "softwarepro.online",
      phone: "+91 95452 54085",
      city: "Nagpur, Maharashtra",
      fullAddress: "Street, area, city - PIN",
      pan: "",
      udyam: "",
      bankHolder: "",
      bankName: "",
      accountNumber: "",
      ifsc: "",
      upiId: "",
      signatory: "",
    },
  },
  {
    title: "Registrations & Bank",
    hint: "Optional - hidden on the PDF when blank",
    keys: ["pan", "udyam", "bankHolder", "bankName", "accountNumber", "ifsc"],
    label: {
      pan: "PAN Number",
      udyam: "Udyam MSME Reg. No.",
      bankHolder: "Account Holder Name",
      bankName: "Bank Name",
      accountNumber: "Account Number",
      ifsc: "IFSC Code",
      brandName: "",
      subBrand: "",
      website: "",
      phone: "",
      city: "",
      fullAddress: "",
      upiId: "",
      signatory: "",
    },
    ph: {
      pan: "ABCDE1234F",
      udyam: "UDYAM-XX000XXXXXX",
      bankHolder: "Full legal name",
      bankName: "Bank",
      accountNumber: "0000 0000 0000",
      ifsc: "IFSC0000",
      brandName: "",
      subBrand: "",
      website: "",
      phone: "",
      city: "",
      fullAddress: "",
      upiId: "",
      signatory: "",
    },
  },
  {
    title: "Payment & Signature",
    hint: "UPI shown when set; signatory line prints on every sheet",
    keys: ["upiId", "signatory"],
    label: {
      upiId: "UPI ID",
      signatory: "Authorized Signatory",
      brandName: "",
      subBrand: "",
      website: "",
      phone: "",
      city: "",
      fullAddress: "",
      pan: "",
      udyam: "",
      bankHolder: "",
      bankName: "",
      accountNumber: "",
      ifsc: "",
    },
    ph: {
      upiId: "name@upi",
      signatory: "Climbing Management Services",
      brandName: "",
      subBrand: "",
      website: "",
      phone: "",
      city: "",
      fullAddress: "",
      pan: "",
      udyam: "",
      bankHolder: "",
      bankName: "",
      accountNumber: "",
      ifsc: "",
    },
  },
];

const inputCls =
  "w-full rounded-[9px] border border-[var(--border)] bg-[var(--card-2)] px-2.5 py-2 text-[12px] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--ring)] focus:outline-none transition-colors";

export function SettingsDrawer({
  open,
  onClose,
  profile,
  onProfileChange,
}: SettingsDrawerProps) {
  const [newPin, setNewPin] = useState("");
  const [pinMsg, setPinMsg] = useState("");

  if (!open) return null;

  const setField = (k: FieldKey, v: string) =>
    onProfileChange({ ...profile, [k]: v.slice(0, 200) });

  const resetProfile = () => {
    onProfileChange({ ...DEFAULT_PROFILE });
    writeJSON(STORAGE_KEYS.profile, DEFAULT_PROFILE);
  };

  const saveNewPin = () => {
    if (/^\d{4}$/.test(newPin)) {
      writeJSON(STORAGE_KEYS.pin, newPin);
      setPinMsg("PIN updated on this device.");
    } else {
      setPinMsg("Enter exactly 4 digits.");
    }
    setNewPin("");
  };

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Studio settings">
      <button
        type="button"
        aria-label="Close settings"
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
              Studio Profile Settings
            </div>
            <div className="text-[10.5px] text-[var(--text-muted)]">
              Saved to this browser only - never to the repository.
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings drawer"
            className="grid h-8 w-8 place-items-center rounded-[9px] border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            <X size={14} />
          </button>
        </div>

        <div className="flex flex-col gap-4 p-4">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <div className="mb-2 flex items-baseline gap-2">
                <div className="text-[12px] font-bold" style={{ color: "var(--text)" }}>
                  {g.title}
                </div>
                <div className="text-[10px] text-[var(--text-muted)]">{g.hint}</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {g.keys.map((k) => (
                  <label key={k} className="flex flex-col gap-1">
                    <span className="text-[10px] font-semibold text-[var(--text-muted)]">
                      {g.label[k]}
                    </span>
                    <input
                      value={profile[k]}
                      onChange={(e) => setField(k, e.target.value)}
                      placeholder={g.ph[k]}
                      className={cn(inputCls, k === "upiId" || k === "phone" ? "font-mono tabular text-[11px]" : undefined, g.keys.length % 2 === 1 && k === g.keys[g.keys.length - 1] ? "col-span-2" : undefined)}
                      type="text"
                    />
                  </label>
                ))}
              </div>
            </div>
          ))}

          {/* PIN management */}
          <div className="rounded-[12px] border border-[var(--border)] bg-[var(--card-2)] p-3">
            <div className="mb-2 flex items-center gap-2">
              <KeyRound size={13} style={{ color: "var(--accent-bright)" }} />
              <span className="text-[12px] font-bold" style={{ color: "var(--text)" }}>
                Studio PIN
              </span>
            </div>
            <div className="flex gap-2">
              <input
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
                placeholder="New 4-digit PIN"
                inputMode="numeric"
                aria-label="New studio PIN"
                className={cn(inputCls, "font-mono tabular tracking-[0.3em]")}
              />
              <button
                type="button"
                onClick={saveNewPin}
                className="shrink-0 rounded-[9px] bg-[var(--accent)] px-3 text-[11.5px] font-bold text-[var(--accent-text)] transition-opacity hover:opacity-90"
              >
                Set
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="text-[10.5px] text-[var(--text-muted)]">
                {pinMsg === "" ? "Stored in localStorage, this device only." : pinMsg}
              </span>
              <button
                type="button"
                onClick={() => removeKey(STORAGE_KEYS.stayUnlocked)}
                className="text-[10.5px] font-semibold text-[var(--text-muted)] underline transition-colors hover:text-[var(--text)]"
              >
                Clear stay-unlocked flag
              </button>
            </div>
          </div>

          <SignaturePanel profile={profile} onProfileChange={onProfileChange} />

          <button
            type="button"
            onClick={resetProfile}
            className="flex items-center justify-center gap-2 rounded-[10px] border border-[var(--border)] py-2.5 text-[11.5px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            Reset to defaults
          </button>
          <div className="flex items-center justify-center gap-1.5 pb-2 text-[10.5px] text-[var(--text-muted)]">
            <Check size={11} />
            Changes apply to the sheet instantly and are kept on this device.
          </div>
        </div>
      </aside>
    </div>
  );
}

/** Hydrate the profile from localStorage, falling back to brand defaults. */
export function loadProfile(): StudioProfile {
  const raw = readJSON<unknown>(STORAGE_KEYS.profile);
  return pickProfile(raw) ?? { ...DEFAULT_PROFILE };
}
