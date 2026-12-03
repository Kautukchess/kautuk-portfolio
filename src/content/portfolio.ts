/**
 * Everything personal on the site lives here. Empty values are not rendered,
 * so the page never shows a dead link or an invented fact.
 */

export const profile = {
  name: "Kautuk Jain",
  role: "SDE-2 · Web",
  location: "Bengaluru, India",
  email: "kautukjain2856@gmail.com",
  /** Absolute URLs or files in /public, e.g. "/kautuk-jain-resume.pdf". Leave "" until supplied. */
  resumeUrl: "",
  linkedinUrl: "https://www.linkedin.com/in/kautuk-jain-a7617421a/",
  githubUrl: "",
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
      "Converted UI/UX designs into pixel-perfect, responsive pages",
      "Built custom WordPress themes and adapted existing ones to each project",
      "Interactive front-ends in React and Angular",
      "Storefront customisations on Shopify and BigCommerce to improve the shopping experience",
      "Kept layouts consistent and working across browsers",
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
      "Marketing websites and landing pages in Next.js, JavaScript, HTML and SCSS",
      "Page speed and front-end performance, with strong site structure and technical SEO",
      "Pixel-perfect, responsive and accessible interfaces from design requirements",
      "WordPress for site builds and content management; Gulp and Nunjucks for builds and templating",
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
      "Built a PR-review agent, wired into our development tools, that flags likely bugs and edge cases before human review",
      "Each pull request gets a merge confidence score",
      "AI-assisted workflows across page building, code review, releases and project tracking",
    ],
    tech: "Next.js · Web performance · SEO · AI agents",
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
 * Grouped skills, from the LinkedIn profile. `icon` names a logo (tool-logos.ts) or a line
 * icon for practices without one.
 */
export type Tool = { name: string; icon: string };

export const stack: { group: string; items: Tool[] }[] = [
  {
    group: "Frameworks",
    items: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Angular", icon: "angular" },
    ],
  },
  {
    group: "CMS and commerce",
    items: [
      { name: "WordPress", icon: "wordpress" },
      { name: "Shopify", icon: "shopify" },
      { name: "WooCommerce", icon: "woocommerce" },
      { name: "BigCommerce", icon: "bigcommerce" },
    ],
  },
  {
    group: "Styling and build",
    items: [
      { name: "HTML", icon: "html" },
      { name: "SCSS", icon: "sass" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Gulp", icon: "gulp" },
      { name: "Nunjucks", icon: "nunjucks" },
    ],
  },
  {
    group: "Quality",
    items: [
      { name: "Page speed", icon: "speed" },
      { name: "Technical SEO", icon: "seo" },
      { name: "Accessibility", icon: "a11y" },
      { name: "AI-assisted review", icon: "ai" },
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
  ruledOut: string;
  result: string;
  metric: { label: string; before: string; after: string; share: number; note: string };
};

/** Replace with real projects. While `sample` is true the card carries a visible SAMPLE tag. */
export const caseStudies: CaseStudy[] = [
  {
    sample: true,
    client: "Direct-to-consumer apparel store",
    role: "Lead front-end",
    stack: "Shopify · Next.js",
    year: "—",
    title: "Taking a slow Shopify storefront headless without moving the catalogue.",
    problem:
      "Product pages took about six seconds to become usable on mid-range phones, and mobile conversion trailed desktop.",
    chosen:
      "Rebuild only the storefront in Next.js on Shopify’s Storefront API, cached at the edge.",
    ruledOut:
      "Migrate to a new platform. Turned down: too much risk for the catalogue and staff workflows.",
    result:
      "Shipped in phases behind a feature flag, with the theme kept as a fallback until the numbers held.",
    metric: {
      label: "LCP",
      before: "6.1s",
      after: "1.8s",
      share: 0.78,
      note: "Sample figures. Real case studies replace this one.",
    },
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

/** Page sections in order. Each with a nav label appears in the header. */
export const sections = [
  { id: "top", nav: null },
  { id: "about", nav: "Experience" },
  { id: "skills", nav: null },
  { id: "approach", nav: "Approach" },
  { id: "work", nav: "Work" },
  { id: "services", nav: "Services" },
  { id: "blog", nav: "Blog" },
  { id: "contact", nav: "Contact" },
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
  piece: "pawn" | "rook" | "knight" | "queen";
  move: string;
  title: string;
  text: string;
}[] = [
  {
    piece: "pawn",
    move: "Pawn · steady, page by page",
    title: "Marketing sites and landing pages",
    text: "Fast Next.js or WordPress pages your marketing team can update without a developer.",
  },
  {
    piece: "rook",
    move: "Rook · straight to checkout",
    title: "Online stores",
    text: "Shopify, WooCommerce and BigCommerce storefronts, from theme work to checkout fixes.",
  },
  {
    piece: "knight",
    move: "Knight · jumps the queue",
    title: "Speed and technical SEO",
    text: "Core Web Vitals, clean semantic markup and site structure that search engines read well.",
  },
  {
    piece: "queen",
    move: "Queen · covers every direction",
    title: "Product front-ends",
    text: "React and Next.js interfaces for teams who need a feature owned from first question to handoff.",
  },
];
