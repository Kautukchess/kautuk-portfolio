/**
 * Everything personal on the site lives here. Empty values are not rendered,
 * so the page never shows a dead link or an invented fact.
 */

export const profile = {
  name: "Kautuk Jain",
  role: "SDE-2 · Web",
  location: "Bengaluru, India",
  email: "kautukjain2856@gmail.com",
  /**
   * Set by next.config.ts: "/kautuk-jain-resume.pdf" once that file is in public/, "" until then,
   * so the site never links to a missing file.
   */
  resumeUrl: process.env.NEXT_PUBLIC_RESUME_URL ?? "",
  linkedinUrl: "https://www.linkedin.com/in/kautuk-jain-a7617421a/",
  githubUrl: "https://github.com/Kautukchess",
};

export type TimelineEntry = {
  when: string;
  role: string;
  org: string;
  place: string;
  detail: string;
  /** Key work in that role, from the LinkedIn profile. */
  highlights: string[];
  tech: string;
};

/** The career timeline, oldest first, so scrolling down plays the career forward. */
export const timeline: TimelineEntry[] = [
  {
    when: "Oct 2021 – Mar 2022",
    role: "Web Designer",
    org: "Idice Systems and Technologies",
    place: "Indore",
    detail:
      "Designed and built responsive client websites: custom HTML, CSS and JavaScript builds, and WordPress for CMS-driven sites.",
    highlights: [
      "Custom builds in HTML, CSS, JavaScript and Bootstrap",
      "WordPress sites put together with page builders, so clients could edit their own content",
    ],
    tech: "HTML · CSS · JavaScript · Bootstrap · WordPress",
  },
  {
    when: "Apr 2022 – Jun 2025",
    role: "Web Developer",
    org: "ExactInk",
    place: "Indore",
    detail:
      "Turned designs into pixel-perfect pages, built custom WordPress themes, React and Angular interfaces, and storefront work on Shopify and BigCommerce.",
    highlights: [
      "Pixel-perfect, responsive pages from UI/UX designs",
      "Custom WordPress themes, and existing ones adapted per project",
      "Storefront customisations on Shopify and BigCommerce",
    ],
    tech: "React · Angular · WordPress · Shopify · BigCommerce",
  },
  {
    when: "Jun 2025 – Oct 2026",
    role: "SDE-1 · Web",
    org: "SaaS Labs",
    place: "Bengaluru",
    detail:
      "Built and optimised marketing sites and landing pages in Next.js with the marketing team, with clean semantic markup, page speed and technical SEO.",
    highlights: [
      "Marketing sites and landing pages in Next.js and SCSS",
      "Page speed, site structure and technical SEO",
      "WordPress for content; Gulp and Nunjucks for builds",
    ],
    tech: "Next.js · JavaScript · SCSS · WordPress · Gulp · Nunjucks",
  },
  {
    when: "Oct 2026 – now",
    role: "SDE-2 · Web",
    org: "SaaS Labs",
    place: "Bengaluru",
    detail:
      "Promoted to SDE-2. Owning web work end to end, and built a PR-review agent that flags likely bugs and scores each pull request’s merge confidence.",
    highlights: [
      "Made our blog multilingual with an agent workflow: give it post URLs and it translates each post, checks facts against our branding and uses the marketing team’s own wording, so translations stay on-brand",
      "AI-assisted workflows across page building, code review, releases and project tracking",
    ],
    tech: "Next.js · Web performance · SEO · AI agents · Multilingual",
  },
];

/** Education, shown under the experience timeline. */
export const education = [
  {
    when: "2021 – 2023",
    what: "Master of Computer Applications (MCA)",
    where: "LNCT Group of Colleges",
  },
  {
    when: "2016 – 2019",
    what: "Bachelor’s degree, Mathematics and Computer Application",
    where: "Dr. Harisingh Gour University, Sagar",
  },
];

/**
 * Grouped skills: the tools Kautuk uses now (Angular dropped as long unused). `icon` names a logo in
 * tool-logos.ts.
 */
export type Tool = { name: string; icon: string };

export const stack: { group: string; items: Tool[] }[] = [
  {
    group: "Core web",
    items: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "SCSS", icon: "sass" },
      { name: "JavaScript", icon: "javascript" },
    ],
  },
  {
    group: "Frameworks and libraries",
    items: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "jQuery", icon: "jquery" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Bootstrap", icon: "bootstrap" },
    ],
  },
  {
    group: "CMS and commerce",
    items: [
      { name: "WordPress", icon: "wordpress" },
      { name: "WooCommerce", icon: "woocommerce" },
      { name: "Shopify", icon: "shopify" },
      { name: "BigCommerce", icon: "bigcommerce" },
    ],
  },
  {
    group: "Tools and workflow",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Gulp", icon: "gulp" },
      { name: "Nunjucks", icon: "nunjucks" },
    ],
  },
];

export type CaseStudy = {
  sample: boolean;
  client: string;
  role: string;
  stack: string;
  year: string;
  title: string;
  problem: string;
  chosen: string;
  /** The option turned down. Leave it out rather than invent one. */
  ruledOut?: string;
  result: string;
  /** Live sites, linked under the result. */
  /** Live sites, each with a few words on what it is. */
  links?: { label: string; url: string; note?: string }[];
  /** A before/after number, only when there is a real one. */
  /** An empty label prints plain "Before" and "After". */
  metric?: { label: string; before: string; after: string; share: number; note: string };
};

/** Replace with real projects. While `sample` is true the card carries a visible SAMPLE tag. */
export const caseStudies: CaseStudy[] = [
  {
    sample: false,
    client: "SaaS Labs, in-house",
    role: "SDE-2 · Web",
    stack: "AI agent workflow",
    year: "2026",
    title: "Making our blog multilingual without losing the brand voice.",
    problem:
      "The blog was in English only, and a translation has to read like the marketing team wrote it, with the brand facts right.",
    chosen:
      "An agent workflow: give it post URLs and it translates each post, checks facts against our branding and uses the marketing team’s own wording as its base.",
    result: "Live for a month, and every day the blog gets new clicks and visits from new regions.",
    // No traffic figures on purpose: the panel shows the change in words.
    metric: {
      label: "Reach",
      before: "English readers",
      after: "New regions daily",
      share: 0.85,
      note: "",
    },
  },
  {
    sample: false,
    client: "Freelance clients",
    role: "Freelance",
    stack: "WordPress · WooCommerce · Custom themes",
    year: "—",
    title: "Stores and sites for small businesses, built on WordPress.",
    problem:
      "Five clients each needed a site: a store for custom handcrafted sneakers, a store for menstrual cups, a directory of doctors and hospitals in Sagar, an astrologer’s official site, and Invitationwale.",
    chosen:
      "Custom WordPress themes for each: the two stores with WooCommerce (product pages, cart, checkout and customer accounts), Dvakhana as a directory of doctors and hospitals, and the official site for Astro Chetan Joshi.",
    result: "Five client sites, built as freelance work.",
    links: [
      { label: "Threadune", url: "https://www.threadune.com/", note: "WooCommerce store" },
      { label: "Auleaves", url: "https://auleaves.com/", note: "WooCommerce store" },
      {
        label: "Dvakhana",
        url: "https://dvakhana.com/",
        note: "Directory of doctors and hospitals in Sagar",
      },
      {
        label: "Astro Chetan Joshi",
        url: "https://www.astrochetanjoshi.com/",
        note: "An astrologer’s official site",
      },
      // Serves over http only.
      { label: "Invitationwale", url: "http://invitationwale.com/", note: "Client site" },
    ],
  },
];

export type BlogPost = {
  title: string;
  summary: string;
  date: string;
  minutes: number;
  /** Leave "" while there is no post to link to: the row is then not a link. */
  url: string;
  sample: boolean;
};

/** Replace with real posts. While `sample` is true the row carries a visible SAMPLE tag. */
export const blogPosts: BlogPost[] = [
  {
    title: "Why the old Shopify theme stayed on as a fallback",
    summary: "Shipping a headless storefront in phases, and what the safety net cost.",
    date: "—",
    minutes: 6,
    url: "",
    sample: true,
  },
  {
    title: "Core Web Vitals for WooCommerce stores, in plain terms",
    summary: "What LCP, INP and CLS mean for a store owner, and the three fixes that move them.",
    date: "—",
    minutes: 8,
    url: "",
    sample: true,
  },
  {
    title: "Read the position before you move",
    summary: "How I read an unfamiliar codebase before changing a line of it.",
    date: "—",
    minutes: 5,
    url: "",
    sample: true,
  },
];

/**
 * Page sections in order. Each with a nav label appears in the header. Each section after the
 * hero carries a label on the page's left line: its move and a short name. The moves are one
 * pawn marching up the e-file, a square a section, until it promotes at Contact (6. e8=Q).
 */
export const sections = [
  { id: "top", nav: null, label: null },
  { id: "about", nav: "Experience", label: "1. e3 · Experience" },
  { id: "skills", nav: null, label: "2. e4 · Tools" },
  { id: "approach", nav: "Approach", label: "3. e5 · Approach" },
  { id: "work", nav: "Work", label: "4. e6 · Work" },
  { id: "services", nav: "Services", label: "5. e7 · Services" },
  // The blog returns (section, nav item and /blog route) once a real post exists; the sample
  // posts in blogPosts are kept for it and for the /board version.
  { id: "contact", nav: "Contact", label: "6. e8=Q · Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/** The four numbers under the hero. */
export const facts = [
  { value: "5+", label: "Years building for the web" },
  { value: "4", label: "Roles, from web designer to SDE-2" },
  { value: "3", label: "eCommerce platforms shipped on" },
  { value: "1", label: "PR-review agent built for my team" },
];

/** Each service with the chess piece whose move fits it. */
export const services: {
  piece: "pawn" | "rook" | "knight" | "bishop" | "queen" | "king";
  move: string;
  title: string;
  text: string;
}[] = [
  {
    piece: "queen",
    move: "Queen · covers every direction",
    title: "AI workflows and automations",
    text: "AI tools that automate the repetitive work and personalise content, across page building, code review, releases and project tracking.",
  },
  {
    piece: "pawn",
    move: "Pawn · steady, page by page",
    title: "Marketing sites and landing pages",
    text: "Fast Next.js pages or custom WordPress themes, built so your marketing team can update them without a developer.",
  },
  {
    piece: "rook",
    move: "Rook · straight to checkout",
    title: "Online stores",
    text: "Shopify, WooCommerce and BigCommerce storefronts, from custom themes to checkout fixes.",
  },
  {
    piece: "knight",
    move: "Knight · jumps the queue",
    title: "Pixel-perfect, fast and SEO-ready pages",
    text: "Built from your design: mobile-first, accessible and checked across browsers, with strong Core Web Vitals, clean semantic markup and a site structure search engines read well.",
  },
  {
    piece: "bishop",
    move: "Bishop · precise on the diagonal",
    title: "Product front-ends",
    text: "React and Next.js interfaces for teams who need a feature owned from first question to handoff.",
  },
  {
    piece: "king",
    move: "King · castles to safety",
    title: "Hosting and migrations",
    text: "Moving a site between hosts without drama, including DNS, SSL and server set-up on cPanel, WP Engine, GoDaddy and Hostinger.",
  },
];
