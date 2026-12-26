export type ProjectId = "harbor" | "bitfight" | "droplink";

export interface ArchitectureStage {
  id: string;
  label: string;
  keyOrRoute: string;
  summary: string;
  next: string;
}

export interface ProjectItem {
  id: ProjectId;
  name: string;
  year: string;
  role: string;
  tagline: string;
  summary: string;
  liveUrl?: string;
  repoUrl: string;
  stack: string[];
  highlights: string[];
  stages: ArchitectureStage[];
}

export interface StackCategory {
  id: string;
  label: string;
  items: { name: string; iconKey: string }[];
}

export const PROFILE = {
  name: "Raj Karan Singh",
  handle: "Raj-Debug",
  email: "rajkaransinghpc@gmail.com",
  bio: "Backend systems and applied AI.",
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "Raj-Debug",
      url: "https://github.com/Raj-Debug",
    },
    {
      id: "leetcode",
      label: "LeetCode",
      handle: "caughtandbowled",
      url: "https://leetcode.com/u/caughtandbowled/",
    },
    {
      id: "mail",
      label: "Mail",
      handle: "rajkaransinghpc@gmail.com",
      url: "mailto:rajkaransinghpc@gmail.com",
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "harbor",
    name: "Harbor",
    year: "2026",
    role: "Backend & Distributed Systems",
    tagline: "Redis-backed webhook & background job queue with atomic Lua state transitions.",
    summary:
      "Ensures at-least-once webhook delivery using five Redis Lua scripts, 30s lease fencing, equal-jitter backoff, HMAC-SHA256 signing, and DLQ replay.",
    repoUrl: "https://github.com/Raj-Debug/harbor",
    stack: ["Node.js", "Express", "Redis", "Lua", "Docker"],
    highlights: [
      "Five atomic Redis Lua scripts eliminate worker race conditions across waiting, processing, delayed, and dead queues.",
      "UUID ownershipToken + 30s lease heartbeats (renewed every 10s) prevent stale workers from overwriting newer results.",
      "Equal-jitter exponential backoff retries transient 5xx/429/408 errors, while permanent 4xx failures route straight to the DLQ.",
    ],
    stages: [
      {
        id: "waiting",
        label: "waiting",
        keyOrRoute: "harbor:queue:waiting (LIST) · createJob.lua",
        summary:
          "POST /jobs validates the target URL and SHA-256 request hash against idempotencyKey (returning 409 on payload mismatch), then enqueues the job atomically.",
        next: "processing via claimJob.lua",
      },
      {
        id: "processing",
        label: "processing",
        keyOrRoute: "harbor:queue:leases (ZSET) · ownershipToken",
        summary:
          "Worker claims the head job with a fresh UUID ownershipToken and 30s lease renewed every 10s. Outbound HTTP requests carry HMAC-SHA256 signatures and AbortSignal timeouts.",
        next: "completed | delayed | dead (or reclaimed by recoverJob.lua)",
      },
      {
        id: "delayed",
        label: "delayed",
        keyOrRoute: "harbor:queue:delayed (ZSET) · promoteJob.lua",
        summary:
          "Retryable failures (5xx, 429, 408, network timeouts) schedule retryAt using equal-jitter exponential backoff. The 1s scheduler loop promotes due jobs back to waiting.",
        next: "waiting via promoteJob.lua",
      },
      {
        id: "dead",
        label: "dead → replayed",
        keyOrRoute: "harbor:queue:dead (LIST) · retryDeadJob.lua",
        summary:
          "Permanent 4xx responses or exhausted attempts move to the dead-letter queue. Operators inspect GET /jobs/dead and replay jobs cleanly via POST /jobs/:jobId/retry.",
        next: "waiting (attempts reset to 0)",
      },
    ],
  },
  {
    id: "bitfight",
    name: "BitFight",
    year: "2026",
    role: "Full-Stack & Real-Time Architecture",
    tagline: "Real-time 1v1 competitive coding arena with live judging and Elo ratings.",
    summary:
      "Players match into head-to-head DSA and Codeforces duels with Redis queue matchmaking, synchronized timers, Monaco Editor, and Judge0 test verification.",
    liveUrl: "https://bitfight.vercel.app",
    repoUrl: "https://github.com/Raj-Debug/Bit-Fight",
    stack: [
      "React",
      "Node.js",
      "Express",
      "Socket.IO",
      "Redis",
      "MongoDB",
      "Monaco",
      "JWT",
    ],
    highlights: [
      "Segmented Redis sorted-set queues per track (DSA & Codeforces) and mode timer (Blitz 10m, Standard 20m, Hardcore 30m).",
      "Reload-safe match rooms over Socket.IO with localStorage code persistence across C++, JavaScript, and Python.",
      "Server-side driver wrapping and Judge0 execution against sample and hidden test cases with automatic Elo tier updates.",
    ],
    stages: [
      {
        id: "queue",
        label: "Redis Matchmaking",
        keyOrRoute: "ZADD / ZPOPMIN · matchmaking_queue:<type>:<mode>",
        summary:
          "Players enter a timestamp-scored Redis sorted set segmented by problem type and difficulty. Atomic pairing pops two contenders or restores a lone waiter with their original score.",
        next: "Socket room creation & timer broadcast",
      },
      {
        id: "arena",
        label: "Live Split Arena",
        keyOrRoute: "Socket.IO · match_start / run_code / submit_code",
        summary:
          "Both fighters receive the same problem and server-authoritative countdown. Active matches survive page reloads and restore per-language code from localStorage.",
        next: "Judge0 sandboxed test runner",
      },
      {
        id: "judge",
        label: "Judge0 & Elo Engine",
        keyOrRoute: "POST /submissions · applyMatchResult()",
        summary:
          "User code is wrapped in language-specific driverCode (or executed standalone for Codeforces stdin/stdout) and scored against hidden test cases before updating Elo and rank tiers.",
        next: "Leaderboard & match verdict",
      },
    ],
  },
  {
    id: "droplink",
    name: "DropLink",
    year: "2026",
    role: "Real-Time & Peer-to-Peer Systems",
    tagline: "Peer-to-peer WebRTC file transfer directly between devices with zero file storage.",
    summary:
      "Connects devices over Socket.IO signaling and Redis-managed ephemeral rooms to stream large files via chunked WebRTC DataChannels.",
    liveUrl: "https://droplinkk.vercel.app",
    repoUrl: "https://github.com/Raj-Debug/DropLink",
    stack: ["Node.js", "Express", "WebRTC", "Socket.IO", "Redis", "MongoDB", "JWT"],
    highlights: [
      "Direct browser-to-browser file streaming via chunked WebRTC DataChannels so payloads never touch server storage.",
      "Socket.IO SDP offer/answer and ICE candidate negotiation with Redis ephemeral presence and auto-expiring pairing rooms.",
      "JWT-authenticated room sessions backed by MongoDB for persistent application state.",
    ],
    stages: [
      {
        id: "presence",
        label: "Presence & Pairing",
        keyOrRoute: "Redis TTL Rooms · JWT Auth",
        summary:
          "Devices authenticate via JWT and register into temporary Redis-backed rooms with automatic expiration and short-lived pairing codes.",
        next: "SDP & ICE signaling",
      },
      {
        id: "signaling",
        label: "WebRTC Signaling",
        keyOrRoute: "Socket.IO · offer / answer / ice-candidate",
        summary:
          "Socket.IO relays session descriptions and ICE candidates between paired browsers to establish a direct peer-to-peer RTCPeerConnection.",
        next: "Chunked binary DataChannel",
      },
      {
        id: "transfer",
        label: "Chunked DataChannel",
        keyOrRoute: "RTCDataChannel · Direct Stream",
        summary:
          "Large files are sliced into binary chunks and streamed directly across the DataChannel with zero server-side file persistence.",
        next: "Completed transfer on peer device",
      },
    ],
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "languages",
    label: "Languages",
    items: [
      { name: "JavaScript", iconKey: "JavaScript" },
      { name: "C++", iconKey: "C++" },
      { name: "Python", iconKey: "Python" },
      { name: "Lua", iconKey: "Lua" },
      { name: "SQL", iconKey: "SQL" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Data",
    items: [
      { name: "Node.js", iconKey: "Node.js" },
      { name: "Express", iconKey: "Express" },
      { name: "PostgreSQL", iconKey: "PostgreSQL" },
      { name: "Redis", iconKey: "Redis" },
      { name: "MongoDB", iconKey: "MongoDB" },
      { name: "Docker", iconKey: "Docker" },
    ],
  },
  {
    id: "ai",
    label: "AI",
    items: [
      { name: "LLMs", iconKey: "LLMs" },
      { name: "RAG", iconKey: "RAG" },
      { name: "Pydantic", iconKey: "Pydantic" },
      { name: "pgvector", iconKey: "pgvector" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "React", iconKey: "React" },
      { name: "Vite", iconKey: "Vite" },
      { name: "Tailwind CSS", iconKey: "Tailwind" },
    ],
  },
];

export const TECH_FACTS: string[] = [
  "The term 'computer bug' became famous in 1947 when engineers found an actual moth stuck inside a Harvard Mark II computer relay and taped it into their logbook.",
  "The QWERTY keyboard layout was designed in the 1870s for mechanical typewriters so commonly paired letters sat apart and wouldn't jam the metal typebars.",
  "The '@' symbol was chosen for email addresses in 1971 simply because it sat on standard keyboards and meant 'at'—telling mail servers which user belonged to which computer.",
  "Douglas Engelbart's very first computer mouse prototype in the 1960s had a carved wooden shell and two metal wheels underneath instead of an optical sensor.",
  "The world's first webcam wasn't for video calls—Cambridge researchers pointed a camera at their hallway coffee pot in 1991 so they wouldn't walk downstairs to an empty pot.",
  "A modern smartphone holds thousands of times more memory and computing power than the Apollo 11 guidance computer that landed astronauts on the Moon in 1969.",
  "Google's name began as an accidental misspelling of 'googol'—the mathematical word for the number 1 followed by 100 zeros.",
  "Cut, Copy, and Paste (Ctrl+X, Ctrl+C, Ctrl+V) were invented by Larry Tesler in the 1970s so anyone could edit digital text just like cutting and pasting paper strips.",
  "Nearly every official iPhone product photo displays 9:41 AM because that was the exact time Steve Jobs unveiled the original iPhone onstage in 2007.",
  "The very first '.com' domain name ever registered was symbolics.com on March 15, 1985—years before the World Wide Web was opened to the public.",
  "The USB trident icon was modeled after King Neptune's trident, using a circle, triangle, and square to represent different peripherals connecting through one shared port.",
  "Bluetooth is named after Harald 'Bluetooth' Gormsson, a 10th-century king who united rival Scandinavian tribes—just as the wireless standard unites different devices.",
  "Many apps still use a 3.5-inch floppy disk icon for 'Save' decades after computers stopped shipping floppy drives, making it one of software's most recognizable symbols.",
  "Nintendo was founded in 1889 in Kyoto as a handmade playing-card company—almost a full century before home video game consoles existed.",
  "The very first video uploaded to YouTube was an 18-second clip called 'Me at the zoo' in April 2005, showing co-founder Jawed Karim in front of elephants.",
  "The original set of 176 emojis was designed in Japan in 1999 on tiny 12×12 pixel grids for pagers and early mobile phones.",
  "In the 1840s—long before electronic computers existed—mathematician Ada Lovelace wrote the first published algorithm intended for a mechanical computing engine.",
  "Everyday maps and rideshare apps depend on at least 24 GPS satellites orbiting Earth, each carrying atomic clocks accurate to billionths of a second.",
  "Engineers tuning MP3 audio compression used Suzanne Vega's unaccompanied song 'Tom's Diner' thousands of times because distortion on a solo human voice is easiest to spot.",
  "The world's first SMS text message was sent from a computer to a mobile phone in December 1992 and simply read: 'Merry Christmas'.",
];
