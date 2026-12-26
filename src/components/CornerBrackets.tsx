export function RailCrosshairs() {
  return (
    <>
      <svg
        viewBox="0 0 9 9"
        width="9"
        height="9"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="pointer-events-none absolute -top-[4.5px] -left-[4.5px] z-20 hidden text-[#1649C4] sm:block"
        fill="currentColor"
      >
        <rect x="4" y="0" width="1" height="9" />
        <rect x="0" y="4" width="9" height="1" />
      </svg>
      <svg
        viewBox="0 0 9 9"
        width="9"
        height="9"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="pointer-events-none absolute -top-[4.5px] -right-[4.5px] z-20 hidden text-[#1649C4] sm:block"
        fill="currentColor"
      >
        <rect x="4" y="0" width="1" height="9" />
        <rect x="0" y="4" width="9" height="1" />
      </svg>
    </>
  );
}
