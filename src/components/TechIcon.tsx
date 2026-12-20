import type { ReactNode } from "react";

interface TechIconProps {
  name: string;
  className?: string;
}

const MONO_MARKS: Record<string, { label: string; svg?: ReactNode }> = {
  React: {
    label: "React",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="currentColor"
          strokeWidth="1.4"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="currentColor"
          strokeWidth="1.4"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
  },
  "Node.js": {
    label: "Node.js",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <path
          d="M12 2.5 20.2 7.2v9.6L12 21.5l-8.2-4.7V7.2L12 2.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 14.8V9.2l5 5.6V9.2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  Redis: {
    label: "Redis",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <path
          d="M12 4 20 7.5 12 11 4 7.5 12 4Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M4 12l8 3.5L20 12M4 16.5 12 20l8-3.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  PostgreSQL: {
    label: "PostgreSQL",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M5 6.5v5.5c0 1.65 3.13 3 7 3s7-1.35 7-3V6.5"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M5 12v5.5c0 1.65 3.13 3 7 3s7-1.35 7-3V12"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    ),
  },
  MongoDB: {
    label: "MongoDB",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <path
          d="M12 3c2.8 3.2 4.5 6.4 4.5 9.8 0 3.2-1.8 5.6-4.5 7.4-2.7-1.8-4.5-4.2-4.5-7.4C7.5 9.4 9.2 6.2 12 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M12 10v11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  "Socket.IO": {
    label: "Socket.IO",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M13.2 7.2 8.8 12.6h3.4l-1.4 4.2 4.4-5.4h-3.4l1.4-4.2Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  WebRTC: {
    label: "WebRTC",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <circle cx="6" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="6.5" r="2.6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="17.5" r="2.6" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M8.4 10.9 15.6 7.6M8.4 13.1l7.2 3.3"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  Docker: {
    label: "Docker",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <path
          d="M4 13.5h16.2c-.5 3.8-3.4 6-7.8 6-4.7 0-8-2.2-8.4-6Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <rect x="6" y="9.5" width="3" height="2.6" stroke="currentColor" strokeWidth="1.2" />
        <rect x="10" y="9.5" width="3" height="2.6" stroke="currentColor" strokeWidth="1.2" />
        <rect x="14" y="9.5" width="3" height="2.6" stroke="currentColor" strokeWidth="1.2" />
        <rect x="10" y="6" width="3" height="2.6" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  Lua: {
    label: "Lua",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <circle cx="11.5" cy="12.5" r="7" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="14" cy="10" r="1.7" fill="currentColor" />
        <circle cx="19" cy="5.5" r="1.6" fill="currentColor" />
      </svg>
    ),
  },
  JavaScript: { label: "JS" },
  "C++": { label: "C++" },
  Python: { label: "Py" },
  SQL: { label: "SQL" },
  Express: { label: "ex" },
  Tailwind: {
    label: "Tailwind CSS",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <path
          d="M7 10.5c1-2.5 3-3.5 5-2.5 1.3.6 2 1.8 3.2 2.2 1.2.4 2.4-.2 3.3-1.7-1 2.5-3 3.5-5 2.5-1.3-.6-2-1.8-3.2-2.2-1.2-.4-2.4.2-3.3 1.7Zm-3 5c1-2.5 3-3.5 5-2.5 1.3.6 2 1.8 3.2 2.2 1.2.4 2.4-.2 3.3-1.7-1 2.5-3 3.5-5 2.5-1.3-.6-2-1.8-3.2-2.2-1.2-.4-2.4.2-3.3 1.7Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  Vite: {
    label: "Vite",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <path
          d="M19.5 5 12 20 4.5 5l7.5 2.5L19.5 5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  JWT: { label: "JWT" },
  Monaco: { label: "{}" },
  LLMs: {
    label: "LLMs",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <path
          d="M12 3.5 14.2 9.8 20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.2L12 3.5Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  RAG: {
    label: "RAG",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <rect x="3.5" y="4.5" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
        <rect x="3.5" y="13" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M10 7.75h4.5v4.25m-4.5 4.25h4.5V12h6"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  Pydantic: {
    label: "Pydantic",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <path
          d="M8.5 5H7a2 2 0 0 0-2 2v3.5L3.5 12 5 13.5V17a2 2 0 0 0 2 2h1.5M15.5 5H17a2 2 0 0 1 2 2v3.5l1.5 1.5L19 13.5V17a2 2 0 0 1-2 2h-1.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="m9.5 12.2 1.8 1.8 3.4-3.8"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  pgvector: {
    label: "pgvector",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="6.5" ry="2.6" stroke="currentColor" strokeWidth="1.4" />
        <path d="M5.5 6.5v11c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6v-11" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="12" cy="13.5" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
};

export function TechIcon({ name, className = "h-4 w-4" }: TechIconProps) {
  const entry = MONO_MARKS[name] || { label: name.slice(0, 3) };

  if (entry.svg) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center text-[#E5E5E5] ${className}`}
        aria-hidden="true"
      >
        {entry.svg}
      </span>
    );
  }

  return (
    <span
      className={`font-mono-tech inline-flex shrink-0 items-center justify-center rounded border border-[#2E2E2E] bg-[#161616] px-1 text-[9px] font-semibold tracking-tight text-[#D4D4D4] ${className}`}
      aria-hidden="true"
    >
      {entry.label}
    </span>
  );
}
