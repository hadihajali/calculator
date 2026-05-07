"use client";

import {
  ClockCounterClockwiseIcon,
  TrashIcon,
} from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { prettyExpression } from "@/lib/calculator";
import type { HistoryEntry } from "@/lib/use-calculator";

export function HistoryPanel({
  history,
  onRestore,
  onUseResult,
  onClear,
}: {
  history: HistoryEntry[];
  onRestore: (entry: HistoryEntry) => void;
  onUseResult: (result: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="flex h-full flex-col rounded-none border-1 border-foreground/10 bg-background/70 dark:bg-background/50">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-medium">
          <ClockCounterClockwiseIcon />
          <span>History</span>
          <span className="text-muted-foreground">({history.length})</span>
        </div>
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={onClear}
          aria-label="Clear history"
          disabled={history.length === 0}
        >
          <TrashIcon />
        </Button>
      </div>
      <Separator />

      {history.length === 0 ? (
        <div className="flex flex-1 items-center justify-center p-6 text-center text-xs text-muted-foreground">
          <p>
            Your calculations
            <br />
            will appear here
          </p>
        </div>
      ) : (
        <ScrollArea className="flex-1">
          <ul className="flex flex-col">
            <AnimatePresence initial={false}>
              {history.map((entry) => (
                <motion.li
                  key={entry.id}
                  layout
                  initial={{ opacity: 0, height: 0, y: -8 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -8 }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="border-b border-foreground/5 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => onRestore(entry)}
                    onDoubleClick={() => onUseResult(entry.result)}
                    className="group flex w-full flex-col gap-0.5 px-4 py-3 text-right transition-colors hover:bg-foreground/[0.04]"
                    title="Click: load expression · Double-click: use result"
                  >
                    <span className="truncate text-xs text-muted-foreground transition-colors group-hover:text-foreground/80">
                      {prettyExpression(entry.expression)}
                    </span>
                    <span className="truncate font-heading text-base tabular-nums">
                      = {entry.result}
                    </span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </ScrollArea>
      )}
    </div>
  );
}
