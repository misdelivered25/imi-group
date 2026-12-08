import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import useReducedMotion from "@/hooks/useReducedMotion";

export default function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || reducedMotion || event.pointerType === "touch" || !window.matchMedia("(pointer: fine)").matches) return;
    const bounds = node.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    node.style.setProperty("--tilt-x", `${(0.5 - y) * 3.5}deg`);
    node.style.setProperty("--tilt-y", `${(x - 0.5) * 3.5}deg`);
    node.style.setProperty("--shine-x", `${x * 100}%`);
    node.style.setProperty("--shine-y", `${y * 100}%`);
  };

  const reset = () => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <div ref={ref} className={cn("tilt-card", className)} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </div>
  );
}
