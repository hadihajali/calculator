"use client";

import {
  BackspaceIcon,
  DivideIcon,
  EqualsIcon,
  MinusIcon,
  PercentIcon,
  PlusIcon,
  XIcon,
} from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion } from "motion/react";
import type { CalculatorMode } from "@/lib/use-calculator";
import { CalcKey } from "./key";

export type KeypadHandlers = {
  append: (token: string) => void;
  backspace: () => void;
  clear: () => void;
  evaluate: () => void;
  memoryAdd: () => void;
  memorySub: () => void;
  memoryRecall: () => void;
  memoryClear: () => void;
  toggleAngle: () => void;
};

export function Keypad({
  mode,
  angle,
  memory,
  handlers,
}: {
  mode: CalculatorMode;
  angle: "deg" | "rad";
  memory: number;
  handlers: KeypadHandlers;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="grid grid-cols-5 gap-1.5">
        <CalcKey
          variant="memory"
          onClick={handlers.memoryClear}
          aria-label="Memory clear"
        >
          MC
        </CalcKey>
        <CalcKey
          variant="memory"
          onClick={handlers.memoryRecall}
          aria-label="Memory recall"
        >
          MR
        </CalcKey>
        <CalcKey
          variant="memory"
          onClick={handlers.memoryAdd}
          aria-label="Memory add"
        >
          M+
        </CalcKey>
        <CalcKey
          variant="memory"
          onClick={handlers.memorySub}
          aria-label="Memory subtract"
        >
          M−
        </CalcKey>
        <CalcKey
          variant="memory"
          onClick={() => {}}
          aria-label="Memory value"
          className="pointer-events-none text-[0.65rem]"
        >
          M={memory.toString().slice(0, 6)}
        </CalcKey>
      </div>

      <AnimatePresence initial={false}>
        {mode === "scientific" && (
          <motion.div
            key="sci-row"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="grid grid-cols-5 gap-1.5 overflow-hidden"
          >
            <CalcKey variant="function" onClick={handlers.toggleAngle}>
              {angle === "deg" ? "DEG" : "RAD"}
            </CalcKey>
            <CalcKey variant="function" onClick={() => handlers.append("sin(")}>
              sin
            </CalcKey>
            <CalcKey variant="function" onClick={() => handlers.append("cos(")}>
              cos
            </CalcKey>
            <CalcKey variant="function" onClick={() => handlers.append("tan(")}>
              tan
            </CalcKey>
            <CalcKey
              variant="function"
              onClick={() => handlers.append("^")}
              dataKey="^"
            >
              xʸ
            </CalcKey>
            <CalcKey variant="function" onClick={() => handlers.append("π")}>
              π
            </CalcKey>
            <CalcKey variant="function" onClick={() => handlers.append("e")}>
              e
            </CalcKey>
            <CalcKey variant="function" onClick={() => handlers.append("ln(")}>
              ln
            </CalcKey>
            <CalcKey variant="function" onClick={() => handlers.append("log(")}>
              log
            </CalcKey>
            <CalcKey
              variant="function"
              onClick={() => handlers.append("sqrt(")}
            >
              √
            </CalcKey>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-4 gap-1.5">
        <CalcKey
          variant="danger"
          onClick={handlers.clear}
          dataKey="Escape"
          aria-label="Clear"
        >
          AC
        </CalcKey>
        <CalcKey
          variant="function"
          onClick={() => handlers.append("(")}
          dataKey="("
        >
          (
        </CalcKey>
        <CalcKey
          variant="function"
          onClick={() => handlers.append(")")}
          dataKey=")"
        >
          )
        </CalcKey>
        <CalcKey
          variant="function"
          onClick={handlers.backspace}
          dataKey="Backspace"
          aria-label="Backspace"
        >
          <BackspaceIcon />
        </CalcKey>

        <CalcKey
          variant="number"
          onClick={() => handlers.append("7")}
          dataKey="7"
        >
          7
        </CalcKey>
        <CalcKey
          variant="number"
          onClick={() => handlers.append("8")}
          dataKey="8"
        >
          8
        </CalcKey>
        <CalcKey
          variant="number"
          onClick={() => handlers.append("9")}
          dataKey="9"
        >
          9
        </CalcKey>
        <CalcKey
          variant="operator"
          onClick={() => handlers.append("/")}
          dataKey="/"
          aria-label="Divide"
        >
          <DivideIcon />
        </CalcKey>

        <CalcKey
          variant="number"
          onClick={() => handlers.append("4")}
          dataKey="4"
        >
          4
        </CalcKey>
        <CalcKey
          variant="number"
          onClick={() => handlers.append("5")}
          dataKey="5"
        >
          5
        </CalcKey>
        <CalcKey
          variant="number"
          onClick={() => handlers.append("6")}
          dataKey="6"
        >
          6
        </CalcKey>
        <CalcKey
          variant="operator"
          onClick={() => handlers.append("*")}
          dataKey="*"
          aria-label="Multiply"
        >
          <XIcon />
        </CalcKey>

        <CalcKey
          variant="number"
          onClick={() => handlers.append("1")}
          dataKey="1"
        >
          1
        </CalcKey>
        <CalcKey
          variant="number"
          onClick={() => handlers.append("2")}
          dataKey="2"
        >
          2
        </CalcKey>
        <CalcKey
          variant="number"
          onClick={() => handlers.append("3")}
          dataKey="3"
        >
          3
        </CalcKey>
        <CalcKey
          variant="operator"
          onClick={() => handlers.append("-")}
          dataKey="-"
          aria-label="Subtract"
        >
          <MinusIcon />
        </CalcKey>

        <CalcKey
          variant="number"
          onClick={() => handlers.append("0")}
          dataKey="0"
        >
          0
        </CalcKey>
        <CalcKey
          variant="number"
          onClick={() => handlers.append(".")}
          dataKey="."
        >
          .
        </CalcKey>
        <CalcKey
          variant="operator"
          onClick={() => handlers.append("%")}
          dataKey="%"
          aria-label="Percent"
        >
          <PercentIcon />
        </CalcKey>
        <CalcKey
          variant="operator"
          onClick={() => handlers.append("+")}
          dataKey="+"
          aria-label="Add"
        >
          <PlusIcon />
        </CalcKey>

        <CalcKey
          variant="equals"
          onClick={handlers.evaluate}
          dataKey="Enter"
          span={2}
          aria-label="Equals"
          className="col-span-4"
        >
          <EqualsIcon weight="bold" />
        </CalcKey>
      </div>
    </div>
  );
}
