"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { KeyRound, Lock, ShieldCheck, Unlock } from "lucide-react";

import {
  DEFAULT_PIN,
  pickPin,
  readJSON,
  STORAGE_KEYS,
  writeJSON,
} from "./types";

interface PinGateProps {
  onUnlocked: () => void;
}

type Phase = "enter" | "set";

export function PinGate({ onUnlocked }: PinGateProps) {
  const [phase, setPhase] = useState<Phase>("enter");
  const [currentPin, setCurrentPin] = useState<string | null>(null);
  const [stayUnlocked, setStayUnlocked] = useState(false);
  const [digits, setDigits] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [error, setError] = useState("");
  const [sessionUnlocked, setSessionUnlocked] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const firstRun = useRef(true);

  useEffect(() => {
    if (!firstRun.current) return;
    firstRun.current = false;
    const stored = readJSON<unknown>(STORAGE_KEYS.pin);
    const pin = pickPin(stored);
    setCurrentPin(pin ?? DEFAULT_PIN);
    // Auto-unlock when "Stay unlocked" flag is present for this device.
    const stay = readJSON<boolean>(STORAGE_KEYS.stayUnlocked);
    if (stay === true) {
      setSessionUnlocked(true);
      onUnlocked();
    }
    inputRef.current?.focus();
  }, [onUnlocked]);

  const tryUnlock = useCallback(
    (pin: string) => {
      if (pin === currentPin) {
        setSessionUnlocked(true);
        if (stayUnlocked) {
          writeJSON(STORAGE_KEYS.stayUnlocked, true);
        }
        onUnlocked();
      } else {
        setError("Incorrect studio PIN. Try again.");
        setDigits("");
      }
    },
    [currentPin, stayUnlocked, onUnlocked],
  );

  const onDigitInput = (v: string) => {
    const clean = v.replace(/\D/g, "").slice(0, 4);
    setDigits(clean);
    setError("");
    if (clean.length === 4 && phase === "enter") {
      tryUnlock(clean);
    }
  };

  const saveNewPin = () => {
    if (newPin.length !== 4 || newPin !== confirmPin) {
      setError(
        newPin !== confirmPin ? "PINs do not match." : "Enter a 4-digit PIN.",
      );
      return;
    }
    writeJSON(STORAGE_KEYS.pin, newPin);
    writeJSON(STORAGE_KEYS.stayUnlocked, stayUnlocked);
    setCurrentPin(newPin);
    setSessionUnlocked(true);
    onUnlocked();
  };

  if (sessionUnlocked) return null;

  return (
    <div className="flex min-h-[calc(100dvh-220px)] items-center justify-center p-5">
      <div
        className="w-full max-w-[360px] rounded-[16px] border border-[var(--border)] bg-[var(--card)]"
        style={{
          padding: 24,
          boxShadow: "var(--shadow)",
        }}
      >
        <div className="mb-4 flex items-center gap-3">
          <div
            className="grid h-10 w-10 place-items-center rounded-[12px] bg-[var(--accent)]"
          >
            <ShieldCheck size={18} className="text-[var(--accent-text)]" />
          </div>
          <div>
            <div className="font-display text-[15px] font-bold" style={{ color: "var(--text)" }}>
              Studio Access Gate
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">
              Internal billing tools are PIN-protected.
            </div>
          </div>
        </div>

        {phase === "enter" ? (
          <div>
            <input
              ref={inputRef}
              value={digits}
              onChange={(e) => onDigitInput(e.target.value)}
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={4}
              aria-label="Enter 4-digit studio PIN"
              className="w-full rounded-[10px] border border-[var(--border)] bg-[var(--card-2)] px-3 py-3 text-center font-mono tabular text-[20px] tracking-[0.5em] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--ring)] focus:outline-none"
              placeholder="••••"
            />
            {error !== "" && (
              <div className="mt-2 text-center text-[11px]" style={{ color: "var(--destructive)" }}>
                {error}
              </div>
            )}
            <label className="mt-3 flex cursor-pointer items-center gap-2 text-[11px] text-[var(--text-muted)]">
              <input
                type="checkbox"
                checked={stayUnlocked}
                onChange={(e) => setStayUnlocked(e.target.checked)}
                className="h-3.5 w-3.5 accent-[var(--accent)]"
              />
              Stay unlocked on this device
            </label>

            <button
              type="button"
              onClick={() => {
                setPhase("set");
                setDigits("");
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-[11px] border border-[var(--border)] py-2.5 text-[12px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              <KeyRound size={13} />
              Change or set studio PIN
            </button>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-2 gap-2">
              <input
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
                inputMode="numeric"
                maxLength={4}
                placeholder="New 4-digit PIN"
                aria-label="New 4-digit PIN"
                className="rounded-[10px] border border-[var(--border)] bg-[var(--card-2)] px-3 py-2.5 text-center font-mono tabular text-[16px] tracking-[0.3em] text-[var(--text)] placeholder:font-sans placeholder:tracking-normal placeholder:text-[var(--text-muted)] focus:border-[var(--ring)] focus:outline-none"
              />
              <input
                value={confirmPin}
                onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
                inputMode="numeric"
                maxLength={4}
                placeholder="Confirm PIN"
                aria-label="Confirm new 4-digit PIN"
                className="rounded-[10px] border border-[var(--border)] bg-[var(--card-2)] px-3 py-2.5 text-center font-mono tabular text-[16px] tracking-[0.3em] text-[var(--text)] placeholder:font-sans placeholder:tracking-normal placeholder:text-[var(--text-muted)] focus:border-[var(--ring)] focus:outline-none"
              />
            </div>
            {error !== "" && (
              <div className="mt-2 text-[11px]" style={{ color: "var(--destructive)" }}>
                {error}
              </div>
            )}
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={saveNewPin}
                className="flex flex-1 items-center justify-center gap-2 rounded-[11px] bg-[var(--accent)] py-2.5 text-[12px] font-bold text-[var(--accent-text)] transition-opacity hover:opacity-90"
              >
                <Lock size={13} />
                Save PIN
              </button>
              <button
                type="button"
                onClick={() => {
                  setPhase("enter");
                  setError("");
                  setNewPin("");
                  setConfirmPin("");
                }}
                className="flex items-center justify-center gap-2 rounded-[11px] border border-[var(--border)] px-4 py-2.5 text-[12px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
              >
                <Unlock size={13} />
                Back
              </button>
            </div>
            <p className="mt-3 text-[10.5px] text-[var(--text-muted)]">
              The PIN is stored only in this browser (localStorage) - it never
              leaves the device. Default: 9545.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
