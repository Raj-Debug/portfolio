import { useEffect, useRef } from "react";

function ArchitecturalGeometry({ bright = false }: { bright?: boolean }) {
  const strokeMain = bright ? "rgba(255, 255, 255, 0.22)" : "rgba(255, 255, 255, 0.055)";
  const strokeSub = bright ? "rgba(255, 255, 255, 0.14)" : "rgba(255, 255, 255, 0.035)";
  const nodeFill = bright ? "rgba(255, 255, 255, 0.45)" : "rgba(255, 255, 255, 0.12)";

  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Concentric drafting arcs radiating from upper central rail axis */}
      <circle cx="720" cy="140" r="320" stroke={strokeSub} strokeWidth="1" />
      <circle
        cx="720"
        cy="140"
        r="460"
        stroke={strokeMain}
        strokeWidth="1"
        strokeDasharray="4 8"
      />
      <circle cx="720" cy="140" r="610" stroke={strokeSub} strokeWidth="1" />
      <circle
        cx="720"
        cy="140"
        r="770"
        stroke={strokeMain}
        strokeWidth="1"
        strokeDasharray="2 10"
      />

      {/* Counter-balancing wing arcs */}
      <circle cx="110" cy="760" r="340" stroke={strokeSub} strokeWidth="1" />
      <circle cx="1330" cy="760" r="340" stroke={strokeSub} strokeWidth="1" />

      {/* Horizontal & diagonal precision datum lines extending outside rail margins */}
      <line x1="0" y1="140" x2="1440" y2="140" stroke={strokeSub} strokeWidth="1" />
      <line x1="0" y1="540" x2="1440" y2="540" stroke={strokeSub} strokeWidth="1" strokeDasharray="3 9" />
      <line x1="720" y1="0" x2="180" y2="900" stroke={strokeSub} strokeWidth="1" />
      <line x1="720" y1="0" x2="1260" y2="900" stroke={strokeSub} strokeWidth="1" />

      {/* Outer margin framing rails & optical tick marks */}
      <line x1="210" y1="0" x2="210" y2="900" stroke={strokeSub} strokeWidth="1" />
      <line x1="1230" y1="0" x2="1230" y2="900" stroke={strokeSub} strokeWidth="1" />

      <path d="M204 280h12M204 540h12M204 760h12" stroke={strokeMain} strokeWidth="1" />
      <path d="M1224 280h12M1224 540h12M1224 760h12" stroke={strokeMain} strokeWidth="1" />

      {/* Structural node points along arc intersections */}
      <circle cx="210" cy="140" r="2.2" fill={nodeFill} />
      <circle cx="1230" cy="140" r="2.2" fill={nodeFill} />
      <circle cx="210" cy="540" r="2.2" fill={nodeFill} />
      <circle cx="1230" cy="540" r="2.2" fill={nodeFill} />
      <circle cx="260" cy="140" r="1.8" fill={nodeFill} />
      <circle cx="1180" cy="140" r="1.8" fill={nodeFill} />
    </svg>
  );
}

export function BackdropCanvas() {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.2;

    const applyPosition = () => {
      rafId = 0;
      el.style.setProperty("--cursor-x", `${targetX}px`);
      el.style.setProperty("--cursor-y", `${targetY}px`);
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyPosition);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle monochrome atmospheric wash */}
      <div className="backdrop-ambient-glow absolute inset-0" />

      {/* Base spatial dot lattice */}
      <div className="outer-dot-canvas absolute inset-0 opacity-85" />

      {/* Resting fine architectural vector field */}
      <div className="backdrop-vignette-mask absolute inset-0">
        <ArchitecturalGeometry />
      </div>

      {/* Pointer-illuminated architectural linework highlight */}
      <div className="backdrop-cursor-mask absolute inset-0">
        <ArchitecturalGeometry bright />
      </div>
    </div>
  );
}
