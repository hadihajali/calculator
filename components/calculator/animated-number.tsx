"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useEffect } from "react";

const formatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 12,
});

function format(n: number): string {
  if (!Number.isFinite(n)) return n > 0 ? "∞" : "-∞";
  if (Math.abs(n) >= 1e15 || (n !== 0 && Math.abs(n) < 1e-9)) {
    return n.toExponential(6).replace(/\.?0+e/, "e");
  }
  return formatter.format(n);
}

export function AnimatedNumber({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const numeric = Number(value);
  const isNumber = Number.isFinite(numeric) && !value.includes("e");
  const reduced = useReducedMotion();

  const motionVal = useMotionValue(isNumber ? numeric : 0);
  const display = useTransform(motionVal, (v) => format(v));

  useEffect(() => {
    if (!isNumber) return;
    if (reduced) {
      motionVal.set(numeric);
      return;
    }
    const controls = animate(motionVal, numeric, {
      duration: 0.4,
      ease: [0.32, 0.72, 0, 1],
    });
    return () => controls.stop();
  }, [numeric, isNumber, motionVal, reduced]);

  if (!isNumber) {
    return <span className={className}>{value}</span>;
  }

  return <motion.span className={className}>{display}</motion.span>;
}
