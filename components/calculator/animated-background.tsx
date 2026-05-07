export function AnimatedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,oklch(0.98_0.01_240)_0%,oklch(0.95_0.02_280)_50%,oklch(0.97_0.015_320)_100%)] dark:bg-[linear-gradient(135deg,oklch(0.12_0.02_260)_0%,oklch(0.08_0.025_280)_50%,oklch(0.10_0.02_320)_100%)]" />

      <div
        className="absolute -top-32 -left-32 size-72 rounded-full bg-[radial-gradient(circle,oklch(0.75_0.18_280/0.30)_0%,transparent_70%)] blur-2xl will-change-transform motion-safe:animate-[drift-a_30s_ease-in-out_infinite] dark:bg-[radial-gradient(circle,oklch(0.55_0.22_280/0.40)_0%,transparent_70%)]"
        style={{ transform: "translateZ(0)" }}
      />
      <div
        className="absolute -bottom-32 -right-32 size-80 rounded-full bg-[radial-gradient(circle,oklch(0.78_0.16_200/0.30)_0%,transparent_70%)] blur-2xl will-change-transform motion-safe:animate-[drift-b_36s_ease-in-out_infinite] dark:bg-[radial-gradient(circle,oklch(0.58_0.20_200/0.35)_0%,transparent_70%)]"
        style={{ transform: "translateZ(0)" }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,oklch(0_0_0/0.04)_100%)] dark:bg-[radial-gradient(circle_at_50%_50%,transparent_0%,oklch(0_0_0/0.4)_100%)]" />
    </div>
  );
}
