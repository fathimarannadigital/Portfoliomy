export interface ProjectShowcaseItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  deliverables: string[];
  approach: string;
  tools: string[];
  accentTag: string;
  isConceptShowcase?: boolean;
}

export const PROJECTS_ROW_ONE: ProjectShowcaseItem[] = [
  {
    id: "social-media-campaigns",
    title: "Brand Presence & Reel Strategy",
    category: "Social Media Campaigns",
    summary:
      "Structured monthly social media calendars combining educational carousels, brand storytelling, and consistent visual templates tailored for growing local brands.",
    deliverables: [
      "30-day content calendar",
      "Carousel & Reel hook scripts",
      "Canva visual grid system",
    ],
    approach:
      "Focused on clarity, audience relevance, and repeatable visual formats that help small businesses stay consistent without losing brand voice.",
    tools: ["Instagram", "Canva", "AI Content Planning"],
    accentTag: "SMM",
  },
  {
    id: "meta-ads-campaigns",
    title: "Targeted Lead Generation Funnel",
    category: "Meta Ads Campaigns",
    summary:
      "Campaign architecture designed to connect local businesses in Kerala with high-intent audiences through clear ad copy, creative testing, and audience segmentation.",
    deliverables: [
      "Campaign objective & funnel setup",
      "Audience targeting structure",
      "Ad copy & creative variations",
    ],
    approach:
      "Built around matching the right message to audience awareness stages, pairing thumb-stopping visuals with straightforward calls to action.",
    tools: ["Meta Ads Manager", "Audience Insights", "Copywriting"],
    accentTag: "PERFORMANCE",
  },
  {
    id: "social-media-audits",
    title: "Profile & Content Audit Framework",
    category: "Social Media Audits",
    summary:
      "Comprehensive review of bio positioning, content pillars, engagement patterns, and visual consistency to identify quick wins and long-term growth gaps.",
    deliverables: [
      "Bio & link-in-bio optimization",
      "Content pillar gap analysis",
      "Actionable 4-week roadmap",
    ],
    approach:
      "Evaluates every touchpoint from a first-time visitor's perspective so brands make an immediate, credible impression.",
    tools: ["Account Analytics", "Competitor Research", "Strategy Docs"],
    accentTag: "AUDIT",
  },
  {
    id: "creative-ad-copywriting",
    title: "Conversion-Focused Ad Copy Systems",
    category: "Creative Ad Copywriting",
    summary:
      "Headline frameworks, primary text hooks, and value-driven messaging crafted to turn scrollers into curious prospects without hype or fluff.",
    deliverables: [
      "Hook & headline matrix",
      "Pain-point & benefit angles",
      "CTA testing variations",
    ],
    approach:
      "Uses natural, conversational language grounded in real customer questions and AI-assisted research.",
    tools: ["Copywriting", "AI Research", "A/B Messaging"],
    accentTag: "COPY",
  },
];

export const PROJECTS_ROW_TWO: ProjectShowcaseItem[] = [
  {
    id: "content-strategy",
    title: "SEO Blog & Authority Roadmap",
    category: "Content Strategy",
    summary:
      "Search-intent-driven editorial planning that maps customer questions to structured blog topics, internal links, and clear website conversion paths.",
    deliverables: [
      "Keyword & topic cluster map",
      "On-page SEO content briefs",
      "Readability & structure guidelines",
    ],
    approach:
      "Balances human readability with clear heading hierarchy and search intent so content serves both readers and Google.",
    tools: ["SEO Research", "Content Planning", "Editorial Briefs"],
    accentTag: "CONTENT",
  },
  {
    id: "poster-creative-design",
    title: "Brand Identity & Campaign Posters",
    category: "Poster and Creative Design",
    summary:
      "High-contrast promotional posters, story templates, and campaign visuals crafted in Canva to maintain a cohesive, recognizable brand aesthetic.",
    deliverables: [
      "Campaign poster suite",
      "Reusable story & post templates",
      "Typography & colour pairing",
    ],
    approach:
      "Prioritizes clean hierarchy, readable mobile typography, and intentional colour contrast.",
    tools: ["Canva", "Brand Guidelines", "Visual Design"],
    accentTag: "DESIGN",
  },
  {
    id: "marketing-research",
    title: "Local Market & Competitor Analysis",
    category: "Marketing Research",
    summary:
      "Deep-dive audience and competitor research for businesses in Malappuram and Kerala to uncover positioning opportunities and underserved search demand.",
    deliverables: [
      "Competitor positioning matrix",
      "Local search & GBP audit",
      "Channel priority recommendations",
    ],
    approach:
      "Combines AI-assisted synthesis with practical local market understanding to guide smarter marketing decisions.",
    tools: ["Market Research", "Google Business Profile", "AI Tools"],
    accentTag: "RESEARCH",
  },
  {
    id: "seo-web-presence",
    title: "SEO-Ready Business Website Build",
    category: "Web Development & SEO",
    summary:
      "Fast, mobile-responsive business websites structured with clean semantic headings, local SEO signals, and clear enquiry flows.",
    deliverables: [
      "Responsive multi-page layout",
      "On-page SEO & meta structure",
      "Contact & lead capture integration",
    ],
    approach:
      "Treats the website as the central hub of all marketing, supporting social, ads, and organic search together.",
    tools: ["WordPress", "Next.js", "On-Page SEO"],
    accentTag: "WEB + SEO",
  },
];
