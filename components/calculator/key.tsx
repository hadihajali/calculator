import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type KeyVariant =
  | "number"
  | "operator"
  | "function"
  | "equals"
  | "danger"
  | "memory";

const VARIANT_CLASSES: Record<KeyVariant, string> = {
  number: "bg-card text-foreground hover:bg-muted ring-1 ring-foreground/10",
  operator:
    "bg-foreground/[0.06] text-foreground hover:bg-foreground/[0.10] ring-1 ring-foreground/15 dark:bg-foreground/[0.10] dark:hover:bg-foreground/[0.15]",
  function:
    "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground ring-1 ring-foreground/10",
  equals:
    "bg-foreground text-background hover:bg-foreground/90 shadow-[0_4px_16px_-6px_oklch(0.5_0.2_280/0.4)] dark:shadow-[0_4px_16px_-6px_oklch(0.7_0.25_280/0.5)]",
  danger:
    "bg-destructive/10 text-destructive hover:bg-destructive/20 ring-1 ring-destructive/20",
  memory:
    "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground text-[0.7rem] ring-1 ring-foreground/10",
};

export function CalcKey({
  children,
  onClick,
  variant = "number",
  className,
  span = 1,
  dataKey,
  "aria-label": ariaLabel,
}: {
  children: ReactNode;
  onClick: () => void;
  variant?: KeyVariant;
  className?: string;
  span?: 1 | 2;
  dataKey?: string;
  "aria-label"?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      data-key={dataKey}
      className={cn(
        "calc-key relative flex h-12 items-center justify-center rounded-none font-medium select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 sm:h-14 md:text-base",
        VARIANT_CLASSES[variant],
        span === 2 && "col-span-2",
        className,
      )}
    >
      {children}
    </button>
  );
}
