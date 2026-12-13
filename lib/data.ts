// Home-section links are root-relative ("/#about") rather than bare hashes so
// they still work when Nav is rendered on a non-home route (e.g. clicking
// "About" from /blog navigates to / and jumps there). Blogs, Weekly and Gallery
// are separate routes, and "/" is the home page.
export type NavLink = { href: string; label: string };

export const NAV_LINKS: readonly NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Blogs" },
  { href: "/weekly", label: "Weekly" },
  { href: "/#work", label: "Work" },
  { href: "/gallery", label: "Gallery" },
];

// Pages the desktop nav has no room for, reached there through the ⌘K
// palette. Phones have no palette shortcut, so the menu drawer lists them
// after NAV_LINKS (components/Nav.tsx).
export const MOBILE_EXTRA_LINKS: readonly NavLink[] = [
  { href: "/specs", label: "Specs" },
  { href: "/places", label: "Places" },
];

// Quips. Two of them ride in the live telemetry strip (components/Marquee.tsx).
// Case is intentional per-line — most
// are all-caps but "console.log" reads as an actual code identifier, so
// it stays lowercase.
export const NAV_TAGLINES = [
  "STILL SINGLE, BUT MY LOCALHOST IS ATTACHED TO ME.",
  "MY BACK PAIN IS 80% BAD CHAIR AND 20% CARRYING UNPRODUCTIVE REPOS.",
  "console.log IS MY THERAPIST.",
  "NO SPEC, NO BRIEF, JUST BUILDING COOL SHIT.",
  "OFFICIALLY EMPLOYED, UNOFFICIALLY BUILDING THE NEXT THING.",
  "9 TO 5 PAYS THE BILLS, 5 TO 9 BUILDS THE FUTURE.",
] as const;

// Boot-sequence preloader (components/Boot.tsx). Each line is typed out in
// turn; the timings live in the "BOOT SEQUENCE" block of globals.css.
export const BOOT_TITLE = "kps-os 1.0 // cold boot";
export const BOOT_LINES = [
  "mounting filesystem...",
  "loading profile.sh",
  "linking react, node, mongodb",
  "starting portfolio.service",
] as const;

// The clock in the home page's left panel (components/IdentityPanel.tsx) shows
// this time zone. Kumar's own time; use the visitor's instead by removing the
// timeZone option there.
export const PANEL_TIME_ZONE = "Asia/Kolkata";
export const PANEL_TIME_ZONE_LABEL = "IST";

export const SOCIAL_LINKS = {
  github: "https://github.com/Kumar-Prasannajit",
  linkedin: "https://www.linkedin.com/in/kumar-prasannajit-sahu",
  instagram: "https://www.instagram.com/kumarprasannajit_/",
  resume: "/Kumar_Prasannajit_Sahu.pdf",
  email: "kumarprasannajitsahu@gmail.com",
} as const;

// The home page's Stack section (components/Stack.tsx): a request traced through
// every layer, then the tools a request never touches. Hand-written, so nothing
// in it goes stale by itself. At most 8 layers and 6 toolbox cells: a new tool
// replaces one, it doesn't add a row.
export const STACK_TRACE: readonly {
  readonly layer: string;
  readonly tools: readonly string[];
}[] = [
  { layer: "client", tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "GSAP"] },
  { layer: "api", tools: ["Node.js", "Express", "REST", "Zod"] },
  { layer: "auth", tools: ["JWT", "Clerk", "RBAC"] },
  { layer: "data", tools: ["PostgreSQL", "Prisma", "MongoDB", "Mongoose", "Redis"] },
  { layer: "workers", tools: ["BullMQ", "Playwright"] },
  { layer: "ai", tools: ["Gemini API", "Ollama", "pgvector", "Groq"] },
  { layer: "integrations", tools: ["Razorpay", "UPI/QR", "Cloudinary"] },
  { layer: "ship", tools: ["Docker", "GitHub Actions", "Vercel"] },
];

export const TOOLBOX: readonly {
  readonly dir: string;
  readonly tools: readonly string[];
}[] = [
  { dir: "lang", tools: ["JavaScript", "TypeScript", "Python"] },
  { dir: "editor", tools: ["VS Code"] },
  { dir: "vcs", tools: ["Git", "GitHub"] },
  { dir: "api", tools: ["Postman"] },
  { dir: "shell", tools: ["PowerShell", "Git Bash"] },
  { dir: "ai", tools: ["Claude Code", "Codex", "OpenCode", "Antigravity"] },
];

// The Stack section's "learning now" row (phase 6) — the one hand-written part,
// since a tool being learned hasn't shipped in a project yet. Empty hides the
// row entirely rather than showing invented tools.
//   TODO(content): name the tools currently being learned.
export const LEARNING_NOW: readonly string[] = [];

// Tools always on the Stack board, even when no showcased project ranks them
// into the top ten: they're in daily use, mostly in backend and client code
// the Work feed doesn't show. "Last used" for them is still only what GitHub
// shows (lib/githubTools.ts reads pg, ioredis, bullmq and Docker files from
// the allowed repos); with nothing found, the tile shows no date.
export const PINNED_STACK: readonly string[] = ["PostgreSQL", "Redis", "BullMQ", "Docker"];

export const EXPERIENCE = [
  {
    role: "Junior Software Engineer",
    date: "SEP 2025 — PRESENT",
    org: "Aideas Tech Solutions Pvt. Ltd.",
    location: "Hyderabad, India",
    bullets: [
      "Built 10+ reusable React components, improving cross-device consistency and cutting UI development time by 30%.",
      "Integrated 5+ REST APIs with async JavaScript, reducing average page-load latency by 40%.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    date: "MAR 2025 — AUG 2025",
    org: "Navgyan Innovations Pvt. Ltd.",
    location: "Gunupur, India",
    bullets: [
      "Developed and maintained three responsive web applications serving 200+ users.",
      "Introduced structured Git workflows for a five-member team, cutting merge conflicts by 60% and improving deployment efficiency.",
    ],
  },
] as const;

export type ProjectLink = { label: string; href: string };

export type ProjectShot = { src: string; alt: string; caption: string };

// One entry per project: drives the ticker/Work cards and the /work/[slug]
// case study. Everything in the case-study fields is drawn from the project's
// own description, the live site, or the blog — nothing is invented. Fields
// that are still unknown are left out rather than filled with placeholders:
//   TODO(content): `outcome` (a real result or metric) for each project —
//   the case-study page shows the section only when it is set.
export type Project = {
  slug: string;
  title: string;
  badge: string;
  image: string; // landing-page screenshot: card + case-study lead
  summary: string;
  description: string;
  tags: readonly string[];
  // ISO date of last real work. Overrides the GitHub push date the Stack
  // section otherwise reads from the Source link; the only way a project with
  // no public repo (Manima) gets a "last used".
  //   TODO(content): set for Manima.
  lastWorked?: string;
  links: readonly ProjectLink[];
  sourceNote?: string;
  // --- case study ---
  role: string;
  context: string; // what it is and what it had to do
  built: readonly string[]; // what I built
  screenshots: readonly ProjectShot[]; // captured from the live site
  related?: { label: string; href: string };
  outcome?: string; // a real result; shown only when set
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "manima",
    title: "Manima Online",
    badge: "LIVE",
    image: "/projects/manima.jpg",
    summary:
      "Live spiritual-services marketplace with Razorpay and UPI/QR payments.",
    description:
      "A live spiritual-services marketplace that moves real money: Razorpay and UPI/QR payments end-to-end, with idempotent handling and server-side validation to prevent double-charges across three roles — admin, client and agent. Shipped with CI/CD via GitHub Actions.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT", "Razorpay"],
    links: [{ label: "Live platform", href: "https://manimaonline.com/" }],
    sourceNote: "Source private — client codebase",
    role: "Full-stack developer",
    context:
      "Manima Online is a spiritual-services marketplace: people pick a puja or ritual, book it and pay online. It moves real money for three kinds of user — admin, client and agent — so the payment path has to be correct even when someone double-taps, retries or reloads.",
    built: [
      "Payments end to end with Razorpay and UPI/QR",
      "Idempotent payment handling and server-side validation, so a retry or double-tap can't charge twice",
      "Three user roles: admin, client and agent",
      "CI/CD with GitHub Actions",
    ],
    screenshots: [
      {
        src: "/projects/manima-services.jpg",
        alt: "Manima Online's featured services: a spotlight temple and a grid of pujas to choose from, with prices.",
        caption: "Featured services — temples and pujas to book.",
      },
      {
        src: "/projects/manima-how-it-works.jpg",
        alt: "Manima Online's three-step flow: select your puja, book with ease through the secure payment process, receive blessings with confirmation updates.",
        caption: "The three-step flow: select, book and pay, get confirmation.",
      },
    ],
    related: {
      label: "What actually breaks when a payment isn't idempotent",
      href: "/blog/idempotent-payments-lessons",
    },
  },
  {
    slug: "eyuva",
    title: "BIRAC E-YUVA Center",
    badge: "LIVE",
    image: "/projects/eyuva.jpg",
    summary:
      "Biotech innovation hub site with a CSS-only 3D DNA-helix hero and dark/light themes.",
    description:
      "Solo-built site for GIET University's BIRAC E-YUVA Center, a biotech innovation and entrepreneurship hub — a CSS-only 3D DNA-helix hero, a lightbox project gallery, and a full dark/light theme system, end to end.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    links: [
      {
        label: "Live site",
        href: "https://giet-eyuva-center-999itzgca-e-yuva-giet.vercel.app/",
      },
      {
        label: "Source",
        href: "https://github.com/Kumar-Prasannajit/giet-eyuva-center",
      },
    ],
    role: "Solo developer, end to end",
    context:
      "The site for GIET University's BIRAC E-YUVA Center, a biotech innovation and entrepreneurship hub. It covers the centre's programs and fellowships, its people, lab-equipment booking and a gallery.",
    built: [
      "A CSS-only 3D DNA-helix hero",
      "A lightbox gallery for projects",
      "A full dark and light theme system",
      "The whole site, built and shipped solo",
    ],
    screenshots: [
      {
        src: "/projects/eyuva-light-theme.jpg",
        alt: "The E-YUVA Center hero in the light theme: the DNA helix beside the headline, with live-lab and fellowship cards.",
        caption: "The hero in the light theme; the site ships dark and light.",
      },
      {
        src: "/projects/eyuva-programs.jpg",
        alt: "The Programs and Fellowships section: flagship fellowship program with student and advanced research tracks.",
        caption: "Programs and fellowships.",
      },
    ],
  },
  {
    slug: "nipl",
    title: "NIPL Website",
    badge: "LIVE",
    image: "/projects/nipl.jpg",
    summary:
      "Marketing site with particle backgrounds, Lenis smooth scrolling and Swiper sliders.",
    description:
      "Solo-built marketing site for Navgyan Innovations Pvt. Ltd. — particle-field backgrounds, Lenis smooth scrolling and Swiper-powered sliders, built fully responsive from scratch.",
    tags: ["HTML", "CSS", "JavaScript", "Particle.js", "Lenis", "Swiper.js"],
    links: [
      {
        label: "Live site",
        href: "https://navgyaninnovations.com/",
      },
      {
        label: "Source",
        href: "https://github.com/Kumar-Prasannajit/NIPL-Website",
      },
    ],
    role: "Solo developer",
    context:
      "The marketing site for Navgyan Innovations Pvt. Ltd., an innovation studio behind a set of deep-tech startup projects across healthcare, agriculture and digital products. The site presents what the company does and the projects it has built.",
    built: [
      "Particle-field backgrounds behind the hero",
      "Lenis smooth scrolling",
      "Swiper-powered sliders",
      "A fully responsive layout, built from scratch",
    ],
    screenshots: [
      {
        src: "/projects/nipl-focus-areas.jpg",
        alt: "The Navgyan Innovations page: a large scrolling 'we build solutions that matter' headline above five focus areas.",
        caption: "The headline marquee and the five focus areas.",
      },
      {
        src: "/projects/nipl-works.jpg",
        alt: "The 'Our works' section: six project cards for Breath X, Brain Viz, Neurolang, Aquatron, Unicollab and Manima.",
        caption: "The works grid.",
      },
    ],
  },
  {
    slug: "rag-chatbot",
    title: "Node.js RAG Chatbot",
    badge: "OPEN SOURCE",
    // No live deployment: the card is the app's own UI (public/index.html),
    // captured in its empty state.
    image: "/projects/rag-chatbot.jpg",
    summary:
      "Ask questions about your PDFs: pgvector search over Gemini embeddings, answers from Groq.",
    description:
      "A Retrieval-Augmented Generation chatbot in Node.js: upload a PDF and it's chunked, embedded with Gemini and stored in PostgreSQL with pgvector. Each question pulls the five closest chunks and Groq answers from those alone, streaming the reply with its sources and similarity score.",
    tags: ["Node.js", "Express", "PostgreSQL", "pgvector", "Docker"],
    links: [
      {
        label: "Source",
        href: "https://github.com/Kumar-Prasannajit/nodejs_RAG_ChatBOT",
      },
    ],
    role: "Solo developer",
    context:
      "A local RAG chatbot: upload PDF documents, then ask questions about them and get answers grounded in the uploaded text instead of the model's guesses. An Express server does ingestion and retrieval, and PostgreSQL with the pgvector extension, started from Docker Compose, is the vector store.",
    built: [
      "PDF ingestion: text extracted, split into 500-character chunks with a 50-character overlap, embedded with Gemini and stored in PostgreSQL",
      "Vector search with pgvector: cosine distance over 3072-dimension embeddings, top five chunks per question",
      "Grounded answers from Groq that decline when the documents don't cover the question",
      "Streamed replies, questions scoped to one document, and sources with a similarity score in the UI",
      "A REST API to ingest, list and delete documents and to chat",
    ],
    screenshots: [],
  },
];

// /specs page. Label + pill items, rendered with the .stack-group/.pill-row
// classes (globals.css). Machine/OS/Editor rows are
// the real thing (pulled from the dev machine via PowerShell) — swap them
// if you switch rigs. Peripherals can't be detected from code, so those
// are placeholder jokes; replace with your actual gear whenever.
export const SPECS_GROUPS: { label: string; items: string[] }[] = [
  {
    label: "Machine",
    items: [
      "11th Gen Intel Core i5-1145G7 @ 2.60GHz",
      "15GB RAM (send help)",
      "Intel Iris Xe Graphics",
      "512GB NVMe SSD",
    ],
  },
  {
    label: "OS & Runtime",
    items: ["Windows 11 Pro", "Node.js v24", "Git 2.55"],
  },
  {
    label: "Editor & Terminal",
    items: ["VS Code", "PowerShell", "Git Bash"],
  },
  {
    label: "Peripherals",
    items: [
      "Mouse — clicks when needed",
      "Keyboard — types when asked",
      "Monitor — renders whatever VS Code throws at it",
    ],
  },
];

// /places page — bucket-list destinations. Placeholder wishlist, swap for
// your real list whenever — see PLACES type shape above SPECS_GROUPS.
export const PLACES: { name: string; note: string }[] = [
  { name: "Japan", note: "For the neon signs and the WiFi that actually works" },
  { name: "Iceland", note: "Aurora borealis > any CSS gradient I've ever shipped" },
  { name: "Ladakh", note: "High altitude, low bandwidth, zero regrets" },
  { name: "Switzerland", note: "Mountains, trains on time, sanity briefly restored" },
  { name: "Bali", note: "Coding from a beach, at least once, for the plot" },
  { name: "Kerala", note: "Backwaters, houseboats, and a network slower than my first PHP site" },
  { name: "North East", note: "Seven states, endless hills, zero chance my phone has signal" },
  { name: "Dubai", note: "To see a skyline that looks like it was built with infinite budget and no code review" },
];

export const HERO_BINARY = "01001011 01010000 01010011 01000100 01000101 01010110";

/* ---------- GitHub contributions heatmap (static snapshot) ---------- */
export const GH_START = "2025-08-31";
export const GH_COUNTS: number[] = [
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 0, 9, 0,
  0, 0, 0, 0, 2, 0, 0, 1, 0, 0, 4, 3, 2, 0, 0, 1, 1, 0, 0, 0,
  0, 0, 0, 1, 3, 1, 7, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0,
  0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 1, 0, 2, 0,
  0, 0, 0, 0, 3, 5, 0, 6, 16, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 6, 0, 3, 1, 3, 3, 5, 0, 0, 2, 2, 7,
  1, 2, 0, 0, 3, 0, 0, 0, 0, 6, 0, 2, 0, 0, 1, 0, 2, 0, 1, 2,
  0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 9, 0, 0, 4, 6, 0, 0, 0, 0, 0, 6, 0,
  4, 0, 0, 0, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0,
  0, 2, 6, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0,
  0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 8, 2, 2, 6, 3, 2, 3, 3, 2, 1,
  0, 0, 0, 0, 1, 0, 2, 1, 1, 0, 0, 5, 2, 0, 12, 0, 0, 0, 1, 1,
  0, 1, 4, 5, 0, 0, 0, 2, 8, 0,
];

