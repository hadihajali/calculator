"use client";

import { CheckIcon, CopyIcon } from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { prettyExpression } from "@/lib/calculator";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "./animated-number";

export function Display({
  expression,
  livePreview,
  error,
  justEvaluated,
}: {
  expression: string;
  livePreview: string | null;
  error: string | null;
  justEvaluated: boolean;
}) {
  const display = expression || "0";
  const pretty = prettyExpression(display);
  const showPreview =
    !justEvaluated && livePreview !== null && livePreview !== expression;

  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [scale, setScale] = useState(1);

  // biome-ignore lint/correctness/useExhaustiveDependencies: pretty changes whenever expression does
  useLayoutEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;
    if (!container || !text) return;
    const cw = container.clientWidth;
    const tw = text.scrollWidth;
    if (tw <= cw) {
      setScale(1);
      return;
    }
    setScale(Math.max(0.5, cw / tw));
  }, [pretty]);

  const onCopy = async () => {
    if (!expression) return;
    try {
      await navigator.clipboard.writeText(expression);
      setCopied(true);
    } catch {}
  };

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <div
      className={cn(
        "relative flex flex-col gap-2 rounded-none border-1 border-foreground/10 bg-background/70 p-4 dark:bg-background/50",
      )}
    >
      <div className="flex h-4 items-center justify-between text-[0.7rem] text-muted-foreground">
        <AnimatePresence mode="wait">
          {error ? (
            <motion.span
              key="error"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              className="text-destructive"
            >
              {error}
            </motion.span>
          ) : justEvaluated ? (
            <motion.span
              key="eq"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              =
            </motion.span>
          ) : (
            <motion.span
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              type or click to compute
            </motion.span>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30"
          disabled={!expression}
          aria-label="Copy"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="check"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                className="inline-flex items-center gap-1"
              >
                <CheckIcon /> copied
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                className="inline-flex items-center gap-1"
              >
                <CopyIcon /> copy
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      <div
        ref={containerRef}
        className="relative flex h-16 items-center justify-end overflow-hidden md:h-20"
      >
        <motion.span
          ref={textRef}
          key={justEvaluated ? `eq-${expression}` : "expr"}
          initial={justEvaluated ? { y: 18, opacity: 0 } : false}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 380,
            damping: 28,
          }}
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "right center",
            willChange: justEvaluated ? "transform, opacity" : "auto",
          }}
          className={cn(
            "font-heading text-right text-4xl tracking-tight tabular-nums md:text-5xl",
            error && "text-destructive",
          )}
        >
          {justEvaluated ? <AnimatedNumber value={expression} /> : pretty}
        </motion.span>
      </div>

      <div className="flex h-5 items-center justify-end text-sm text-muted-foreground tabular-nums">
        <AnimatePresence mode="wait">
          {showPreview ? (
            <motion.span
              key={livePreview}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              className="font-mono"
            >
              ={livePreview}
            </motion.span>
          ) : (
            <motion.span
              key="space"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0 }}
            >
              &nbsp;
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
