import { useEffect, useRef, useState, type CSSProperties } from "react";
import moonAsset from "@/assets/imi-corporate-moon.webp.asset.json";
import useReducedMotion from "@/hooks/useReducedMotion";

const particles = [
  [8, 18, 6, 0], [18, 72, 8, -2], [28, 34, 7, -4], [38, 84, 9, -1], [48, 12, 6, -3], [58, 68, 8, -5],
  [66, 24, 7, -2], [74, 88, 9, -4], [82, 16, 6, -1], [90, 62, 8, -3], [94, 30, 7, -5], [12, 48, 8, -2],
];

export default function CorporateHeroVisual({ paused = false }: { paused?: boolean }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [inactive, setInactive] = useState(false);
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    let inView = true;
    const update = () => setInactive(document.hidden || !inView);
    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }) : null;
    observer?.observe(scene);
    document.addEventListener("visibilitychange", update);
    update();
    return () => { observer?.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    const hero = scene?.closest("section");
    if (!scene || !hero || reducedMotion || paused || inactive || !window.matchMedia("(pointer: fine)").matches) {
      scene?.style.setProperty("--hero-x", "0px");
      scene?.style.setProperty("--hero-y", "0px");
      scene?.style.setProperty("--hero-scroll", "0px");
      return;
    }

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const render = () => {
      frame = 0;
      const bounds = hero.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(bounds.height, 1)));
      scene.style.setProperty("--hero-x", `${pointerX * 12}px`);
      scene.style.setProperty("--hero-y", `${pointerY * 8}px`);
      scene.style.setProperty("--hero-scroll", `${progress * 42}px`);
    };
    const requestRender = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onPointerMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = hero.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
      pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;
      requestRender();
    };
    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
      requestRender();
    };

    hero.addEventListener("pointermove", onPointerMove);
    hero.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", requestRender, { passive: true });
    render();
    return () => {
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", requestRender);
      cancelAnimationFrame(frame);
    };
  }, [reducedMotion, paused, inactive]);

  return (
    <div ref={sceneRef} className="hero-scene" aria-hidden="true" data-motion-paused={paused || inactive || reducedMotion}>
      <div className="hero-aurora" />
      <div className="hero-grid" />
      <div className="planet-motion">
        <img src={moonAsset.url} alt="" className="planet-visual" />
      </div>
      <div className="orbit-motion">
        <svg className="orbit-system" viewBox="0 0 1000 600">
          <ellipse cx="500" cy="300" rx="480" ry="190" />
          <ellipse cx="500" cy="300" rx="430" ry="250" />
          <ellipse cx="500" cy="300" rx="350" ry="130" />
          <g className="orbit-satellite orbit-satellite-one"><circle cx="965" cy="300" r="4" /></g>
          <g className="orbit-satellite orbit-satellite-two"><circle cx="500" cy="55" r="3" /></g>
        </svg>
      </div>
      <div className="hero-coordinate"><span>Zimbabwe / Africa</span><span>Technology · Media · Design</span></div>
      <div>
        {particles.map(([x, y, duration, delay], index) => (
          <span
            key={index}
            className="hero-particle"
            style={{
              "--particle-x": `${x}%`,
              "--particle-y": `${y}%`,
              "--particle-duration": `${duration}s`,
              "--particle-delay": `${delay}s`,
            } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
