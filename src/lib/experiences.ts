export type GalleryImage = {
  src: string;
  label: string;
  width?: number;
  height?: number;
  browserLabel?: string;
  mediaType?: "image" | "video";
};

export type Experience = {
  slug: string;
  liveUrl?: string;
  role: string;
  company: string;
  location: string;
  date: string;
  status?: string;
  category: string;
  showOnHomepage?: boolean;
  summary: string;
  problem?: string[];
  descriptionTitle?: string;
  description: string[];
  highlights: string[];
  techStack: string[];
  gallery: GalleryImage[];
  galleryLayout?: "stacked" | "grid";
  galleryUniformSize?: boolean;
  galleryPresentation?: "browser" | "image";
};

export const experiences: Experience[] = [
  {
    slug: "kitt-medical",
    role: "Full Stack Software Engineer",
    company: "Kitt Medical",
    location: "UK",
    date: "August 2025",
    category: "Client work / Healthcare SaaS",
    summary:
      "Full-stack engineering for Kitt Medical, the UK platform schools and venues use to manage their emergency allergy kits and staff training.",
    problem: [
      "Schools and venues that keep emergency adrenaline pens need every kit in date, staff trained to use them, and a record of that training.",
      "Kitt Medical supplies the kits and the software around them, so venue administrators can manage kits, staff, training records and certificates in one place.",
    ],
    descriptionTitle: "What I built",
    description: [
      "I work across the whole product: the Next.js frontend, the Node.js, Express and TypeScript backend on MySQL with TypeORM, and the integrations that connect it to the rest of the business.",
      "That covers venue administration, staff training, training records, certificates and reminders, plus a team dashboard for medication restocking, scheduled jobs and internal customer tooling.",
      "The platform syncs with Monday.com, connects to Typeform, sends transactional emails and reminders through MailerSend, and handles Meta Ads and Google Ads attribution.",
      "Production data changes run as scripts that dry-run first, take a backup and can be undone. Every release is tested on staging before it reaches production.",
    ],
    highlights: [
      "Venue administration, staff training, training records and certificates",
      "Automated reminders and MailerSend transactional emails",
      "Medication-restocking dashboard for the operations team",
      "Monday.com sync and Typeform integrations",
      "Meta Ads and Google Ads attribution",
      "Scheduled jobs and customer support tooling",
      "Dry-run-first data scripts with backups and undo",
      "Releases tested on staging before production",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MySQL",
      "TypeORM",
      "Tailwind CSS",
      "Vercel",
      "Krystal Server",
      "GitHub Actions",
      "Monday API",
      "Typeform API",
      "MailerSend",
      "Meta Ads",
      "Google Ads",
    ],
    gallery: [
      {
        src: "/experience/kitt-medical/todo-dashboard.png",
        label: "Kitt Medical task dashboard for medication restocking",
        width: 1915,
        height: 874,
        browserLabel: "Kitt Medical / Team dashboard",
      },
    ],
  },
  {
    slug: "ryvalise",
    liveUrl: "https://ryvalise.com",
    role: "Founder",
    company: "Ryvalise",
    location: "Casablanca",
    date: "August 2026",
    category: "Competitive Intelligence SaaS",
    galleryLayout: "grid",
    galleryUniformSize: false,
    galleryPresentation: "browser",
    summary:
      "Founded and built Ryvalise, a competitive intelligence platform that monitors competitor websites and turns meaningful changes into concise, source-backed briefs.",
    description: [
      "Ryvalise watches pricing, product, messaging, launch, changelog, and other important competitor pages while filtering out noisy edits.",
      "I built the product end to end, including the monitoring workflow, competitor workspaces, change history, daily and weekly briefs, and AI-powered answers grounded in tracked activity.",
      "The platform delivers updates through Slack and Discord and connects with AI clients such as ChatGPT, Claude, Cursor, and Codex through a read-only MCP integration.",
    ],
    highlights: [
      "End-to-end product strategy, design, and full-stack development",
      "Scheduled competitor website monitoring across high-value pages",
      "Noise-aware change detection and source-backed summaries",
      "Competitor workspaces, scan coverage, and page-level controls",
      "Daily activity views and weekly market briefs",
      "Grounded AI answers through a read-only MCP integration",
      "Slack and Discord delivery workflows",
      "Production infrastructure and deployment",
    ],
    techStack: [
      "Next.js",
      "Convex",
      "Tailwind CSS",
      "Hetzner",
      "Netlify",
      "Playwright",
      "OpenAI API",
    ],
    gallery: [
      {
        src: "/experience/ryvalise/landing-hero.png",
        label: "Ryvalise landing page hero and navigation",
        width: 1904,
        height: 941,
        browserLabel: "ryvalise.com / Home",
      },
      {
        src: "/experience/ryvalise/notifications.png",
        label: "Ryvalise notifications page",
        width: 1902,
        height: 940,
        browserLabel: "ryvalise.com / Notifications",
      },
    ],
  },
  {
    slug: "shortmagic-ai",
    role: "Co-founder",
    company: "Shortmagic.ai (AI SaaS)",
    location: "Casablanca",
    date: "April 2024",
    status: "No longer live",
    category: "AI SaaS",
    summary:
      "AI SaaS that turns prompts and source material into short-form content workflows.",
    description: [
      "Shortmagic turned Reddit posts, PDFs, YouTube videos, and prompts into video concepts, slideshows, visuals, voiceovers, and subtitles.",
      "I worked across the generation flow, branding tools, and the path from source material to publishable asset.",
      "The product reduced the time between an idea and a finished post.",
    ],
    highlights: [
      "AI-generated short-form content workflows",
      "Prompt-to-slideshow generation",
      "Support for source material like Reddit posts, PDFs, and YouTube videos",
      "Branding layer for creators and product marketing",
    ],
    techStack: [
      "AWS",
      "Next.js",
      "Prisma",
      "TypeScript",
      "Vercel",
      "GitHub",
      "GitHub Actions",
      "Tailwind CSS",
      "AWS Lambda",
      "AWS S3",
      "Stripe",
    ],
    galleryLayout: "grid",
    gallery: [
      {
        src: "/experience/shortmagic-ai/marketing-site.png",
        label: "Shortmagic marketing website",
        width: 922,
        height: 669,
        browserLabel: "Shortmagic / Marketing site",
      },
      {
        src: "/experience/shortmagic-ai/ai-video-workflow.png",
        label: "Shortmagic AI video creation workflow",
        width: 1527,
        height: 936,
        browserLabel: "Shortmagic / AI video studio",
      },
    ],
  },
  {
    slug: "feedbackloop",
    role: "Founder",
    company: "FeedbackLoop (Acquired)",
    location: "Casablanca",
    date: "January 2024",
    category: "B2B Web App",
    summary:
      "FeedbackLoop scaled to 700 users as a product for prioritizing feedback and publishing transparent roadmaps.",
    description: [
      "FeedbackLoop collected requests, helped teams prioritize them, and published public roadmaps.",
      "I built the product and handled marketing, blog content, SEO, and distribution.",
      "It reached 700 users before acquisition.",
    ],
    highlights: [
      "Feedback collection for B2B teams",
      "Feature prioritization and public roadmaps",
      "Marketing, blog, SEO, and distribution",
      "Scaled to 700 users",
      "Built, launched, and acquired",
    ],
    techStack: [
      "Next.js",
      "Prisma",
      "TypeScript",
      "Vercel",
      "GitHub",
      "GitHub Actions",
      "Tailwind CSS",
      "Stripe",
    ],
    galleryLayout: "grid",
    gallery: [
      {
        src: "/experience/feedbackloop/marketing-site.png",
        label: "FeedbackLoop marketing website",
        width: 1599,
        height: 812,
        browserLabel: "FeedbackLoop / Marketing site",
      },
      {
        src: "/experience/feedbackloop/roadmap-board.png",
        label: "FeedbackLoop public product roadmap",
        width: 1881,
        height: 937,
        browserLabel: "FeedbackLoop / Public roadmap",
      },
    ],
  },
  {
    slug: "tagu",
    role: "Co-founder",
    company: "TagU (B2B SaaS)",
    location: "Casablanca",
    date: "April 2023",
    category: "B2B SaaS",
    summary:
      "B2B SaaS for async collaboration and team workflows, built with four friends.",
    description: [
      "TagU combined team workspaces, collaboration features, a browser extension, and subscriptions.",
      "I built the landing page, extension frontend, backend features, workspace flows, settings, and payment logic.",
      "It was an end-to-end product build rather than a marketing site alone.",
    ],
    highlights: [
      "Built with four friends",
      "Next.js and Tailwind CSS landing page on Vercel",
      "React and Tailwind CSS extension frontend",
      "Supabase backend features",
      "Settings pages and payment logic",
      "Team workspace features",
    ],
    techStack: [
      "React.js",
      "TypeScript",
      "Chrome API",
      "Supabase",
      "Stripe",
      "Tailwind CSS",
    ],
    galleryLayout: "grid",
    gallery: [
      {
        src: "/experience/tagu/product-demo.mp4",
        label: "TagU product demo",
        browserLabel: "TagU / Product demo",
        mediaType: "video",
      },
      {
        src: "/experience/tagu/use-cases.png",
        label: "TagU collaboration use cases",
        width: 1067,
        height: 747,
        browserLabel: "TagU / Use cases",
      },
    ],
  },
];

export function getExperience(slug: string) {
  return experiences.find((experience) => experience.slug === slug);
}
