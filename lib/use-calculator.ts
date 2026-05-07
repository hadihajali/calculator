"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { type AngleMode, formatNumber, safeEvaluate } from "@/lib/calculator";

export type CalculatorMode = "standard" | "scientific";

export type HistoryEntry = {
  id: string;
  expression: string;
  result: string;
  at: number;
};

const HISTORY_KEY = "hadi-calc:history";
const MEMORY_KEY = "hadi-calc:memory";
const MODE_KEY = "hadi-calc:mode";
const ANGLE_KEY = "hadi-calc:angle";

function loadJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJSON(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function useCalculator() {
  const [expression, setExpression] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [memory, setMemory] = useState(0);
  const [mode, setMode] = useState<CalculatorMode>("standard");
  const [angle, setAngle] = useState<AngleMode>("rad");
  const [justEvaluated, setJustEvaluated] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setHistory(loadJSON<HistoryEntry[]>(HISTORY_KEY, []));
    setMemory(loadJSON<number>(MEMORY_KEY, 0));
    setMode(loadJSON<CalculatorMode>(MODE_KEY, "standard"));
    setAngle(loadJSON<AngleMode>(ANGLE_KEY, "rad"));
  }, []);

  useEffect(() => {
    saveJSON(HISTORY_KEY, history.slice(0, 50));
  }, [history]);
  useEffect(() => {
    saveJSON(MEMORY_KEY, memory);
  }, [memory]);
  useEffect(() => {
    saveJSON(MODE_KEY, mode);
  }, [mode]);
  useEffect(() => {
    saveJSON(ANGLE_KEY, angle);
  }, [angle]);

  const livePreview = useMemo(() => {
    if (!expression.trim()) return null;
    const r = safeEvaluate(expression, angle, memory);
    if (!r.ok) return null;
    return formatNumber(r.value);
  }, [expression, angle, memory]);

  const append = useCallback(
    (token: string) => {
      setError(null);
      setExpression((prev) => {
        if (justEvaluated) {
          if (/^[0-9.(]|^[a-z]/i.test(token)) {
            setJustEvaluated(false);
            return token;
          }
          setJustEvaluated(false);
          return prev + token;
        }
        return prev + token;
      });
    },
    [justEvaluated],
  );

  const backspace = useCallback(() => {
    setError(null);
    setJustEvaluated(false);
    setExpression((prev) => {
      const m = prev.match(
        /(sin\(|cos\(|tan\(|asin\(|acos\(|atan\(|log\(|ln\(|sqrt\(|abs\(|exp\()$/,
      );
      if (m) return prev.slice(0, -m[0].length);
      return prev.slice(0, -1);
    });
  }, []);

  const clear = useCallback(() => {
    setError(null);
    setJustEvaluated(false);
    setExpression("");
  }, []);

  const evaluate = useCallback(() => {
    if (!expression.trim()) return;
    const r = safeEvaluate(expression, angle, memory);
    if (!r.ok) {
      setError(r.error);
      return;
    }
    const formatted = formatNumber(r.value);
    setHistory((h) =>
      [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          expression,
          result: formatted,
          at: Date.now(),
        },
        ...h,
      ].slice(0, 50),
    );
    setExpression(formatted);
    setJustEvaluated(true);
  }, [expression, angle, memory]);

  const restoreEntry = useCallback((entry: HistoryEntry) => {
    setError(null);
    setExpression(entry.expression);
    setJustEvaluated(false);
  }, []);

  const useResult = useCallback((result: string) => {
    setError(null);
    setExpression(result);
    setJustEvaluated(true);
  }, []);

  const clearHistory = useCallback(() => setHistory([]), []);

  const memoryAdd = useCallback(() => {
    if (livePreview !== null) {
      const n = Number(livePreview);
      if (Number.isFinite(n)) setMemory((m) => m + n);
    }
  }, [livePreview]);
  const memorySub = useCallback(() => {
    if (livePreview !== null) {
      const n = Number(livePreview);
      if (Number.isFinite(n)) setMemory((m) => m - n);
    }
  }, [livePreview]);
  const memoryRecall = useCallback(() => {
    setExpression((prev) => prev + formatNumber(memory));
    setJustEvaluated(false);
  }, [memory]);
  const memoryClear = useCallback(() => setMemory(0), []);

  const toggleAngle = useCallback(() => {
    setAngle((a) => (a === "deg" ? "rad" : "deg"));
  }, []);

  return {
    expression,
    livePreview,
    error,
    history,
    memory,
    mode,
    angle,
    justEvaluated,
    setMode,
    append,
    backspace,
    clear,
    evaluate,
    restoreEntry,
    useResult,
    clearHistory,
    memoryAdd,
    memorySub,
    memoryRecall,
    memoryClear,
    toggleAngle,
  };
}
