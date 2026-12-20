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
    liveUrl: "https://bit-fight.vercel.app",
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

export interface TechFact {
  tag: string;
  fact: string;
}

export const TECH_FACTS: TechFact[] = [
  {
    tag: "Bell Labs · 1992",
    fact: "UTF-8 was sketched on a New Jersey diner placemat by Ken Thompson and Rob Pike over dinner, and Plan 9 was running on it by the end of the week.",
  },
  {
    tag: "RFC 2324 · 1998",
    fact: "HTTP status 418 (\"I'm a teapot\") started as an April Fools' coffee-pot protocol joke, yet remained reserved in modern HTTP tooling rather than ever being reassigned.",
  },
  {
    tag: "Harvard Mark II · 1947",
    fact: "The first recorded computer bug had real wings—operators pulled a moth out of Relay #70 inside the Mark II and taped it into the logbook.",
  },
  {
    tag: "RFC 990 · 1986",
    fact: "127.0.0.1 is just the conventional loopback address; RFC 990 reserved the entire 127.0.0.0/8 Class A block so packets never leave your host kernel.",
  },
  {
    tag: "Unix · 1970–2038",
    fact: "Signed 32-bit Unix timestamps counting seconds from 1970 overflow at 2,147,483,647 on January 19, 2038 at 03:14:07 UTC unless stored in 64-bit integers.",
  },
  {
    tag: "Apollo 11 · 1969",
    fact: "The Apollo Guidance Computer stored its 72 KB read-only software in core rope memory, hand-woven by threading copper wires through or around ferrite cores.",
  },
  {
    tag: "C · 1972",
    fact: "Because C lowers arr[i] to pointer addition *(arr + i), commutativity lets i[arr] compile as a completely valid lookup for the same address.",
  },
  {
    tag: "Git · 2005",
    fact: "Linus Torvalds wrote Git's initial self-hosting core in ten days in April 2005 right after Linux kernel maintainers lost free access to BitKeeper.",
  },
  {
    tag: "IEEE 754 · 1985",
    fact: "IEEE 754 treats Not-a-Number as unordered, so comparing NaN to any floating-point value—including itself—always evaluates to false.",
  },
  {
    tag: "IBM · 1974",
    fact: "SQL was originally named SEQUEL (Structured English Query Language) by Donald Chamberlin and Raymond Boyce before a trademark conflict shortened it.",
  },
  {
    tag: "Redis · 2009",
    fact: "Redis processes commands through one main thread over in-memory structures using epoll or kqueue multiplexing, avoiding lock contention across cores.",
  },
  {
    tag: "ASCII · 1963",
    fact: "Uppercase and lowercase English letters in ASCII sit 32 code points apart (0x20), letting early terminals toggle letter case by flipping a single bit.",
  },
  {
    tag: "Perceptron · 1957",
    fact: "Frank Rosenblatt's Mark I Perceptron updated learned neural weights physically by using DC electric motors to rotate hardware potentiometers.",
  },
  {
    tag: "PNG · 1995",
    fact: "PNG originally stood for \"PNG's Not GIF\", created within weeks in 1995 after Unisys enforced patent licensing on GIF's LZW compression.",
  },
  {
    tag: "POSIX · Filesystems",
    fact: "Deleting a file on Unix only unlinks its directory entry; an open process keeps reading and writing the underlying inode until its last file descriptor closes.",
  },
  {
    tag: "B-Trees · 1970",
    fact: "Rudolf Bayer and Edward McCreight designed database B-trees with wide branching factors so each disk page fetch narrows down thousands of keys at once.",
  },
  {
    tag: "Ethernet · 1973",
    fact: "On early shared coaxial Ethernet, two stations colliding on the wire aborted immediately and waited a randomized binary-exponential backoff window before retrying.",
  },
  {
    tag: "QR Codes · 1994",
    fact: "Masahiro Hara invented QR codes at Denso Wave after noticing grid patterns during lunch-break games of Go, adding Reed-Solomon recovery for smudged auto parts.",
  },
  {
    tag: "Teletypes · Ctrl-C",
    fact: "CTRL+C predates modern shells: early teletype hardware mapped it directly to ASCII 0x03 (End of Text) to halt transmission immediately.",
  },
  {
    tag: "DNS & BGP · Internet",
    fact: "No central router holds the entire internet map—independent networks exchange reachability paths continuously over BGP so packets route across providers dynamically.",
  },
];
