import { ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import useReducedMotion from "@/hooks/useReducedMotion";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  threshold?: number;
  once?: boolean;
  variant?: "up" | "left" | "right" | "scale" | "fade";
};

export default function ScrollReveal({
  children,
  className,
  delayMs = 0,
  threshold = 0.12,
  once = true,
  variant = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting && once) observer.unobserve(node);
      },
      { threshold, rootMargin: "0px 0px -5% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, reducedMotion, threshold]);

  return (
    <div
      ref={ref}
      className={cn("imi-reveal", visible && "imi-reveal-visible", className)}
      data-variant={variant}
      style={{ ["--reveal-delay" as string]: `${Math.min(delayMs, 240)}ms` }}
    >
      {children}
    </div>
  );
}
