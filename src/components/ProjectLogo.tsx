import { useId } from "react";
import type { ProjectId } from "../data/portfolio";

interface ProjectLogoProps {
  projectId: ProjectId;
  size?: "sm" | "md" | "lg";
}

const SIZE_CLASSES = {
  sm: "h-7 w-7 rounded-md",
  md: "h-8 w-8 rounded-lg",
  lg: "h-10 w-10 rounded-xl",
};

function HarborGlyph({ className = "h-[82%] w-[82%]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <circle cx="32" cy="14" r="5.5" stroke="#F8FAFC" strokeWidth="3.2" />
      <circle cx="32" cy="14" r="2.3" fill="#0EA5E9" />
      <line
        x1="32"
        y1="19.5"
        x2="32"
        y2="52"
        stroke="#F8FAFC"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <line
        x1="20"
        y1="24"
        x2="44"
        y2="24"
        stroke="#F8FAFC"
        strokeWidth="3"
        strokeLinecap="square"
      />
      <line
        x1="20"
        y1="29.5"
        x2="44"
        y2="29.5"
        stroke="#E2E8F0"
        strokeWidth="3"
        strokeLinecap="square"
      />
      <line
        x1="20"
        y1="35"
        x2="44"
        y2="35"
        stroke="#CBD5E1"
        strokeWidth="3"
        strokeLinecap="square"
      />
      <path
        d="M14 40.5C15.8 48 22.8 52.5 32 52.5C41.2 52.5 48.2 48 50 40.5"
        stroke="#F8FAFC"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M11.5 43.5 14 39l4 2.8"
        stroke="#0EA5E9"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M52.5 43.5 50 39l-4 2.8"
        stroke="#0EA5E9"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BitFightGlyph({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <rect width="16" height="16" fill="#090A0C" />
      <path
        d="M3.2 4.2 7.2 8l-4 3.8"
        stroke="#D49B35"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
      <line x1="8.2" y1="11.8" x2="12.8" y2="11.8" stroke="#E4E4E7" strokeWidth="1.75" />
    </svg>
  );
}

function DropLinkGlyph({ className = "h-full w-full" }: { className?: string }) {
  const gradId = useId().replace(/:/g, "");

  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="20%" y1="5%" x2="80%" y2="95%">
          <stop offset="0%" stopColor="#55A5FF" />
          <stop offset="100%" stopColor="#1551D8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="#080C17" />
      <path d="M36 9 16 35h14l-3 20 21-29H34z" fill={`url(#${gradId})`} />
    </svg>
  );
}

export function ProjectLogo({ projectId, size = "md" }: ProjectLogoProps) {
  const sizeClass = SIZE_CLASSES[size];

  if (projectId === "harbor") {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-[#1E3350] bg-[#0B1220] ${sizeClass}`}
        aria-hidden="true"
      >
        <HarborGlyph />
      </span>
    );
  }

  if (projectId === "bitfight") {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-[#342B1A] bg-[#090A0C] ${sizeClass}`}
        aria-hidden="true"
      >
        <BitFightGlyph />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-[#315B9C]/75 bg-[#080C17] ${sizeClass}`}
      aria-hidden="true"
    >
      <DropLinkGlyph />
    </span>
  );
}

export function ProjectLogoShowcase({ projectId }: { projectId: ProjectId }) {
  if (projectId === "harbor") {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 select-none">
        <div className="flex items-center gap-3">
          <div className="flex h-13 w-13 items-center justify-center rounded-xl border border-[#1E3A5F] bg-[#0B1324] transition-colors duration-200 group-hover:border-[#38BDF8]/55">
            <HarborGlyph className="h-9 w-9" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">Harbor</span>
        </div>
        <span className="font-mono-tech rounded border border-[#1D314D] bg-[#0C1422] px-2 py-0.5 text-[10px] tracking-widest text-[#7DD3FC]">
          REDIS QUEUE
        </span>
      </div>
    );
  }

  if (projectId === "bitfight") {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 select-none">
        <div className="flex items-center gap-2.5">
          <div className="h-11 w-11 overflow-hidden rounded-xl border border-[#3B301C] bg-[#090A0C] transition-colors duration-200 group-hover:border-[#D49B35]/60">
            <BitFightGlyph />
          </div>
          <span className="font-mono-tech text-lg font-bold tracking-wider text-white">
            BITFIGHT
          </span>
        </div>
        <span className="font-mono-tech rounded border border-[#332A1A] bg-[#12100C] px-2 py-0.5 text-[10px] tracking-widest text-[#D49B35]">
          1V1 ARENA
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 select-none">
      <div className="flex items-center gap-2.5">
        <div className="h-12 w-12 overflow-hidden rounded-xl border border-[#315B9C]/80 bg-[#080C17] transition-colors duration-200 group-hover:border-[#55A5FF]/75">
          <DropLinkGlyph />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">
          droplink<span className="text-[#55A5FF]">.</span>
        </span>
      </div>
      <span className="font-mono-tech rounded border border-[#1E335A] bg-[#0B1222] px-2 py-0.5 text-[10px] tracking-wider text-[#7CB7FF]">
        P2P WEBRTC
      </span>
    </div>
  );
}
