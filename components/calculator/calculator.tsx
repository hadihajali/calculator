"use client";

import { CalculatorIcon, FunctionIcon } from "@phosphor-icons/react/dist/ssr";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCalculator } from "@/lib/use-calculator";
import { Display } from "./display";
import { HistoryPanel } from "./history-panel";
import { Keypad } from "./keypad";
import { ThemeToggle } from "./theme-toggle";

export function Calculator() {
  const calc = useCalculator();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const echo = (key: string) => {
      const root = rootRef.current;
      if (!root) return;
      const el = root.querySelector<HTMLElement>(
        `[data-key="${CSS.escape(key)}"]`,
      );
      if (!el) return;
      el.dataset.pressed = "true";
      window.setTimeout(() => {
        el.dataset.pressed = "false";
      }, 120);
    };

    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") return;

      const k = e.key;

      if (/^[0-9.]$/.test(k)) {
        calc.append(k);
        echo(k);
      } else if (
        k === "+" ||
        k === "-" ||
        k === "*" ||
        k === "/" ||
        k === "%" ||
        k === "^"
      ) {
        calc.append(k);
        echo(k);
      } else if (k === "(" || k === ")") {
        calc.append(k);
        echo(k);
      } else if (k === "Enter" || k === "=") {
        e.preventDefault();
        calc.evaluate();
        echo("Enter");
      } else if (k === "Backspace") {
        calc.backspace();
        echo("Backspace");
      } else if (k === "Escape") {
        calc.clear();
        echo("Escape");
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [calc]);

  return (
    <div
      ref={rootRef}
      className="mx-auto flex w-full max-w-5xl flex-col gap-3 p-4 md:p-6"
    >
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-2"
        >
          <div className="flex size-8 items-center justify-center rounded-none bg-foreground text-background">
            <CalculatorIcon weight="bold" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium leading-none">
              Hadi Calculator
            </span>
            <span className="text-[0.65rem] text-muted-foreground">
              keyboard, history, scientific
            </span>
          </div>
        </motion.div>
        <div className="flex items-center justify-between gap-1 sm:justify-end">
          <Tabs
            value={calc.mode}
            onValueChange={(v) => calc.setMode(v as typeof calc.mode)}
          >
            <TabsList>
              <TabsTrigger value="standard">
                <CalculatorIcon /> Standard
              </TabsTrigger>
              <TabsTrigger value="scientific">
                <FunctionIcon /> Scientific
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <ThemeToggle />
        </div>
      </header>

      <div className="grid gap-3 lg:grid-cols-[1fr_18rem]">
        <div className="flex flex-col gap-3">
          <Display
            expression={calc.expression}
            livePreview={calc.livePreview}
            error={calc.error}
            justEvaluated={calc.justEvaluated}
          />
          <Keypad
            mode={calc.mode}
            angle={calc.angle}
            memory={calc.memory}
            handlers={{
              append: calc.append,
              backspace: calc.backspace,
              clear: calc.clear,
              evaluate: calc.evaluate,
              memoryAdd: calc.memoryAdd,
              memorySub: calc.memorySub,
              memoryRecall: calc.memoryRecall,
              memoryClear: calc.memoryClear,
              toggleAngle: calc.toggleAngle,
            }}
          />
        </div>

        <div className="lg:h-full lg:max-h-[42rem]">
          <HistoryPanel
            history={calc.history}
            onRestore={calc.restoreEntry}
            onUseResult={calc.useResult}
            onClear={calc.clearHistory}
          />
        </div>
      </div>

      <footer className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[0.65rem] text-muted-foreground">
        <div className="flex flex-wrap gap-3">
          <span>
            <kbd className="rounded-none border-1 border-foreground/15 px-1.5 py-0.5 font-mono">
              Enter
            </kbd>{" "}
            equals
          </span>
          <span>
            <kbd className="rounded-none border-1 border-foreground/15 px-1.5 py-0.5 font-mono">
              Esc
            </kbd>{" "}
            clear
          </span>
          <span>
            <kbd className="rounded-none border-1 border-foreground/15 px-1.5 py-0.5 font-mono">
              ⌫
            </kbd>{" "}
            backspace
          </span>
        </div>
        <span>
          made with <span aria-hidden>♥</span>
          <span className="sr-only">love</span> by{" "}
          <a
            href="https://hadihajali.de/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-none"
          >
            Hadi Al Hajali
          </a>
        </span>
      </footer>
    </div>
  );
}
