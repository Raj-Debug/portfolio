import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Layers, Mail, X } from "lucide-react";
import { BackdropCanvas } from "./components/BackdropCanvas";
import { GitHubIcon, LeetCodeIcon } from "./components/BrandIcons";
import { RailCrosshairs } from "./components/CornerBrackets";
import {
  PixelBand,
  PixelCornerCluster,
  PixelSteppedRule,
} from "./components/PixelAccent";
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

  // Scroll tracking for top pixel bar & left wayfinder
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
    <div id="top" className="relative min-h-screen bg-[#FAFCFF] text-[#0A2463]">
      <BackdropCanvas />

      <a
        href="#main-content"
        className="font-pixel sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:border-2 focus:border-[#0A2463] focus:bg-white focus:px-3 focus:py-1.5 focus:text-xs focus:text-[#0A2463]"
      >
        Skip to content
      </a>

      {/* Top ink-blue pixel progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[3px] bg-[#E3ECFF]"
      >
        <div
          className="h-full origin-left bg-[#1649C4] transition-transform duration-100"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Silent Ink-Blue Left Wayfinder (desktop lg+) */}
      <ScrollMinimap scrollProgress={scrollProgress} />

      {/* Centered Crisp White & Ink-Blue Sheet */}
      <main
        id="main-content"
        className="paper-rail-wash relative z-10 mx-auto min-h-screen max-w-[780px] bg-white sm:border-x sm:border-[#C7D6FA]"
      >
        {/* 1. Hero */}
        <section
          aria-labelledby="hero-name"
          className="relative overflow-hidden px-5 pt-15 pb-10 sm:px-7 sm:pt-[72px] sm:pb-11"
        >
          <PixelBand edge="top" />

          <div className="relative z-10 flex items-center gap-4 sm:gap-5">
            <div className="h-[88px] w-[88px] shrink-0 border-2 border-[#0A2463] bg-white p-[3px] shadow-[3px_3px_0_#DCE6FE] sm:h-[104px] sm:w-[104px]">
              <div className="h-full w-full overflow-hidden">
                <img
                  src="/avatar.jpg"
                  alt="Raj Karan Singh"
                  width={96}
                  height={96}
                  fetchPriority="high"
                  className="h-full w-full scale-[1.08] object-cover object-top"
                />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <h1
                id="hero-name"
                className="font-pixel text-[26px] font-bold leading-none tracking-[-0.015em] text-[#0A2463] sm:text-[32px]"
              >
                {PROFILE.name}
              </h1>

              <p className="mt-1.5 text-sm text-[#284387] sm:text-base">
                {PROFILE.bio}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href="https://github.com/Raj-Debug"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile (Raj-Debug)"
                  className="btn-pixel font-pixel inline-flex items-center gap-1.5 border border-[#96B4F9] bg-[#F4F7FF] px-2.5 py-1 text-xs font-medium text-[#0A2463] shadow-[2px_2px_0_#DCE6FE] hover:border-[#0A2463] hover:bg-[#0A2463] hover:text-white"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://leetcode.com/u/caughtandbowled/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode profile (caughtandbowled)"
                  className="btn-pixel font-pixel inline-flex items-center gap-1.5 border border-[#96B4F9] bg-[#F4F7FF] px-2.5 py-1 text-xs font-medium text-[#0A2463] shadow-[2px_2px_0_#DCE6FE] hover:border-[#0A2463] hover:bg-[#0A2463] hover:text-white"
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
                  className="btn-pixel font-pixel inline-flex items-center gap-1.5 border border-[#96B4F9] bg-[#F4F7FF] px-2.5 py-1 text-xs font-medium text-[#0A2463] shadow-[2px_2px_0_#DCE6FE] hover:border-[#0A2463] hover:bg-[#0A2463] hover:text-white"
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
          className="relative border-t border-[#C7D6FA] px-5 pt-9 pb-10 sm:px-7 sm:pt-10 sm:pb-11"
        >
          <RailCrosshairs />
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <h2
              id="projects-heading"
              className="font-pixel text-xl font-bold tracking-[-0.01em] text-[#0A2463]"
            >
              Projects
            </h2>
            <PixelSteppedRule />

            {selectedTech && (
              <button
                type="button"
                onClick={() => setSelectedTech(null)}
                className="btn-pixel font-pixel inline-flex items-center gap-1.5 border border-[#0A2463] bg-[#0A2463] px-2.5 py-1 text-xs font-medium text-white shadow-[2px_2px_0_#A6BFF9] hover:bg-[#1649C4]"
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
                  className={`group border p-3.5 transition-[border-color,background-color,box-shadow,opacity] duration-200 sm:p-4 ${
                    selectedTech && matchesFilter
                      ? "border-2 border-[#0A2463] bg-white shadow-[4px_4px_0_#BFD2FC]"
                      : matchesFilter
                        ? "pixel-card border-[#B5C9F7] bg-white hover:border-[#1649C4]"
                        : "border-[#DCE6FE] bg-[#FAFCFF] opacity-45"
                  }`}
                >
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center md:gap-5">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      aria-label={`Inspect ${project.name} architecture`}
                      className="btn-pixel relative md:col-span-5 aspect-[16/10] w-full overflow-hidden border border-[#C7D6FA] bg-[#F4F7FF] p-4 text-left group-hover:border-[#1649C4]"
                    >
                      <ProjectLogoShowcase projectId={project.id} />
                    </button>

                    <div className="flex flex-col justify-between gap-3 md:col-span-7">
                      <div>
                        <h3 className="font-pixel text-2xl font-bold leading-none tracking-[-0.015em] text-[#0A2463] sm:text-[26px]">
                          {project.name}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[#284387]">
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
                                className={`btn-pixel inline-flex items-center border p-1.5 ${
                                  isHighlighted
                                    ? "border-[#0A2463] bg-[#0A2463] text-white"
                                    : "border-[#C7D6FA] bg-[#F4F7FF] text-[#0A2463] hover:border-[#1649C4] hover:bg-[#E5EEFF]"
                                }`}
                              >
                                <TechIcon name={tech} className="h-3.5 w-3.5" />
                              </button>
                              <span
                                aria-hidden="true"
                                className="font-pixel pointer-events-none absolute -top-7 left-1/2 z-20 -translate-x-1/2 border border-[#0A2463] bg-[#0A2463] px-1.5 py-0.5 text-[11px] leading-none whitespace-nowrap text-white opacity-0 shadow-[2px_2px_0_#C7D6FA] transition-opacity duration-150 group-hover/tech:opacity-100 group-focus-within/tech:opacity-100"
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
                            className="btn-pixel font-pixel inline-flex items-center gap-1 border border-[#0A2463] bg-[#0A2463] px-3 py-1 text-xs font-semibold text-white shadow-[2px_2px_0_#B3C9FA] hover:border-[#1649C4] hover:bg-[#1649C4]"
                          >
                            Live
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-pixel font-pixel inline-flex items-center gap-1 border border-[#96B4F9] bg-white px-3 py-1 text-xs font-medium text-[#0A2463] shadow-[2px_2px_0_#DCE6FE] hover:border-[#0A2463] hover:bg-[#EEF4FF]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                        <button
                          type="button"
                          onClick={() => openProject(project)}
                          className="btn-pixel font-pixel inline-flex items-center gap-1 border border-[#96B4F9] bg-[#F4F7FF] px-3 py-1 text-xs font-medium text-[#0A2463] shadow-[2px_2px_0_#DCE6FE] hover:border-[#0A2463] hover:bg-[#E5EEFF]"
                        >
                          <Layers className="h-3.5 w-3.5 text-[#1649C4]" aria-hidden="true" />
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
          className="relative border-t border-[#C7D6FA] px-5 pt-9 pb-10 sm:px-7 sm:pt-10 sm:pb-11"
        >
          <RailCrosshairs />
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <h2
              id="stack-heading"
              className="font-pixel text-xl font-bold tracking-[-0.01em] text-[#0A2463]"
            >
              Stack
            </h2>
            <PixelSteppedRule />
            <span className="text-xs font-medium text-[#3D589C]">
              Click a tool to filter projects
            </span>
          </div>

          <div className="pixel-card divide-y divide-[#DCE6FE] border border-[#B5C9F7] bg-white">
            {STACK_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="group/row flex flex-col gap-3 px-4 py-3.5 transition-colors duration-150 hover:bg-[#F7FAFF] sm:flex-row sm:items-center sm:gap-6 sm:px-5"
              >
                <span className="font-pixel w-32 shrink-0 text-[13px] font-semibold text-[#3D589C] transition-colors duration-150 group-hover/row:text-[#0A2463]">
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
                          className={`btn-pixel inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs font-medium ${
                            isActive
                              ? "border-[#0A2463] bg-[#0A2463] text-white shadow-[2px_2px_0_#A6BFF9]"
                              : "border-[#B5C9F7] bg-[#F4F7FF] text-[#0A2463] hover:border-[#1649C4] hover:bg-[#E5EEFF]"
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
                        className="inline-flex items-center gap-1.5 border border-[#D7E2FD] bg-[#F8FAFF] px-2.5 py-1 text-xs text-[#284387]"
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

        {/* 4. Fun Tech Fact (no section heading or date tag) */}
        <section
          id="fun-tech-fact"
          aria-label="Here's a fun tech fact"
          className="relative border-t border-[#C7D6FA] px-5 pt-9 pb-10 sm:px-7 sm:pt-10 sm:pb-11"
        >
          <RailCrosshairs />
          <div className="pixel-card relative overflow-hidden border border-[#B5C9F7] bg-[#F6F9FF] p-5 sm:p-6">
            <PixelCornerCluster />

            <span className="font-pixel relative z-10 text-base font-semibold leading-none text-[#1649C4]">
              here&apos;s a fun tech fact
            </span>

            <p className="relative z-10 mt-3 max-w-[68ch] text-sm leading-relaxed text-[#0A2463] sm:text-[15px]">
              {funFact}
            </p>
          </div>
        </section>

        {/* Ink-Blue Pixel Horizon Footer */}
        <footer className="relative border-t border-[#C7D6FA] border-b-4 border-b-[#0A2463] px-5 pt-5 pb-14 sm:px-7 sm:pt-6 sm:pb-16">
          <RailCrosshairs />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <PixelBand edge="bottom" />
          </div>
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              aria-live="polite"
              onClick={() => void copyEmail()}
              className="btn-pixel font-mono-tech inline-flex items-center gap-2 border border-transparent px-1.5 py-1 text-xs text-[#284387] hover:border-[#B5C9F7] hover:bg-[#F4F7FF] hover:text-[#0A2463]"
            >
              {copiedEmail ? (
                <Check className="h-3.5 w-3.5 text-[#1649C4]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#1649C4]" aria-hidden="true" />
              )}
              <span>{copiedEmail ? "Copied rajkaransinghpc@gmail.com" : PROFILE.email}</span>
              <kbd className="font-pixel hidden border border-[#B5C9F7] bg-[#F4F7FF] px-1.5 py-0.5 text-[10px] text-[#1649C4] sm:inline">
                C
              </kbd>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="btn-pixel font-mono-tech inline-flex items-center gap-1.5 border border-transparent px-1.5 py-1 text-xs text-[#284387] hover:border-[#B5C9F7] hover:bg-[#F4F7FF] hover:text-[#0A2463]"
            >
              <kbd className="font-pixel hidden border border-[#B5C9F7] bg-[#F4F7FF] px-1.5 py-0.5 text-[10px] text-[#1649C4] sm:inline">
                T
              </kbd>
              <span className="font-pixel text-xs font-semibold">Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#1649C4]" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </main>

      {/* Translucent Paper Architecture Modal */}
      <ProjectModal project={selectedProject} onClose={closeProject} />
    </div>
  );
}
