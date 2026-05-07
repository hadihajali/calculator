import { AnimatedBackground } from "@/components/calculator/animated-background";
import { Calculator } from "@/components/calculator/calculator";

export default function Home() {
  return (
    <main className="relative flex min-h-svh items-center justify-center">
      <AnimatedBackground />
      <Calculator />
    </main>
  );
}
