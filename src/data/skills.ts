export interface SkillGroup {
  category: string;
  skills: string[];
}

export const SKILLS_LIST: string[] = [
  "Social Media Management",
  "Content Creation",
  "Copywriting",
  "Canva Design",
  "Meta Ads",
  "Google Ads",
  "Branding",
  "Marketing Strategy",
  "Audience Targeting",
  "Campaign Analysis",
  "Creative Planning",
  "Search Engine Optimization (SEO)",
  "Google Business Profile Optimization",
  "Web Development",
];

export const FLOATING_TILES_SKILLS = [
  { label: "Social Media Marketing", accent: true },
  { label: "Meta Ads", accent: false },
  { label: "Content Strategy", accent: false },
  { label: "Branding", accent: true },
  { label: "Creative Thinking", accent: false },
  { label: "Campaign Planning", accent: false },
  { label: "Audience Research", accent: true },
  { label: "Digital Strategy", accent: false },
  { label: "SEO", accent: true },
  { label: "Web Development", accent: false },
] as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Creative & Content",
    skills: [
      "Social Media Management",
      "Content Creation",
      "Copywriting",
      "Canva Design",
      "Branding",
    ],
  },
  {
    category: "Strategy & Performance",
    skills: [
      "Marketing Strategy",
      "Creative Planning",
      "Meta Ads",
      "Google Ads",
      "Audience Targeting",
      "Campaign Analysis",
    ],
  },
  {
    category: "Search & Web Presence",
    skills: [
      "Search Engine Optimization (SEO)",
      "Google Business Profile Optimization",
      "Web Development",
    ],
  },
];

export const CERTIFICATES = [
  {
    id: "google",
    issuer: "Google",
    title: "Digital Marketing & Search Fundamentals",
    logo: "/images/certificates/google-logo.webp",
  },
  {
    id: "hubspot",
    issuer: "HubSpot Academy",
    title: "Content Marketing & Inbound Strategy",
    logo: "/images/certificates/hubspot.jpg",
  },
  {
    id: "meta",
    issuer: "Meta",
    title: "Social Media & Performance Advertising",
    logo: "/images/certificates/meta.jpg",
  },
];
