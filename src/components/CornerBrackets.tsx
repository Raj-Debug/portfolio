interface CornerBracketsProps {
  compact?: boolean;
}

export function CornerBrackets({ compact = false }: CornerBracketsProps) {
  const sizeClass = compact ? "h-1.5 w-1.5" : "h-2 w-2";

  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2 left-2 border-t border-l border-[#454545] transition-colors duration-200 group-hover:border-white/75 ${sizeClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2 right-2 border-t border-r border-[#454545] transition-colors duration-200 group-hover:border-white/75 ${sizeClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 left-2 border-b border-l border-[#454545] transition-colors duration-200 group-hover:border-white/75 ${sizeClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 right-2 border-b border-r border-[#454545] transition-colors duration-200 group-hover:border-white/75 ${sizeClass}`}
      />
    </>
  );
}

export function RailCrosshairs() {
  return (
    <>
      <svg
        viewBox="0 0 9 9"
        width="9"
        height="9"
        aria-hidden="true"
        className="pointer-events-none absolute -top-[5px] -left-[5px] z-10 hidden text-[#4A4A4A] sm:block"
      >
        <path d="M4.5 0v9M0 4.5h9" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg
        viewBox="0 0 9 9"
        width="9"
        height="9"
        aria-hidden="true"
        className="pointer-events-none absolute -top-[5px] -right-[5px] z-10 hidden text-[#4A4A4A] sm:block"
      >
        <path d="M4.5 0v9M0 4.5h9" stroke="currentColor" strokeWidth="1" />
      </svg>
    </>
  );
}
