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
  JavaScript: {
    label: "JavaScript",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M10.5 10.5v4.3a1.7 1.7 0 0 1-3.2.8M17.2 11.4c-.3-.6-.9-.9-1.7-.9-1 0-1.7.5-1.7 1.3 0 1.8 3.5 1 3.5 3 0 .9-.8 1.5-1.9 1.5-.9 0-1.6-.4-2-1"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  "C++": {
    label: "C++",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <path
          d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M11.6 9.3a3.6 3.6 0 1 0 0 5.4M13.5 12h2.8M14.9 10.6v2.8M17.3 12h1.6"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  Python: {
    label: "Python",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <path
          d="M12 3.5c-2.8 0-3.5 1.2-3.5 2.7v1.8h4.5v1H7.2C5 9 3.8 10.4 3.8 12.6s1.1 3.4 3.2 3.4h1.5v-1.8c0-1.5 1.2-2.7 2.8-2.7h4.2c1.2 0 2-.9 2-2V6.2c0-1.6-1.3-2.7-5.5-2.7Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M12 20.5c2.8 0 3.5-1.2 3.5-2.7V16H11v-1h5.8c2.2 0 3.4-1.4 3.4-3.6S19.1 8 17 8h-1.5v1.8c0 1.5-1.2 2.7-2.8 2.7H8.5c-1.2 0-2 .9-2 2v3.3c0 1.6 1.3 2.7 5.5 2.7Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  SQL: {
    label: "SQL",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <line x1="3.5" y1="9.5" x2="20.5" y2="9.5" stroke="currentColor" strokeWidth="1.4" />
        <line x1="9.5" y1="9.5" x2="9.5" y2="19.5" stroke="currentColor" strokeWidth="1.35" />
        <line x1="15" y1="9.5" x2="15" y2="19.5" stroke="currentColor" strokeWidth="1.35" />
      </svg>
    ),
  },
  Express: {
    label: "Express",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <path
          d="M4.5 12h6.8c0-2.1-1.3-3.5-3.4-3.5S4.5 10 4.5 12.2c0 2.3 1.4 3.8 3.6 3.8 1.2 0 2.2-.5 2.8-1.3M13.5 9l6 7M19.5 9l-6 7"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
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
  JWT: {
    label: "JWT",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <path
          d="M12 3.5v4.8M12 15.7v4.8M4.6 7.8l4.2 2.4M15.2 13.8l4.2 2.4M19.4 7.8l-4.2 2.4M8.8 13.8l-4.2 2.4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  Monaco: {
    label: "Monaco",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" aria-hidden="true">
        <path
          d="M9 5.5c-1.4 0-2 .8-2 2v3c0 .9-.6 1.5-1.5 1.5.9 0 1.5.6 1.5 1.5v3c0 1.2.6 2 2 2M15 5.5c1.4 0 2 .8 2 2v3c0 .9.6 1.5 1.5 1.5-.9 0-1.5.6-1.5 1.5v3c0 1.2-.6 2-2 2"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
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
      translate="no"
      className="font-mono-tech inline-flex h-3.5 min-w-3.5 shrink-0 items-center justify-center px-0.5 text-[10px] font-semibold leading-none tracking-tight text-[#E5E5E5]"
      aria-hidden="true"
    >
      {entry.label}
    </span>
  );
}
