import { ArrowDown, Check, Copy } from "lucide-react";
import { CornerBrackets } from "./CornerBrackets";

interface HeroPanelProps {
  email: string;
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

const JUMP_LINKS = [
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "fun-tech-fact", label: "Fun fact" },
];

export function HeroPanel({ email, copiedEmail, onCopyEmail }: HeroPanelProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="blueprint-grid card-specular group relative hidden w-64 shrink-0 flex-col overflow-hidden rounded-xl border border-[#242424] bg-[#0D0D0D] p-3 sm:flex">
      <CornerBrackets compact />

      <button
        type="button"
        onClick={onCopyEmail}
        aria-label={`Copy email address ${email}`}
        className="btn-tactile flex w-full items-center justify-between gap-2 rounded-lg border border-[#262626] bg-[#141414] px-2.5 py-2 text-left text-[11px] text-[#E5E5E5] hover:border-white/50 hover:text-white"
      >
        <span className="font-mono-tech truncate">
          {copiedEmail ? "Copied to clipboard" : email}
        </span>
        {copiedEmail ? (
          <Check className="h-3.5 w-3.5 shrink-0 text-white" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5 shrink-0 text-[#8E8E8E]" aria-hidden="true" />
        )}
      </button>

      <div className="mt-2 grid grid-cols-3 gap-1.5 border-t border-[#1E1E1E] pt-2">
        {JUMP_LINKS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id)}
            className="btn-tactile inline-flex items-center justify-center gap-1 rounded-lg border border-[#222222] bg-[#111111] px-2 py-1.5 text-[11px] text-[#A3A3A3] hover:border-white/45 hover:text-white"
          >
            <span>{item.label}</span>
            <ArrowDown className="h-2.5 w-2.5 text-[#737373]" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
