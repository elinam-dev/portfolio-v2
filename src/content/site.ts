// All page content lives here as typed blocks.
// The page renders whatever blocks are listed, in order, so sections can be
// added, removed or reordered without touching any component.

export type Link = { label: string; href: string };

// The contact address comes from the NEXT_PUBLIC_CONTACT_EMAIL setting in Vercel,
// so it is not stored in the code. Email links hide themselves when it is not set.
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";
const mail = email ? [{ label: "Email me", href: `mailto:${email}` }] : [];

export type Project = {
  name: string;
  kind: string;
  year: string;
  problem: string;
  built: string;
  stack: string[];
  links: Link[];
  featured?: boolean;
};

export type Role = {
  title: string;
  org: string;
  when: string;
  points: string[];
};

export type Block =
  | { type: "intro"; name: string; before: string; words: string[]; after: string; detail: string; status: string; links: Link[] }
  | { type: "work"; id: string; heading: string; lead: string; projects: Project[] }
  | { type: "experience"; id: string; heading: string; roles: Role[] }
  | { type: "stack"; id: string; heading: string; groups: { label: string; items: string[] }[] }
  | { type: "contact"; id: string; heading: string; line: string; email: string; links: Link[] };

export const site = {
  name: "Katey Elinam",
  title: "Katey Elinam — Full-stack developer in Accra",
  description:
    "Full-stack developer in Accra, Ghana. I build and ship Next.js products for real businesses: e-commerce, learning platforms, inventory systems and AI agent workflows.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kateyelinam.vercel.app",
  email,
};

export const blocks: Block[] = [
  {
    type: "intro",
    name: "Katey Elinam",
    before: "I build",
    words: ["e-commerce stores", "learning platforms", "inventory systems", "AI agent workflows"],
    after: "that businesses in Ghana actually run on.",
    detail:
      "Full-stack developer since 2020, working in Next.js, TypeScript and Postgres. I've shipped stores, learning platforms and inventory systems, trained AI models at micro1, and I run two businesses of my own. I also study Earth Science at the University of Ghana.",
    status: "Open to remote full-stack and front-end roles",
    links: [
      ...mail,
      { label: "CV (PDF)", href: "/Katey-Elinam-CV.pdf" },
      { label: "GitHub", href: "https://github.com/elinam-dev" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/kateyelinam/" },
    ],
  },
  {
    type: "work",
    id: "work",
    heading: "Selected work",
    lead: "Things I designed, built and shipped. Most are live and in daily use.",
    projects: [
      {
        name: "AnyWatch Hub",
        kind: "E-commerce store",
        year: "2026",
        problem:
          "My watch business needed a store that customers anywhere in Ghana could browse, order from and pay through, and that I could run alone.",
        built:
          "A full store with customer accounts, Paystack payments (Mobile Money and card), nationwide delivery with location-based fees, pay-on-delivery in Accra, loyalty points, referrals, promo codes, back-in-stock alerts, a watch-repair request flow and an admin dashboard for orders and stock.",
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Paystack", "Tailwind"],
        links: [{ label: "anywatchhub.company", href: "https://anywatchhub.company" }],
        featured: true,
      },
      {
        name: "HostelHunt",
        kind: "Hostel finder",
        year: "2026",
        problem:
          "Students at Central University, Miotso need one place to compare hostel prices, room types and free rooms before they commit.",
        built:
          "Search and filter hostels by price, room type, gender, walking time and amenities, with filters kept in the URL so searches can be shared. Each hostel page has a rooms-and-prices table, directions and a pre-filled WhatsApp message to the manager. Postgres with row-level security, a moderation flow for listings, and tap tracking that becomes proof for featured listings.",
        stack: ["Next.js 16", "React 19", "Supabase", "Postgres RLS", "Tailwind v4"],
        links: [{ label: "Code on GitHub", href: "https://github.com/elinam-dev/hostelhunt" }],
      },
      {
        name: "AI agent team",
        kind: "Agentic workflows",
        year: "2026",
        problem:
          "One person running a job search, two businesses and a degree can't also do daily research, lead finding, content and bookkeeping by hand.",
        built:
          "Five scheduled agents that act as departments: a job hunter that searches company job boards and tailors a CV per role, a sales agent that finds and verifies leads, a marketing planner, a LinkedIn poster and a finance reporter that reads a spreadsheet. They use MCP connectors for search, email, LinkedIn and sheets, and every outward action waits for my approval.",
        stack: ["Claude", "MCP", "Tool calling", "Scheduled runs", "Human-in-the-loop"],
        links: [],
      },
      {
        name: "Flowitec LMS",
        kind: "Learning management system",
        year: "2026",
        problem: "Flowitec, a company with 100+ employees across four countries, needed its own platform for staff training.",
        built:
          "Course management, role-based sign-in and a clean learning flow, deployed on Vercel with an automatic build-and-release pipeline. Live and in active use.",
        stack: ["Next.js", "Auth", "Vercel", "Tailwind"],
        links: [{ label: "flowitecgoandgrow.com", href: "https://flowitecgoandgrow.com" }],
      },
      {
        name: "Stock Hub",
        kind: "Inventory system",
        year: "2026",
        problem: "Small retailers need to see stock levels and sales in one place and know what to reorder.",
        built:
          "Stock tracking, sales monitoring, product management and analytics, with AI automation for restocking workflows and business insights.",
        stack: ["Next.js", "React", "AI", "Docker", "Railway"],
        links: [{ label: "Code on GitHub", href: "https://github.com/elinam-dev/stock-hub" }],
      },
      {
        name: "qa-toolkit",
        kind: "CI/CD showcase",
        year: "2026",
        problem: "I wanted a reference setup for shipping safely: nothing merges unless checks pass.",
        built:
          "A Python library with linting and a multi-version test matrix on every pull request, CI-gated merges, tag-triggered releases and webhook-triggered workflows, with the setup and release steps documented.",
        stack: ["Python", "GitHub Actions", "pytest"],
        links: [{ label: "Code on GitHub", href: "https://github.com/elinam-dev/qa-toolkit" }],
      },
      {
        name: "Company websites",
        kind: "Flowitec and GreenDev Associates",
        year: "2025–2026",
        problem: "Two companies needed sites that matched their brand and that their staff could keep current.",
        built:
          "Flowitec's corporate site built to the client's design and functional spec, and a responsive GreenDev Associates site with custom content management.",
        stack: ["Next.js", "React", "Tailwind", "CMS"],
        links: [
          { label: "flowitec.com", href: "https://flowitec.com" },
          { label: "greendevassociates.com", href: "https://greendevassociates.com" },
        ],
      },
    ],
  },
  {
    type: "experience",
    id: "experience",
    heading: "Experience",
    roles: [
      {
        title: "IT Support Officer, part-time",
        org: "Flowitec, Accra",
        when: "Nov 2026 – now",
        points: [
          "Support staff with hardware, software and network issues.",
          "Maintain flowitec.com and the company LMS, and build an internal ERP.",
        ],
      },
      {
        title: "AI Trainer, contract",
        org: "micro1, remote",
        when: "May – Jul 2026",
        points: [
          "Evaluated and ranked AI-generated code for correctness, quality and fit to the task.",
          "Wrote coding prompts and reference solutions used to train models, including game-development tasks.",
        ],
      },
      {
        title: "Founder",
        org: "AnyWatch Hub, Tema · Elikat Industries, Accra",
        when: "2025 – now",
        points: [
          "Run a nationwide watch retail business: sourcing, pricing, sales, delivery and the books.",
          "Started Elikat, which makes NFC business cards that open a live profile page.",
        ],
      },
      {
        title: "Freelance full-stack developer",
        org: "Clients across Ghana",
        when: "2020 – now",
        points: [
          "Own projects end to end: requirements, design, build, deployment and support.",
          "Integrate payments, REST APIs and AI automation; set up CI/CD for zero-downtime releases.",
        ],
      },
    ],
  },
  {
    type: "stack",
    id: "stack",
    heading: "What I work with",
    groups: [
      { label: "Front end", items: ["Next.js App Router", "React", "TypeScript", "Tailwind CSS", "Three.js"] },
      { label: "Back end and data", items: ["Node.js", "FastAPI", "PostgreSQL", "Supabase", "Prisma", "MongoDB"] },
      { label: "Shipping", items: ["Vercel", "Railway", "Docker", "GitHub Actions", "AWS", "Azure"] },
      { label: "AI", items: ["Claude Code", "Cursor", "Copilot", "MCP", "LLM tool calling"] },
    ],
  },
  {
    type: "contact",
    id: "contact",
    heading: "Work with me",
    line: "Open to remote full-stack and front-end roles, and to freelance projects. Email is the fastest way to reach me.",
    email,
    links: [
      { label: "GitHub", href: "https://github.com/elinam-dev" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/kateyelinam/" },
      { label: "CV (PDF)", href: "/Katey-Elinam-CV.pdf" },
    ],
  },
];
