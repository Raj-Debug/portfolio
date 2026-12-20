/**
 * Quiet dark night canvas in the outer margins featuring sparse single-pixel
 * glints echoing the pixel-art portrait without distracting linework.
 */
export function BackdropCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden lg:block"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="crispEdges"
        className="h-full w-full"
        fill="#FFFFFF"
      >
        {/* Left margin sparse pixel stars */}
        <rect x="116" y="132" width="3" height="3" fillOpacity="0.18" />
        <rect x="234" y="218" width="2" height="2" fillOpacity="0.14" />
        <rect x="88" y="388" width="2" height="2" fillOpacity="0.12" />
        <rect x="262" y="544" width="3" height="3" fillOpacity="0.16" />
        <rect x="148" y="712" width="2" height="2" fillOpacity="0.14" />
        {/* Tiny pixel + cross */}
        <rect x="184" y="310" width="2" height="6" fillOpacity="0.16" />
        <rect x="182" y="312" width="6" height="2" fillOpacity="0.16" />

        {/* Right margin sparse pixel stars */}
        <rect x="1312" y="114" width="3" height="3" fillOpacity="0.18" />
        <rect x="1196" y="256" width="2" height="2" fillOpacity="0.13" />
        <rect x="1348" y="438" width="2" height="2" fillOpacity="0.15" />
        <rect x="1224" y="618" width="3" height="3" fillOpacity="0.16" />
        <rect x="1294" y="758" width="2" height="2" fillOpacity="0.13" />
        {/* Tiny pixel + cross */}
        <rect x="1264" y="346" width="2" height="6" fillOpacity="0.16" />
        <rect x="1262" y="348" width="6" height="2" fillOpacity="0.16" />
      </svg>
    </div>
  );
}
