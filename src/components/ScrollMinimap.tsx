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
    const sectionIdx = Math.min(
      SECTIONS.length - 1,
      Math.floor((tickIndex / TOTAL_TICKS) * SECTIONS.length)
    );
    const targetId = SECTIONS[sectionIdx].id;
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
      className="fixed top-1/2 left-5 z-30 hidden -translate-y-1/2 flex-col items-start gap-[7px] lg:flex"
    >
      {Array.from({ length: TOTAL_TICKS }, (_, idx) => {
        const dist = Math.abs(idx - activeTickFloat);
        const weight = Math.max(0, 1 - dist / 2.4);
        const widthPx = Math.round(9 + weight * 16);
        const sectionIdx = Math.min(
          SECTIONS.length - 1,
          Math.floor((idx / TOTAL_TICKS) * SECTIONS.length)
        );
        const mappedSection = SECTIONS[sectionIdx];
        const isCurrent = activeId === mappedSection.id && weight > 0.6;

        return (
          <button
            key={idx}
            type="button"
            onClick={() => jumpTo(idx)}
            aria-label={`Jump to ${mappedSection.label}`}
            className="btn-tactile flex h-2.5 items-center"
          >
            <span
              className="block h-[1px] transition-[width,background-color] duration-150"
              style={{
                width: `${widthPx}px`,
                backgroundColor:
                  isCurrent || weight > 0.65
                    ? "#FFFFFF"
                    : weight > 0.25
                      ? "#8A8A8A"
                      : "#2B2B2B",
              }}
            />
          </button>
        );
      })}
    </nav>
  );
}
