import { useCallback, useRef, useState } from "react";
import { CornerBrackets } from "./CornerBrackets";

type TopologyMode = 0 | 1 | 2;

const TOPOLOGY_LABELS = ["Mesh Lattice", "Cube Topology", "Ring Bus"];

export function HeroSculpture() {
  const [topology, setTopology] = useState<TopologyMode>(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const containerRef = useRef<HTMLButtonElement>(null);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLButtonElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 18).toFixed(2)),
      ry: Number((nx * 18).toFixed(2)),
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0 });
  }, []);

  const cycleTopology = useCallback(() => {
    setTopology((prev) => ((prev + 1) % 3) as TopologyMode);
  }, []);

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={cycleTopology}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={`Interactive geometric architecture diagram (${TOPOLOGY_LABELS[topology]}). Click to switch shape.`}
      title={TOPOLOGY_LABELS[topology]}
      className="btn-tactile blueprint-grid group relative hidden h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#242424] bg-[#0D0D0D] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-white/45 sm:flex"
    >
      <CornerBrackets />

      <div
        className="flex h-full w-full items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: `perspective(520px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {topology === 0 && (
          <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
            <circle cx="60" cy="60" r="38" stroke="#282828" strokeDasharray="3 3" />
            <circle cx="60" cy="60" r="21" stroke="#3D3D3D" />
            <path
              d="M60 22 93 41v38L60 98 27 79V41L60 22Z"
              stroke="#737373"
              strokeWidth="1.2"
            />
            <path
              d="M60 22v38m0 0 33 19m-33-19L27 79M27 41l33 19 33-19M60 60v38"
              stroke="#FFFFFF"
              strokeOpacity="0.6"
              strokeWidth="1.1"
            />
            <circle cx="60" cy="60" r="3.4" fill="#FFFFFF" />
            <circle cx="60" cy="22" r="2.3" fill="#D4D4D4" />
            <circle cx="93" cy="41" r="2.3" fill="#D4D4D4" />
            <circle cx="93" cy="79" r="2.3" fill="#D4D4D4" />
            <circle cx="60" cy="98" r="2.3" fill="#D4D4D4" />
            <circle cx="27" cy="79" r="2.3" fill="#D4D4D4" />
            <circle cx="27" cy="41" r="2.3" fill="#D4D4D4" />
          </svg>
        )}

        {topology === 1 && (
          <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
            {/* Isometric nested cube */}
            <path
              d="M60 18 96 38v44L60 102 24 82V38L60 18Z"
              stroke="#525252"
              strokeWidth="1.2"
            />
            <path d="M24 38 60 58l36-20M60 58v44" stroke="#8A8A8A" strokeWidth="1.1" />
            <path
              d="M60 35 80 46v24L60 81 40 70V46L60 35Z"
              stroke="#FFFFFF"
              strokeOpacity="0.88"
              strokeWidth="1.25"
            />
            <path d="M40 46 60 57l20-11M60 57v24" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.1" />
            <circle cx="60" cy="57" r="2.8" fill="#FFFFFF" />
          </svg>
        )}

        {topology === 2 && (
          <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
            <circle cx="60" cy="60" r="34" stroke="#525252" strokeWidth="1.2" />
            <line x1="60" y1="26" x2="60" y2="94" stroke="#363636" strokeWidth="1" strokeDasharray="2 3" />
            <line x1="26" y1="60" x2="94" y2="60" stroke="#363636" strokeWidth="1" strokeDasharray="2 3" />
            <path
              d="M60 26 94 60 60 94 26 60 60 26Z"
              stroke="#FFFFFF"
              strokeOpacity="0.82"
              strokeWidth="1.2"
            />
            <circle cx="60" cy="26" r="3" fill="#FFFFFF" />
            <circle cx="94" cy="60" r="3" fill="#FFFFFF" />
            <circle cx="60" cy="94" r="3" fill="#FFFFFF" />
            <circle cx="26" cy="60" r="3" fill="#FFFFFF" />
            <circle cx="60" cy="60" r="2.4" fill="#A3A3A3" />
          </svg>
        )}
      </div>
    </button>
  );
}
