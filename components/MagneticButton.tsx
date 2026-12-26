"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

export interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Maximum pull distance in pixels toward the cursor (default 6). */
  strength?: number;
  disabled?: boolean;
}

const MAGNET_SPRING = { stiffness: 360, damping: 24, mass: 0.45 } as const;

/**
 * Subtle magnetic cursor pull for primary CTAs.
 * Active strictly on fine-pointer desktop devices (`hover: hover` and
 * `pointer: fine`) and disabled on touch / reduced-motion environments.
 */
export function MagneticButton({
  children,
  className = "inline-flex",
  style,
  strength = 6,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNET_SPRING);
  const y = useSpring(rawY, MAGNET_SPRING);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const enabled = finePointer && !prefersReducedMotion && !disabled;

  useEffect(() => {
    if (!enabled) {
      rawX.set(0);
      rawY.set(0);
    }
  }, [enabled, rawX, rawY]);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const mag = Math.hypot(relX, relY);
    const scale = mag > 1 ? 1 / mag : 1;

    rawX.set(relX * scale * strength);
    rawY.set(relY * scale * strength);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        ...style,
        x,
        y,
        willChange: enabled ? "transform" : undefined,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
    >
      {children}
    </motion.div>
  );
}
