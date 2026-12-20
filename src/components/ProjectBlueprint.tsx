import type { ProjectId } from "../data/portfolio";

interface ProjectBlueprintProps {
  projectId: ProjectId;
  activeStageId?: string;
}

function nodeProps(isActive: boolean) {
  return {
    fill: isActive ? "#1B1B1B" : "#111111",
    stroke: isActive ? "#FFFFFF" : "#2E2E2E",
    strokeOpacity: isActive ? 0.92 : 1,
    strokeWidth: isActive ? 1.5 : 1,
  };
}

export function ProjectBlueprint({ projectId, activeStageId }: ProjectBlueprintProps) {
  if (projectId === "bitfight") {
    const isQueue = activeStageId === "queue";
    const isArena = activeStageId === "arena";
    const isJudge = activeStageId === "judge";

    return (
      <svg
        viewBox="0 0 320 180"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <line x1="160" y1="16" x2="160" y2="164" stroke="#242424" strokeDasharray="3 3" />

        {/* Player A & B */}
        <g opacity={!activeStageId || isArena ? 1 : 0.48}>
          <rect x="12" y="28" width="84" height="44" rx="6" {...nodeProps(isArena)} />
          <text x="54" y="48" textAnchor="middle" fill="#F5F5F5" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Player A
          </text>
          <text x="54" y="62" textAnchor="middle" fill="#8A8A8A" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Monaco IDE
          </text>

          <rect x="12" y="108" width="84" height="44" rx="6" {...nodeProps(isArena)} />
          <text x="54" y="128" textAnchor="middle" fill="#F5F5F5" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Player B
          </text>
          <text x="54" y="142" textAnchor="middle" fill="#8A8A8A" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Socket Room
          </text>

          <path
            d="M96 50H112V90H122"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeOpacity={isArena ? 0.95 : 0.55}
            strokeDasharray={isArena ? "4 4" : undefined}
            className={isArena ? "flow-trace-active" : undefined}
          />
          <path
            d="M96 130H112V90"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeOpacity={isArena ? 0.95 : 0.55}
            strokeDasharray={isArena ? "4 4" : undefined}
            className={isArena ? "flow-trace-active" : undefined}
          />
          <circle cx="112" cy="90" r="2.6" fill="#FFFFFF" />
        </g>

        {/* Redis Match */}
        <g opacity={!activeStageId || isQueue ? 1 : 0.52}>
          <rect x="122" y="58" width="88" height="64" rx="6" {...nodeProps(isQueue)} />
          <text x="166" y="79" textAnchor="middle" fill="#D4D4D4" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            REDIS ZSET
          </text>
          <text x="166" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            1v1 Queue
          </text>
          <text x="166" y="111" textAnchor="middle" fill="#8A8A8A" fontSize="8" fontFamily="JetBrains Mono, monospace">
            C++ · JS · Py
          </text>
        </g>

        {/* Judge0 & Elo */}
        <g opacity={!activeStageId || isJudge ? 1 : 0.48}>
          <path
            d="M210 90H228"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeOpacity={isJudge ? 0.95 : 0.55}
            strokeDasharray={isJudge ? "4 4" : undefined}
            className={isJudge ? "flow-trace-active" : undefined}
          />
          <polygon points="228,87 234,90 228,93" fill="#FFFFFF" />

          <rect x="234" y="34" width="74" height="44" rx="6" {...nodeProps(isJudge)} />
          <text x="271" y="54" textAnchor="middle" fill="#F5F5F5" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Judge0
          </text>
          <text x="271" y="68" textAnchor="middle" fill="#8A8A8A" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Test cases
          </text>

          <rect x="234" y="102" width="74" height="44" rx="6" {...nodeProps(isJudge)} />
          <text x="271" y="122" textAnchor="middle" fill="#F5F5F5" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Elo + Δ
          </text>
          <text x="271" y="136" textAnchor="middle" fill="#8A8A8A" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Rankings
          </text>

          <path d="M271 78V102" stroke={isJudge ? "#FFFFFF" : "#363636"} strokeWidth="1.2" strokeDasharray="2 2" />
        </g>
      </svg>
    );
  }

  if (projectId === "harbor") {
    const isWaiting = activeStageId === "waiting";
    const isProcessing = activeStageId === "processing";
    const isDelayed = activeStageId === "delayed";
    const isDead = activeStageId === "dead";

    return (
      <svg
        viewBox="0 0 320 180"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Intake */}
        <g opacity={!activeStageId || isWaiting ? 1 : 0.48}>
          <rect x="14" y="28" width="90" height="42" rx="6" {...nodeProps(isWaiting)} />
          <text x="59" y="47" textAnchor="middle" fill="#F5F5F5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            POST /jobs
          </text>
          <text x="59" y="61" textAnchor="middle" fill="#8A8A8A" fontSize="7.8" fontFamily="JetBrains Mono, monospace">
            idempotent
          </text>
          <path
            d="M104 49H126"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeOpacity={isWaiting ? 0.95 : 0.55}
            strokeDasharray={isWaiting ? "4 4" : undefined}
            className={isWaiting ? "flow-trace-active" : undefined}
          />
          <circle cx="126" cy="49" r="2.3" fill="#FFFFFF" />
        </g>

        {/* Lua Engine */}
        <g opacity={!activeStageId || isWaiting || isProcessing ? 1 : 0.55}>
          <rect x="128" y="22" width="178" height="54" rx="6" {...nodeProps(isProcessing)} />
          <text x="217" y="42" textAnchor="middle" fill="#D4D4D4" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            REDIS LUA · 5 SCRIPTS
          </text>
          <text x="217" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            waiting → 30s lease
          </text>
        </g>

        {/* Branches */}
        <path d="M217 76V100" stroke="#FFFFFF" strokeWidth="1.4" strokeOpacity="0.65" />
        <path d="M60 100H264" stroke="#363636" strokeWidth="1.2" />

        <g opacity={!activeStageId || isProcessing ? 1 : 0.48}>
          <path
            d="M60 100V114"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeOpacity={isProcessing ? 0.95 : 0.4}
            strokeDasharray={isProcessing ? "4 4" : undefined}
            className={isProcessing ? "flow-trace-active" : undefined}
          />
          <rect x="14" y="114" width="92" height="44" rx="6" {...nodeProps(isProcessing)} />
          <text x="60" y="133" textAnchor="middle" fill="#F5F5F5" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Webhook
          </text>
          <text x="60" y="147" textAnchor="middle" fill="#8A8A8A" fontSize="7.8" fontFamily="JetBrains Mono, monospace">
            HMAC-SHA256
          </text>
        </g>

        <g opacity={!activeStageId || isDelayed ? 1 : 0.48}>
          <path
            d="M162 100V114"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeOpacity={isDelayed ? 0.95 : 0.4}
            strokeDasharray={isDelayed ? "4 4" : undefined}
            className={isDelayed ? "flow-trace-active" : undefined}
          />
          <rect x="116" y="114" width="92" height="44" rx="6" {...nodeProps(isDelayed)} />
          <text x="162" y="133" textAnchor="middle" fill="#F5F5F5" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Backoff
          </text>
          <text x="162" y="147" textAnchor="middle" fill="#8A8A8A" fontSize="7.8" fontFamily="JetBrains Mono, monospace">
            equal jitter
          </text>
        </g>

        <g opacity={!activeStageId || isDead ? 1 : 0.48}>
          <path
            d="M264 100V114"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeOpacity={isDead ? 0.95 : 0.4}
            strokeDasharray={isDead ? "4 4" : undefined}
            className={isDead ? "flow-trace-active" : undefined}
          />
          <rect x="218" y="114" width="88" height="44" rx="6" {...nodeProps(isDead)} />
          <text x="262" y="133" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            DLQ
          </text>
          <text x="262" y="147" textAnchor="middle" fill="#8A8A8A" fontSize="7.8" fontFamily="JetBrains Mono, monospace">
            replayable
          </text>
        </g>
      </svg>
    );
  }

  const isPresence = activeStageId === "presence";
  const isSignaling = activeStageId === "signaling";
  const isTransfer = activeStageId === "transfer";

  return (
    <svg
      viewBox="0 0 320 180"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Top signaling bar */}
      <g opacity={!activeStageId || isSignaling || isPresence ? 1 : 0.48}>
        <rect x="74" y="20" width="172" height="42" rx="6" {...nodeProps(isSignaling)} />
        <text x="160" y="38" textAnchor="middle" fill="#F5F5F5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Socket.IO + Redis
        </text>
        <text x="160" y="52" textAnchor="middle" fill="#8A8A8A" fontSize="7.8" fontFamily="JetBrains Mono, monospace">
          SDP Offer · ICE · TTL
        </text>

        <path
          d="M74 41H56V84"
          stroke={isSignaling ? "#FFFFFF" : "#3E3E3E"}
          strokeWidth="1.2"
          strokeDasharray="3 3"
          className={isSignaling ? "flow-trace-active" : undefined}
        />
        <path
          d="M246 41H264V84"
          stroke={isSignaling ? "#FFFFFF" : "#3E3E3E"}
          strokeWidth="1.2"
          strokeDasharray="3 3"
          className={isSignaling ? "flow-trace-active" : undefined}
        />
      </g>

      {/* Peers */}
      <g opacity={!activeStageId || isPresence || isTransfer ? 1 : 0.48}>
        <rect x="14" y="84" width="84" height="54" rx="6" {...nodeProps(isPresence)} />
        <text x="56" y="108" textAnchor="middle" fill="#F5F5F5" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Device A
        </text>
        <text x="56" y="123" textAnchor="middle" fill="#8A8A8A" fontSize="8" fontFamily="JetBrains Mono, monospace">
          Chunk slice
        </text>

        <rect x="222" y="84" width="84" height="54" rx="6" {...nodeProps(isPresence)} />
        <text x="264" y="108" textAnchor="middle" fill="#F5F5F5" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Device B
        </text>
        <text x="264" y="123" textAnchor="middle" fill="#8A8A8A" fontSize="8" fontFamily="JetBrains Mono, monospace">
          Stream save
        </text>
      </g>

      {/* Direct DataChannel */}
      <g opacity={!activeStageId || isTransfer ? 1 : 0.48}>
        <path
          d="M98 111H222"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeOpacity={isTransfer ? 0.95 : 0.65}
          strokeDasharray={isTransfer ? "4 4" : undefined}
          className={isTransfer ? "flow-trace-active" : undefined}
        />
        <circle cx="114" cy="111" r="2.3" fill="#FFFFFF" />
        <circle cx="206" cy="111" r="2.3" fill="#FFFFFF" />
        <rect x="119" y="98" width="82" height="26" rx="5" {...nodeProps(isTransfer)} />
        <text x="160" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          DataChannel
        </text>
      </g>

      <text x="160" y="160" textAnchor="middle" fill="#787878" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
        Zero server storage · Direct P2P
      </text>
    </svg>
  );
}
