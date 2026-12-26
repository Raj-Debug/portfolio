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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061538]/55 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-scroll modal-materialize relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border-2 border-[#0A2463] bg-white shadow-[3px_3px_0_#96B4F9,0_18px_48px_rgba(6,20,54,0.18)]">
        {/* Frosted Header */}
        <div className="modal-header-frosted sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#C7D6FA] px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <ProjectLogo projectId={project.id} size="lg" />
            <div className="min-w-0">
              <h2
                id="project-modal-title"
                className="font-serif-editorial italic text-[26px] font-normal leading-none tracking-[-0.015em] text-[#0A2463] sm:text-[30px]"
              >
                {project.name}
              </h2>
              <p className="mt-1 text-sm text-[#3D589C]">{project.role}</p>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project architecture view"
            className="btn-pixel border border-[#96B4F9] bg-[#F4F7FF] p-1.5 text-[#0A2463] shadow-[2px_2px_0_#DCE6FE] hover:border-[#0A2463] hover:bg-[#0A2463] hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 px-5 py-5 sm:px-6">
          {/* Interactive Blueprint */}
          <div className="blueprint-plate overflow-hidden border border-[#B2C7FA] p-3">
            <div className="aspect-[16/8] w-full">
              <ProjectBlueprint projectId={project.id} activeStageId={activeStage?.id} />
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#1A357A]">{project.summary}</p>

          {/* Interactive Flow Stepper */}
          <div>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="font-pixel-tag flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#0A2463]">
                <Layers className="h-3.5 w-3.5 text-[#1649C4]" aria-hidden="true" />
                System Pipeline
              </span>
              <span className="font-mono-tech text-[11px] text-[#3D589C]">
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
                    className={`btn-pixel font-mono-tech border px-2.5 py-1.5 text-xs ${
                      isActive
                        ? "border-[#0A2463] bg-[#0A2463] text-white shadow-[2px_2px_0_#9AB7F7]"
                        : "border-[#B5C9F7] bg-[#F4F7FF] text-[#0A2463] hover:border-[#1649C4] hover:bg-[#E8F0FF]"
                    }`}
                  >
                    {stage.label}
                  </button>
                );
              })}
            </div>

            {activeStage && (
              <div className="mt-3 border border-[#B5C9F7] bg-[#F4F7FF] p-4 shadow-[2px_2px_0_#E3ECFF]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C7D6FA] pb-2.5">
                  <span className="font-mono-tech text-xs font-semibold text-[#0A2463]">
                    {activeStage.label}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#1649C4]">
                    {activeStage.keyOrRoute}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#284387] sm:text-sm">
                  {activeStage.summary}
                </p>
                <div className="font-mono-tech mt-3 text-[11px] text-[#3D589C]">
                  Next: <span className="font-medium text-[#0A2463]">{activeStage.next}</span>
                </div>
              </div>
            )}
          </div>

          {/* Engineering Highlights */}
          <div>
            <h3 className="font-pixel-tag text-xs font-bold tracking-wider text-[#0A2463]">Key Decisions</h3>
            <ul className="mt-2 space-y-2 border-l-2 border-[#1649C4] pl-3.5">
              {project.highlights.map((item) => (
                <li key={item} className="text-xs leading-relaxed text-[#284387] sm:text-sm">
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
                className="inline-flex items-center gap-1.5 border border-[#C7D6FA] bg-[#F4F7FF] px-2.5 py-1 text-xs font-medium text-[#0A2463]"
              >
                <TechIcon name={tech} className="h-3.5 w-3.5" />
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Frosted Footer */}
        <div className="modal-header-frosted sticky bottom-0 z-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#C7D6FA] px-5 py-3.5 sm:px-6">
          <span className="font-mono-tech text-[11px] text-[#3D589C]">
            Esc to close
          </span>
          <div className="flex items-center gap-2.5">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-pixel inline-flex items-center gap-1.5 border border-[#8EAEEB] bg-white px-3 py-1.5 text-xs font-semibold text-[#0A2463] shadow-[2px_2px_0_#DCE6FE] hover:border-[#0A2463] hover:bg-[#EEF4FF]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              Source Code
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-pixel inline-flex items-center gap-1.5 border border-[#0A2463] bg-[#0A2463] px-3 py-1.5 text-xs font-semibold text-white shadow-[2px_2px_0_#A6BFF9] hover:border-[#1649C4] hover:bg-[#1649C4]"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
