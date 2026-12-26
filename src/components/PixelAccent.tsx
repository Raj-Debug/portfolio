// Deterministic 4x4 Bayer ordered dithering matrix (0..15)
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

interface PixelBandProps {
  edge: "top" | "bottom";
}

/**
 * Renders a crisp ink-blue Bayer ordered-dither pixel fade band on white paper
 * at the top canopy or rising from the bottom footer border.
 */
export function PixelBand({ edge }: PixelBandProps) {
  const cell = 5;
  const cols = 156; // 156 * 5 = 780px rail width
  const rows = edge === "top" ? 11 : 9;
  const width = cols * cell;
  const height = rows * cell;

  const rects: { x: number; y: number; opacity: number }[] = [];

  for (let r = 0; r < rows; r++) {
    const progress = edge === "top" ? r / (rows - 1) : (rows - 1 - r) / (rows - 1);
    for (let c = 0; c < cols; c++) {
      const wave = 0.08 * Math.sin(c * 0.095) + 0.05 * Math.cos(c * 0.21);
      const density = Math.max(0, Math.min(1, (1 - progress) * 0.78 + wave - progress * 0.24));
      const threshold = (BAYER_4X4[r % 4][c % 4] + 0.5) / 16;

      if (density > threshold) {
        const opacity = 0.42 * (1 - progress * 0.62);
        rects.push({ x: c * cell, y: r * cell, opacity: Number(opacity.toFixed(3)) });
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio={edge === "top" ? "xMidYMin slice" : "xMidYMax slice"}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 w-full ${
        edge === "top" ? "top-0 h-[55px]" : "bottom-0 h-[45px]"
      }`}
    >
      {rects.map((px, i) => (
        <rect
          key={i}
          x={px.x}
          y={px.y}
          width={cell}
          height={cell}
          fill="#1649C4"
          fillOpacity={px.opacity}
        />
      ))}

      {edge === "top" && (
        <>
          <rect x="615" y="25" width="3" height="3" fill="#0A2463" fillOpacity="0.45" />
          <rect x="680" y="15" width="3" height="3" fill="#0A2463" fillOpacity="0.35" />
          <rect x="725" y="35" width="3" height="3" fill="#1649C4" fillOpacity="0.4" />
          <rect x="652" y="35" width="2" height="6" fill="#0A2463" fillOpacity="0.4" />
          <rect x="650" y="37" width="6" height="2" fill="#0A2463" fillOpacity="0.4" />
        </>
      )}

      {edge === "bottom" && (
        <>
          <rect x="115" y="32" width="3" height="3" fill="#0A2463" fillOpacity="0.38" />
          <rect x="690" y="26" width="2" height="6" fill="#0A2463" fillOpacity="0.38" />
          <rect x="688" y="28" width="6" height="2" fill="#0A2463" fillOpacity="0.38" />
        </>
      )}
    </svg>
  );
}

/**
 * Stepped pixel staircase corner detail in royal ink blue.
 */
export function PixelCornerCluster() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="pointer-events-none absolute right-3.5 bottom-3.5 text-[#1649C4]"
      fill="currentColor"
    >
      <rect x="18" y="18" width="3" height="3" fillOpacity="0.55" />
      <rect x="12" y="18" width="3" height="3" fillOpacity="0.34" />
      <rect x="18" y="12" width="3" height="3" fillOpacity="0.34" />
      <rect x="6" y="18" width="3" height="3" fillOpacity="0.18" />
      <rect x="12" y="12" width="3" height="3" fillOpacity="0.18" />
      <rect x="18" y="6" width="3" height="3" fillOpacity="0.18" />
    </svg>
  );
}

/**
 * Stepped dashed pixel rule dividing section title from horizontal rail.
 */
export function PixelSteppedRule() {
  return (
    <div
      aria-hidden="true"
      className="h-[2px] flex-1 opacity-75"
      style={{
        backgroundImage:
          "repeating-linear-gradient(to right, #97B5F8 0px, #97B5F8 4px, transparent 4px, transparent 8px)",
      }}
    />
  );
}
