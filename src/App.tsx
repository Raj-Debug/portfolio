import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Layers, Mail, X } from "lucide-react";
import { BackdropCanvas } from "./components/BackdropCanvas";
import { GitHubIcon, LeetCodeIcon } from "./components/BrandIcons";
import { CornerBrackets, RailCrosshairs } from "./components/CornerBrackets";
import { ProjectLogoShowcase } from "./components/ProjectLogo";
import { ProjectModal } from "./components/ProjectModal";
import { ScrollMinimap } from "./components/ScrollMinimap";
import { TechIcon } from "./components/TechIcon";
import {
  PROJECTS,
  PROFILE,
  STACK_CATEGORIES,
  TECH_FACTS,
  type ProjectItem,
} from "./data/portfolio";

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [funFact] = useState(
    () => TECH_FACTS[Math.floor(Math.random() * TECH_FACTS.length)]
  );
  const copyTimerRef = useRef<number | null>(null);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(() => {
    const param = new URLSearchParams(window.location.search).get("project");
    return PROJECTS.find((p) => p.id === param) ?? null;
  });

  const projectTechCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of PROJECTS) {
      for (const tech of project.stack) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }
    return counts;
  }, []);

  const syncUrlParams = useCallback((projectId: string | null) => {
    const url = new URL(window.location.href);
    if (projectId) url.searchParams.set("project", projectId);
    else url.searchParams.delete("project");
    window.history.replaceState({}, "", url.toString());
  }, []);

  const openProject = useCallback(
    (project: ProjectItem) => {
      setSelectedProject(project);
      syncUrlParams(project.id);
    },
    [syncUrlParams]
  );

  const closeProject = useCallback(() => {
    setSelectedProject(null);
    syncUrlParams(null);
  }, [syncUrlParams]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.open(`mailto:${PROFILE.email}`, "_blank", "noreferrer");
    }
  }, []);

  const toggleTechFilter = useCallback((techName: string) => {
    setSelectedTech((prev) => (prev === techName ? null : techName));
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0 });
  }, []);

  // Scroll tracking for monochrome hairline & left minimap
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while architecture modal is open
  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject]);

  // Keyboard shortcuts ([T] Top, [C] Copy email)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || selectedProject) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "t" || e.key === "T") {
        scrollToTop();
      } else if (e.key === "c" || e.key === "C") {
        void copyEmail();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, [copyEmail, scrollToTop, selectedProject]);

  return (
    <div id="top" className="relative min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      <BackdropCanvas />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#141414] focus:px-3 focus:py-1.5 focus:text-xs focus:text-white"
      >
        Skip to content
      </a>

      {/* Top monochrome scroll hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] bg-[#181818]"
      >
        <div
          className="h-full origin-left bg-white transition-transform duration-100"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Silent Monochrome Left Wayfinder (desktop lg+) */}
      <ScrollMinimap scrollProgress={scrollProgress} />

      {/* Centered Monochrome Architectural Rail */}
      <main
        id="main-content"
        className="hero-rail-sheen relative z-10 mx-auto min-h-screen max-w-[780px] bg-[#0A0A0A] sm:border-x sm:border-[#1E1E1E]"
      >
        {/* 1. Hero */}
        <section
          aria-labelledby="hero-name"
          className="hero-arrive relative overflow-hidden px-5 pt-11 pb-10 sm:px-7 sm:pt-14 sm:pb-11"
        >
          {/* Architectural background contour behind Hero */}
          <svg
            viewBox="0 0 780 220"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="hero-backdrop-fade pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <circle cx="620" cy="110" r="95" stroke="rgba(255,255,255,0.065)" strokeWidth="1" />
            <circle
              cx="620"
              cy="110"
              r="148"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
              strokeDasharray="3 6"
            />
            <circle cx="620" cy="110" r="205" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
            <circle
              cx="620"
              cy="110"
              r="268"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="1"
              strokeDasharray="2 8"
            />
            <line x1="360" y1="110" x2="780" y2="110" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
            <line x1="620" y1="0" x2="620" y2="220" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
            <circle cx="620" cy="110" r="2" fill="rgba(255,255,255,0.22)" />
          </svg>

          <div className="relative z-10 flex items-center gap-4 sm:gap-5">
            <div className="card-specular h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#2C2C2C] bg-[#111111] ring-1 ring-white/[0.06] ring-offset-[3px] ring-offset-[#0A0A0A] sm:h-24 sm:w-24">
              <img
                src="/avatar.jpg"
                alt="Raj Karan Singh"
                width={96}
                height={96}
                fetchPriority="high"
                className="h-full w-full scale-[1.08] object-cover object-top"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h1
                id="hero-name"
                className="text-xl font-bold tracking-tight text-white sm:text-2xl"
              >
                {PROFILE.name}
              </h1>

              <p className="mt-1 text-sm text-[#A3A3A3] sm:text-base">
                {PROFILE.bio}
              </p>

              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <a
                  href="https://github.com/Raj-Debug"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile (Raj-Debug)"
                  className="btn-tactile card-specular inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#111111] px-2.5 py-1 text-xs text-[#D4D4D4] hover:border-white/55 hover:bg-[#161616] hover:text-white"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://leetcode.com/u/caughtandbowled/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode profile (caughtandbowled)"
                  className="btn-tactile card-specular inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#111111] px-2.5 py-1 text-xs text-[#D4D4D4] hover:border-white/55 hover:bg-[#161616] hover:text-white"
                >
                  <LeetCodeIcon className="h-3.5 w-3.5" />
                  <span>caughtandbowled</span>
                </a>

                <a
                  href={`mailto:${PROFILE.email}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Email ${PROFILE.name} (${PROFILE.email})`}
                  title={PROFILE.email}
                  className="btn-tactile card-specular inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#111111] px-2.5 py-1 text-xs text-[#D4D4D4] hover:border-white/55 hover:bg-[#161616] hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mail</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Projects */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="relative border-t border-[#1E1E1E] px-5 pt-9 pb-10 sm:px-7 sm:pt-10 sm:pb-11"
        >
          <RailCrosshairs />
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <h2
              id="projects-heading"
              className="text-base font-semibold tracking-tight text-white"
            >
              Projects
            </h2>
            <div
              className="h-[1px] flex-1 bg-gradient-to-r from-[#282828] to-transparent"
              aria-hidden="true"
            />

            {selectedTech && (
              <button
                type="button"
                onClick={() => setSelectedTech(null)}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-lg border border-[#2E2E2E] bg-[#151515] px-2.5 py-1 text-xs text-[#D4D4D4] hover:border-white/55 hover:text-white"
              >
                <span>Filtered by {selectedTech}</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-col gap-4">
            {PROJECTS.map((project) => {
              const matchesFilter =
                !selectedTech || project.stack.includes(selectedTech);

              return (
                <article
                  key={project.id}
                  className={`card-specular group rounded-2xl border p-3.5 transition-[border-color,background-color,opacity] duration-200 sm:p-4 ${
                    selectedTech && matchesFilter
                      ? "border-white/55 bg-gradient-to-br from-[#161616] via-[#131313] to-[#0F0F0F]"
                      : matchesFilter
                        ? "border-[#242424] bg-gradient-to-br from-[#141414] via-[#111111] to-[#0D0D0D] hover:border-[#424242] hover:from-[#161616] hover:via-[#131313]"
                        : "border-[#1D1D1D] bg-[#0D0D0D] opacity-45"
                  }`}
                >
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center md:gap-5">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      onPointerMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                        e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
                      }}
                      aria-label={`Inspect ${project.name} architecture`}
                      className="btn-tactile blueprint-grid relative md:col-span-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#242424] p-4 text-left group-hover:border-white/40"
                    >
                      <span
                        aria-hidden="true"
                        className="blueprint-spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <CornerBrackets compact />
                      <ProjectLogoShowcase projectId={project.id} />
                    </button>

                    <div className="flex flex-col justify-between gap-3 md:col-span-7">
                      <div>
                        <h3 className="font-serif-editorial italic text-2xl font-normal leading-none tracking-[-0.015em] text-white sm:text-[26px]">
                          {project.name}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
                          {project.tagline}
                        </p>
                      </div>

                      <ul aria-label="Technologies" className="flex flex-wrap items-center gap-1.5">
                        {project.stack.map((tech) => {
                          const isHighlighted = selectedTech === tech;
                          return (
                            <li key={tech} className="group/tech relative">
                              <button
                                type="button"
                                aria-pressed={isHighlighted}
                                aria-label={`Filter projects by ${tech}`}
                                onClick={() => toggleTechFilter(tech)}
                                className={`btn-tactile inline-flex items-center rounded-md border p-1.5 ${
                                  isHighlighted
                                    ? "border-white bg-white/15 text-white"
                                    : "border-[#242424] bg-[#161616] text-[#D4D4D4] hover:border-white/45 hover:text-white"
                                }`}
                              >
                                <TechIcon name={tech} className="h-3.5 w-3.5" />
                              </button>
                              <span
                                aria-hidden="true"
                                className="font-mono-tech pointer-events-none absolute -top-7 left-1/2 z-20 -translate-x-1/2 rounded border border-[#2E2E2E] bg-[#141414] px-1.5 py-0.5 text-[10px] whitespace-nowrap text-[#E5E5E5] opacity-0 shadow-lg transition-opacity duration-150 group-hover/tech:opacity-100 group-focus-within/tech:opacity-100"
                              >
                                {tech}
                              </span>
                            </li>
                          );
                        })}
                      </ul>

                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-tactile card-specular inline-flex items-center gap-1 rounded-lg border border-white/75 bg-white/10 px-3 py-1 text-xs font-medium text-white hover:border-white hover:bg-white/20"
                          >
                            Live
                            <ArrowUpRight className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                          </a>
                        )}
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-tactile card-specular inline-flex items-center gap-1 rounded-lg border border-[#2C2C2C] bg-[#161616] px-3 py-1 text-xs text-[#D4D4D4] hover:border-white/50 hover:text-white"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                        <button
                          type="button"
                          onClick={() => openProject(project)}
                          className="btn-tactile inline-flex items-center gap-1 rounded-lg border border-[#2C2C2C] bg-transparent px-3 py-1 text-xs text-[#A3A3A3] hover:border-white/50 hover:text-white"
                        >
                          <Layers className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                          Architecture
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Stack */}
        <section
          id="stack"
          aria-labelledby="stack-heading"
          className="relative border-t border-[#1E1E1E] px-5 pt-9 pb-10 sm:px-7 sm:pt-10 sm:pb-11"
        >
          <RailCrosshairs />
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <h2
              id="stack-heading"
              className="text-base font-semibold tracking-tight text-white"
            >
              Stack
            </h2>
            <div
              className="h-[1px] flex-1 bg-gradient-to-r from-[#282828] to-transparent"
              aria-hidden="true"
            />
            <span className="text-xs text-[#8E8E8E]">
              Click a tool to filter projects
            </span>
          </div>

          <div className="card-specular divide-y divide-[#222222] rounded-2xl border border-[#242424] bg-gradient-to-b from-[#141414] to-[#101010]">
            {STACK_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="group/row flex flex-col gap-3 px-4 py-3.5 transition-colors duration-150 hover:bg-white/[0.015] sm:flex-row sm:items-center sm:gap-6 sm:px-5"
              >
                <span className="w-32 shrink-0 text-xs font-medium text-[#8E8E8E] transition-colors duration-150 group-hover/row:text-[#B5B5B5]">
                  {category.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {category.items.map((item) => {
                    const projectCount = projectTechCounts.get(item.name) ?? 0;
                    const isFilterable = projectCount > 0;
                    const isActive = selectedTech === item.name;

                    if (isFilterable) {
                      return (
                        <button
                          key={item.name}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => toggleTechFilter(item.name)}
                          className={`btn-tactile inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs ${
                            isActive
                              ? "border-white bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                              : "border-[#2A2A2A] bg-[#161616] text-[#EBEBEB] hover:border-white/55"
                          }`}
                        >
                          <TechIcon name={item.iconKey} className="h-3.5 w-3.5" />
                          <span>{item.name}</span>
                        </button>
                      );
                    }

                    return (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#222222] bg-[#151515] px-2.5 py-1 text-xs text-[#CCCCCC]"
                      >
                        <TechIcon name={item.iconKey} className="h-3.5 w-3.5" />
                        <span>{item.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Fun Tech Fact (no section heading or internal heading) */}
        <section
          id="fun-tech-fact"
          aria-label="Here's a fun tech fact"
          className="relative border-t border-[#1E1E1E] px-5 pt-9 pb-10 sm:px-7 sm:pt-10 sm:pb-11"
        >
          <RailCrosshairs />
          <div className="card-specular fact-card-surface relative overflow-hidden rounded-2xl border border-[#242424] p-5 sm:p-6">
            {/* Quiet geometric backdrop curve inside bottom-right corner */}
            <svg
              viewBox="0 0 180 120"
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 h-28 w-44 opacity-60"
              fill="none"
            >
              <circle cx="164" cy="112" r="54" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <circle
                cx="164"
                cy="112"
                r="86"
                stroke="rgba(255,255,255,0.035)"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
            </svg>

            <span className="font-serif-editorial relative z-10 italic text-lg leading-none text-[#8E8E8E]">
              here&apos;s a fun tech fact
            </span>

            <p className="relative z-10 mt-3 max-w-[68ch] text-sm leading-relaxed text-[#E5E5E5] sm:text-[15px]">
              {funFact}
            </p>
          </div>
        </section>

        {/* Minimal B&W Utility Endcap */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-[#1E1E1E] px-5 py-5 sm:px-7">
          <RailCrosshairs />
          <button
            type="button"
            aria-live="polite"
            onClick={() => void copyEmail()}
            className="btn-tactile font-mono-tech inline-flex items-center gap-2 rounded-lg border border-transparent px-1.5 py-1 text-xs text-[#9A9A9A] hover:border-[#242424] hover:bg-[#111111] hover:text-white"
          >
            {copiedEmail ? (
              <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copiedEmail ? "Copied rajkaransinghpc@gmail.com" : PROFILE.email}</span>
            <kbd className="hidden rounded border border-[#262626] bg-[#141414] px-1.5 py-0.5 text-[10px] text-[#8E8E8E] sm:inline">
              C
            </kbd>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-tactile font-mono-tech inline-flex items-center gap-1.5 rounded-lg border border-transparent px-1.5 py-1 text-xs text-[#9A9A9A] hover:border-[#242424] hover:bg-[#111111] hover:text-white"
          >
            <kbd className="hidden rounded border border-[#262626] bg-[#141414] px-1.5 py-0.5 text-[10px] text-[#8E8E8E] sm:inline">
              T
            </kbd>
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </main>

      {/* Translucent Frosted Architecture Modal */}
      <ProjectModal project={selectedProject} onClose={closeProject} />
    </div>
  );
}
