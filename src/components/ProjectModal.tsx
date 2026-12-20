import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Layers, X } from "lucide-react";
import type { ProjectItem } from "../data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { ProjectBlueprint } from "./ProjectBlueprint";
import { ProjectLogo } from "./ProjectLogo";
import { TechIcon } from "./TechIcon";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setActiveStageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const raf = window.requestAnimationFrame(() => closeBtnRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(raf);
      previousFocusRef.current?.focus();
    };
  }, [project]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveStageIdx((prev) => (prev + 1) % project.stages.length);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveStageIdx((prev) => (prev - 1 + project.stages.length) % project.stages.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const activeStage = project.stages[activeStageIdx] || project.stages[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-scroll modal-materialize relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#2C2C2C] bg-[#101010] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_80px_rgba(0,0,0,0.8)]">
        {/* Frosted Header */}
        <div className="modal-header-frosted sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <ProjectLogo projectId={project.id} size="lg" />
            <div className="min-w-0">
              <h2
                id="project-modal-title"
                className="font-serif-editorial italic text-2xl font-normal leading-none tracking-[-0.015em] text-white"
              >
                {project.name}
              </h2>
              <p className="mt-1 text-sm text-[#A3A3A3]">{project.role}</p>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project architecture view"
            className="btn-tactile rounded-lg border border-[#242424] bg-[#151515] p-1.5 text-[#A3A3A3] hover:border-white/50 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 px-5 py-5 sm:px-6">
          {/* Interactive Blueprint */}
          <div className="blueprint-grid overflow-hidden rounded-xl border border-[#242424] p-3">
            <div className="aspect-[16/8] w-full">
              <ProjectBlueprint projectId={project.id} activeStageId={activeStage?.id} />
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#D4D4D4]">{project.summary}</p>

          {/* Interactive Flow Stepper */}
          <div>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <Layers className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                System Pipeline
              </span>
              <span className="font-mono-tech text-[11px] text-[#8E8E8E]">
                ← / → to step
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.stages.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`btn-tactile font-mono-tech rounded-lg border px-2.5 py-1.5 text-xs ${
                      isActive
                        ? "border-white bg-white/12 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                        : "border-[#242424] bg-[#151515] text-[#A3A3A3] hover:border-[#404040] hover:text-white"
                    }`}
                  >
                    {stage.label}
                  </button>
                );
              })}
            </div>

            {activeStage && (
              <div className="mt-3 rounded-xl border border-[#242424] bg-[#141414] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#242424] pb-2.5">
                  <span className="font-mono-tech text-xs font-medium text-white">
                    {activeStage.label}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#D4D4D4]">
                    {activeStage.keyOrRoute}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#B3B3B3] sm:text-sm">
                  {activeStage.summary}
                </p>
                <div className="font-mono-tech mt-3 text-[11px] text-[#8E8E8E]">
                  Next: <span className="text-[#D4D4D4]">{activeStage.next}</span>
                </div>
              </div>
            )}
          </div>

          {/* Engineering Highlights */}
          <div>
            <h3 className="text-xs font-semibold text-white">Key Decisions</h3>
            <ul className="mt-2 space-y-2 border-l border-white/40 pl-3.5">
              {project.highlights.map((item) => (
                <li key={item} className="text-xs leading-relaxed text-[#A3A3A3] sm:text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#242424] bg-[#151515] px-2.5 py-1 text-xs text-[#D4D4D4]"
              >
                <TechIcon name={tech} className="h-3.5 w-3.5" />
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Frosted Footer */}
        <div className="modal-header-frosted sticky bottom-0 z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-3.5 sm:px-6">
          <span className="font-mono-tech text-[11px] text-[#9A9A9A]">
            Esc to close
          </span>
          <div className="flex items-center gap-2.5">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-tactile inline-flex items-center gap-1.5 rounded-lg border border-[#2C2C2C] bg-[#151515] px-3 py-1.5 text-xs font-medium text-white hover:border-[#4A4A4A] hover:bg-[#1C1C1C]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              Source Code
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-tactile inline-flex items-center gap-1.5 rounded-lg border border-white/75 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:border-white hover:bg-white/20"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
