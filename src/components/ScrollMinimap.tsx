import { useEffect, useState } from "react";

interface SectionAnchor {
  id: string;
  label: string;
}

const SECTIONS: SectionAnchor[] = [
  { id: "top", label: "Top" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "fun-tech-fact", label: "Fact" },
];

const TOTAL_TICKS = 14;

const ANCHOR_TICKS: Record<number, { id: string; label: string }> = {
  0: SECTIONS[0],
  4: SECTIONS[1],
  9: SECTIONS[2],
  13: SECTIONS[3],
};

export function ScrollMinimap({ scrollProgress }: { scrollProgress: number }) {
  const [activeId, setActiveId] = useState<string>("top");

  useEffect(() => {
    const updateActive = () => {
      const y = window.scrollY + window.innerHeight * 0.32;
      let current = "top";
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= y) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  const activeTickFloat = scrollProgress * (TOTAL_TICKS - 1);

  const jumpTo = (tickIndex: number) => {
    const anchor = ANCHOR_TICKS[tickIndex];
    const targetId =
      anchor?.id ??
      SECTIONS[
        Math.min(
          SECTIONS.length - 1,
          Math.floor((tickIndex / TOTAL_TICKS) * SECTIONS.length)
        )
      ].id;
    const el = document.getElementById(targetId);
    if (targetId === "top" || !el) {
      window.scrollTo({ top: 0 });
      return;
    }
    el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Section progress"
      className="group/nav fixed top-1/2 left-5 z-30 hidden -translate-y-1/2 flex-col items-start gap-[7px] lg:flex"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 bottom-1 left-0 w-[1px] bg-[#D1DFFE]"
      />
      {Array.from({ length: TOTAL_TICKS }, (_, idx) => {
        const dist = Math.abs(idx - activeTickFloat);
        const weight = Math.max(0, 1 - dist / 2.4);
        const widthPx = Math.round(9 + weight * 16);
        const anchor = ANCHOR_TICKS[idx];
        const mappedSection =
          anchor ??
          SECTIONS[
            Math.min(
              SECTIONS.length - 1,
              Math.floor((idx / TOTAL_TICKS) * SECTIONS.length)
            )
          ];
        const isCurrent = activeId === mappedSection.id && weight > 0.6;

        return (
          <button
            key={idx}
            type="button"
            onClick={() => jumpTo(idx)}
            aria-label={`Jump to ${mappedSection.label}`}
            className="btn-pixel relative flex h-2.5 items-center gap-2"
          >
            <span
              className="block transition-[width,height,background-color] duration-150"
              style={{
                width: `${widthPx}px`,
                height: isCurrent || weight > 0.65 ? "2px" : "1px",
                backgroundColor:
                  isCurrent || weight > 0.65
                    ? "#0A2463"
                    : weight > 0.25
                      ? "#1649C4"
                      : anchor
                        ? "#8EAEEB"
                        : "#C5D6FB",
              }}
            />
            {anchor && (
              <span
                className={`font-mono-tech pointer-events-none border border-[#C7D6FA] bg-white px-1.5 py-0.5 text-[10px] leading-none tracking-wide transition-opacity duration-150 group-hover/nav:opacity-100 group-focus-within/nav:opacity-100 ${
                  activeId === anchor.id
                    ? "border-[#0A2463] font-semibold text-[#0A2463]"
                    : "text-[#3D589C]"
                } opacity-0`}
              >
                {anchor.label}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
