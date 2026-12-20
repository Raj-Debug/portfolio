// Deterministic 4x4 Bayer ordered dithering matrix (normalized 0..15)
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
 * Renders a crisp monochrome ordered-dither pixel fade band along the top
 * canopy or bottom footer horizon, using integer 5px squares.
 */
export function PixelBand({ edge }: PixelBandProps) {
  const cell = 5;
  const cols = 156; // 156 * 5 = 780px rail width
  const rows = 13; // 13 * 5 = 65px
  const width = cols * cell;
  const height = rows * cell;

  const rects: { x: number; y: number; opacity: number }[] = [];

  for (let r = 0; r < rows; r++) {
    const progress = edge === "top" ? r / (rows - 1) : (rows - 1 - r) / (rows - 1);
    for (let c = 0; c < cols; c++) {
      // Gentle horizontal modulation keeps the dissolve organic rather than striped
      const wave = 0.08 * Math.sin(c * 0.095) + 0.05 * Math.cos(c * 0.21);
      const density = Math.max(0, Math.min(1, (1 - progress) * 0.72 + wave - progress * 0.22));
      const threshold = (BAYER_4X4[r % 4][c % 4] + 0.5) / 16;

      if (density > threshold) {
        const opacity = edge === "top" ? 0.068 * (1 - progress * 0.5) : 0.065 * (1 - progress * 0.45);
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
      className={`pointer-events-none absolute inset-x-0 h-[65px] w-full ${
        edge === "top" ? "top-0" : "bottom-0"
      }`}
    >
      {rects.map((px, i) => (
        <rect
          key={i}
          x={px.x}
          y={px.y}
          width={cell}
          height={cell}
          fill="#FFFFFF"
          fillOpacity={px.opacity}
        />
      ))}

      {edge === "top" && (
        <>
          {/* Sparse quiet night-sky pixel stars in top-right Hero echoing the portrait sky */}
          <rect x="615" y="25" width="3" height="3" fill="#FFFFFF" fillOpacity="0.24" />
          <rect x="680" y="15" width="3" height="3" fill="#FFFFFF" fillOpacity="0.18" />
          <rect x="725" y="38" width="3" height="3" fill="#FFFFFF" fillOpacity="0.2" />
          <rect x="545" y="42" width="2" height="2" fill="#FFFFFF" fillOpacity="0.18" />
          {/* 5-pixel cross glint */}
          <rect x="652" y="45" width="2" height="6" fill="#FFFFFF" fillOpacity="0.22" />
          <rect x="650" y="47" width="6" height="2" fill="#FFFFFF" fillOpacity="0.22" />
        </>
      )}

      {edge === "bottom" && (
        <>
          {/* Asymmetric pixel step accent grounded along footer horizon */}
          <rect x="115" y="55" width="3" height="3" fill="#FFFFFF" fillOpacity="0.16" />
          <rect x="690" y="50" width="2" height="6" fill="#FFFFFF" fillOpacity="0.18" />
          <rect x="688" y="52" width="6" height="2" fill="#FFFFFF" fillOpacity="0.18" />
        </>
      )}
    </svg>
  );
}

/**
 * Tiny 4x4 stepped pixel cluster for quiet architectural card corners.
 */
export function PixelCornerCluster() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="pointer-events-none absolute right-3.5 bottom-3.5 text-[#383838]"
      fill="currentColor"
    >
      <rect x="18" y="18" width="3" height="3" fillOpacity="0.9" />
      <rect x="12" y="18" width="3" height="3" fillOpacity="0.55" />
      <rect x="18" y="12" width="3" height="3" fillOpacity="0.55" />
      <rect x="6" y="18" width="3" height="3" fillOpacity="0.28" />
      <rect x="12" y="12" width="3" height="3" fillOpacity="0.28" />
      <rect x="18" y="6" width="3" height="3" fillOpacity="0.28" />
    </svg>
  );
}
