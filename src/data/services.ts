export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  tag: string;
  description: string;
  includes: string[];
  outcome: string;
  iconName:
    | "Share2"
    | "Target"
    | "PenTool"
    | "Sparkles"
    | "Lightbulb"
    | "Search"
    | "Globe";
}

export type ServiceIconName =
  | "PenTool"
  | "Share2"
  | "Globe"
  | "Target"
  | "Search"
  | "Sparkles"
  | "Lightbulb";

export type Service = {
  slug: string;
  title: string;
  heroHeading: string;
  shortDescription: string;
  tagline: string;
  icon: ServiceIconName;
  overview: string[];
  included: { title: string; description: string }[];
  audience: string[];
  process: { step: string; description: string }[];
  tools: string[];
  faqs: { question: string; answer: string }[];
  seo: { title: string; description: string };
  relatedProjectSlugs: string[];
};

export const SERVICES: ServiceItem[] = [
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    shortTitle: "Social Media",
    tag: "SMM",
    description:
      "Build a strong, consistent social media presence with engaging content, smart calendar planning, and audience-first storytelling across Instagram and Facebook.",
    includes: [
      "Content calendar & theme planning",
      "Creative reel & carousel concepts",
      "Profile optimization & visual consistency",
      "Audience engagement & growth tracking",
    ],
    outcome: "Stronger brand recall and meaningful audience connection.",
    iconName: "Share2",
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    shortTitle: "Meta & Google Ads",
    tag: "ADS",
    description:
      "Reach prospective customers at the right moment with targeted Meta Ads and Google Ads campaigns built around clear objectives and continuous optimization.",
    includes: [
      "Meta Ads & Google Ads campaign setup",
      "Audience targeting & ad copywriting",
      "Creative direction for high-intent clicks",
      "Campaign monitoring & performance analysis",
    ],
    outcome: "Focused reach, qualified leads, and measurable ad efficiency.",
    iconName: "Target",
  },
  {
    id: "content-marketing",
    title: "Content Marketing",
    shortTitle: "Content Strategy",
    tag: "CONTENT",
    description:
      "Attract, educate, and engage your target audience with strategic blog articles, website copy, and storytelling that reflects your brand voice.",
    includes: [
      "Content strategy & topic research",
      "SEO-friendly website & blog writing",
      "Brand messaging & persuasive copywriting",
      "AI-assisted research & editorial workflows",
    ],
    outcome: "Trust-building content that informs readers and supports conversions.",
    iconName: "PenTool",
  },
  {
    id: "brand-strategy",
    title: "Brand Strategy",
    shortTitle: "Brand Strategy",
    tag: "BRAND",
    description:
      "Define how your business sounds, looks, and positions itself online so every touchpoint feels cohesive, memorable, and aligned with your audience.",
    includes: [
      "Brand positioning & tone of voice",
      "Competitor & audience research",
      "Visual direction & Canva design systems",
      "Consistent cross-channel messaging",
    ],
    outcome: "A clear, distinctive identity that stands out in your market.",
    iconName: "Sparkles",
  },
  {
    id: "creative-campaign-planning",
    title: "Creative Campaign Planning",
    shortTitle: "Campaign Planning",
    tag: "CAMPAIGNS",
    description:
      "Turn seasonal moments, product launches, and brand milestones into structured creative campaigns combining visuals, copy, and distribution.",
    includes: [
      "Campaign concept & hook ideation",
      "Multi-format creative & poster direction",
      "Launch timeline & channel coordination",
      "Post-campaign review & learnings",
    ],
    outcome: "Coordinated campaigns that capture attention and drive action.",
    iconName: "Lightbulb",
  },
  {
    id: "seo",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO & Local Search",
    tag: "SEO",
    description:
      "Improve your Google visibility and attract organic traffic through keyword research, on-page optimization, content structure, and Google Business Profile optimization.",
    includes: [
      "Keyword research & search intent mapping",
      "On-page SEO & content optimization",
      "Google Business Profile optimization for local search",
      "Technical basics & backlink strategy",
    ],
    outcome: "Higher organic visibility for local and search-driven customers.",
    iconName: "Search",
  },
  {
    id: "web-development",
    title: "Web Development",
    shortTitle: "Web Development",
    tag: "WEB",
    description:
      "Build fast, mobile-responsive, and SEO-friendly websites that complete your digital presence and turn visitors into enquiries.",
    includes: [
      "Responsive business & portfolio websites",
      "WordPress & modern web design",
      "SEO-ready structure & clean navigation",
      "Conversion-focused landing pages & forms",
    ],
    outcome: "A reliable digital home you own, control, and grow on.",
    iconName: "Globe",
  },
];

/**
 * Dedicated Service Pages (/services/[slug]).
 * Adding a new service here automatically generates its route,
 * adds it to navigation, and includes it in the sitemap.
 */
export const SERVICE_PAGES: Service[] = [
  {
    slug: "content-marketing",
    title: "Content Marketing",
    heroHeading: "Best Content Marketer",
    shortDescription:
      "Strategic blog writing, website copy, social captions, and brand storytelling built to educate and build trust.",
    tagline:
      "Turn ideas into clear, helpful content that earns attention and builds lasting brand trust.",
    icon: "PenTool",
    overview: [
      "Great marketing starts with saying the right thing to the right person. Content marketing helps your business answer real customer questions, explain your value clearly, and stay memorable without relying on pushy sales tactics.",
      "As an AI Digital Marketing Strategist in Malappuram, I combine audience research, AI-assisted topic planning, and natural human copywriting so every blog post, website page, and caption sounds authentic to your brand.",
    ],
    included: [
      {
        title: "Content Strategy & Calendar",
        description:
          "Structured monthly topic plans aligned with your business goals, seasonal moments, and audience questions.",
      },
      {
        title: "Blog & Article Writing",
        description:
          "Clear, search-intent-focused articles structured for both human readability and Google visibility.",
      },
      {
        title: "Website & Ad Copywriting",
        description:
          "Persuasive headlines, service page copy, and ad text that communicate benefits without jargon.",
      },
      {
        title: "Social Captions & Hooks",
        description:
          "Engaging post captions, carousel text, and opening hooks tailored to Instagram, Facebook, and LinkedIn.",
      },
      {
        title: "Video Scripts & Reel Ideas",
        description:
          "Short-form script outlines and visual prompts so recording reels or explainer videos feels effortless.",
      },
      {
        title: "Content Repurposing & Brand Voice",
        description:
          "Turning one core article or idea into multiple formats while keeping a consistent, recognizable tone.",
      },
    ],
    audience: [
      "Local businesses in Malappuram & Kerala building online trust",
      "Startups explaining a new product or service clearly",
      "Schools, institutes & educators sharing helpful guidance",
      "Food, lifestyle & personal brands growing an organic audience",
    ],
    process: [
      {
        step: "01. Audience & Topic Research",
        description:
          "Identify what your ideal customers are searching for, asking, and comparing before they buy.",
      },
      {
        step: "02. Editorial & Voice Planning",
        description:
          "Define your tone of voice, content pillars, and a realistic publishing calendar.",
      },
      {
        step: "03. Writing & SEO Structuring",
        description:
          "Draft clear, scannable copy with natural keyword placement, strong headings, and clear calls to action.",
      },
      {
        step: "04. Review & Repurposing",
        description:
          "Refine messaging with your feedback and adapt key pieces for social posts, reels, or email.",
      },
    ],
    tools: [
      "Google Search Console",
      "Google Keyword Planner",
      "Canva",
      "AI Research & Planning Tools",
    ],
    faqs: [
      {
        question: "Why does my business need content marketing?",
        answer:
          "Customers research online before they enquire or buy. Helpful content builds credibility, answers common questions early, and helps your website and social channels get discovered organically.",
      },
      {
        question: "Do you write SEO-friendly website copy and blog posts?",
        answer:
          "Yes. Every website page and blog article is structured around real search intent, clear headings, and natural keyword usage, never robotic keyword stuffing.",
      },
      {
        question: "How do you use AI in content marketing?",
        answer:
          "I use AI tools to speed up topic research, outline organization, and angle exploration, while keeping the final writing, brand voice, and fact-checking human and authentic.",
      },
      {
        question: "Can we start with website copy before doing ongoing blogs?",
        answer:
          "Yes. Many businesses begin by clarifying their homepage and service pages first, then add monthly blog or social content.",
      },
    ],
    seo: {
      title:
        "Content Marketing in Malappuram | Fathima Ranna | AI Digital Marketing Strategist",
      description:
        "Strategic content marketing in Malappuram by Fathima Ranna: content calendars, SEO blog writing, website copywriting, captions, and brand voice strategy.",
    },
    relatedProjectSlugs: ["content-strategy", "creative-ad-copywriting"],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    heroHeading: "Best Social Media Marketer",
    shortDescription:
      "Consistent content planning, Canva creatives, reel concepts, and audience-first social media management.",
    tagline:
      "Build a recognizable, consistent social media presence that connects with your audience every week.",
    icon: "Share2",
    overview: [
      "Showing up consistently on Instagram, Facebook, and LinkedIn takes more than posting random graphics. Your profile, visual style, captions, and content mix need to work together so visitors immediately understand what you offer.",
      "I help businesses in Malappuram and beyond turn their social media pages into cohesive brand channels, combining creative Canva design, practical content calendars, and regular performance reviews.",
    ],
    included: [
      {
        title: "Profile Setup & Optimization",
        description:
          "Clear bio positioning, highlight covers, link structure, and visual alignment so first-time visitors convert.",
      },
      {
        title: "Monthly Content Calendars",
        description:
          "Balanced mix of educational, promotional, behind-the-scenes, and community posts planned ahead.",
      },
      {
        title: "Post, Carousel & Reel Creation",
        description:
          "Scroll-stopping Canva carousels, posters, and short-form reel concepts tailored to your brand.",
      },
      {
        title: "Social Media Audits",
        description:
          "Detailed review of your current content, profile gaps, and quick wins to improve clarity and engagement.",
      },
      {
        title: "Competitor & Trend Research",
        description:
          "Tracking what resonates in your niche and adapting relevant formats without losing your brand identity.",
      },
      {
        title: "Engagement & Performance Review",
        description:
          "Guidance on audience interaction plus regular reviews of reach, saves, shares, and profile actions.",
      },
    ],
    audience: [
      "Food brands, cafes & retail businesses wanting stronger local buzz",
      "Schools & training institutes connecting with students and parents",
      "Service businesses & clinics building everyday trust",
      "Founders & startups launching their brand presence",
    ],
    process: [
      {
        step: "01. Profile & Competitor Audit",
        description:
          "Review your current social presence, audience behaviour, and what competitors are doing.",
      },
      {
        step: "02. Content Pillars & Visual System",
        description:
          "Establish 3 to 4 repeatable content themes and a clean Canva template style for consistency.",
      },
      {
        step: "03. Creation & Scheduling",
        description:
          "Design posts, write captions, plan reel hooks, and organize the monthly publishing flow.",
      },
      {
        step: "04. Insights & Iteration",
        description:
          "Review what formats earned the best engagement and refine next month's calendar.",
      },
    ],
    tools: ["Instagram", "Facebook", "LinkedIn", "Canva", "Meta Business Suite"],
    faqs: [
      {
        question: "Which platforms do you focus on?",
        answer:
          "Primarily Instagram and Facebook for local and consumer brands, along with LinkedIn for B2B, professional services, and personal branding.",
      },
      {
        question: "Can I get a one-time Social Media Audit before monthly work?",
        answer:
          "Yes. A social media audit is a great starting point if you want clear, actionable feedback on your bio, content mix, and visual consistency.",
      },
      {
        question: "Do you design the posts and carousels too?",
        answer:
          "Yes. I design clean, brand-aligned posts, carousels, and promotional posters using Canva, alongside writing the captions and reel concepts.",
      },
      {
        question: "How often should a business post on social media?",
        answer:
          "Consistency matters more than volume. Together we choose a realistic weekly schedule, often 3 to 5 quality posts per week, that your business can sustain.",
      },
    ],
    seo: {
      title:
        "Social Media Marketing in Malappuram | Fathima Ranna | AI Digital Marketing Strategist",
      description:
        "Social media marketing in Malappuram by Fathima Ranna: Instagram & Facebook strategy, monthly calendars, Canva design, reels, and social media audits.",
    },
    relatedProjectSlugs: [
      "social-media-campaigns",
      "social-media-audits",
      "poster-creative-design",
    ],
  },
  {
    slug: "web-development",
    title: "Web Development",
    heroHeading: "Best Web Developer",
    shortDescription:
      "Fast, mobile-responsive, SEO-ready business and portfolio websites built to turn visitors into enquiries.",
    tagline:
      "A modern, mobile-friendly website that anchors your digital presence and makes it easy to find you on Google.",
    icon: "Globe",
    overview: [
      "Social media brings attention, but your website is the digital home you actually own. A slow, outdated, or confusing site causes potential customers to leave before they ever contact you.",
      "I build clean, responsive websites using WordPress and modern Next.js frameworks, structured from day one with clear navigation, mobile usability, contact forms, and on-page SEO fundamentals.",
    ],
    included: [
      {
        title: "Responsive Business & Portfolio Sites",
        description:
          "Layouts designed mobile-first so your site looks sharp on phones, tablets, laptops, and wide screens.",
      },
      {
        title: "Landing Pages for Campaigns",
        description:
          "Focused pages built to support Meta Ads or Google Ads with clear messaging and enquiry forms.",
      },
      {
        title: "WordPress or Next.js Builds",
        description:
          "Practical platform choice based on whether you need easy self-editing (WordPress) or custom speed (Next.js).",
      },
      {
        title: "SEO-Friendly Structure",
        description:
          "Clean heading hierarchy, metadata, semantic HTML, and internal linking ready for search engines.",
      },
      {
        title: "Speed & Mobile Optimization",
        description:
          "Optimized images, clean layouts, and smooth performance so visitors don't bounce on mobile networks.",
      },
      {
        title: "Contact Forms & Local Setup",
        description:
          "Working enquiry forms plus guidance on Google Business Profile and basic analytics integration.",
      },
    ],
    audience: [
      "Businesses in Malappuram launching their first professional website",
      "Companies replacing an outdated, non-mobile-friendly site",
      "Service providers needing dedicated landing pages for ads",
      "Personal brands, educators & consultants showcasing their work",
    ],
    process: [
      {
        step: "01. Goals & Sitemap Planning",
        description:
          "Define the exact pages, user flow, and key actions you want visitors to take.",
      },
      {
        step: "02. Copy & Visual Layout",
        description:
          "Organize clear messaging and design a clean, brand-aligned interface.",
      },
      {
        step: "03. Development & SEO Basics",
        description:
          "Build the responsive site in WordPress or Next.js with metadata, alt text, and working forms.",
      },
      {
        step: "04. Testing & Launch",
        description:
          "Test across mobile and desktop screen sizes, check form delivery, and launch cleanly.",
      },
    ],
    tools: [
      "WordPress",
      "Next.js",
      "Tailwind CSS",
      "Google Business Profile",
      "Google Search Console",
    ],
    faqs: [
      {
        question: "Should my business use WordPress or a custom Next.js website?",
        answer:
          "If you want to update blog posts or pages frequently on your own with a familiar dashboard, WordPress is a great fit. If you want maximum speed and a tailored interactive experience, Next.js is ideal.",
      },
      {
        question: "Will my website work properly on mobile phones?",
        answer:
          "Yes. Every website is built mobile-first and tested across mobile, tablet, and desktop widths so text, buttons, and forms are easy to use everywhere.",
      },
      {
        question: "Do you include basic SEO setup when building a website?",
        answer:
          "Yes. Clean page titles, meta descriptions, proper H1/H2 structure, image alt text, and sitemap setup are built in from the start.",
      },
      {
        question: "Can you help connect my website with Google Business Profile?",
        answer:
          "Yes. Linking your website with an optimized Google Business Profile is one of the best ways for local businesses in Malappuram to get found on Google.",
      },
    ],
    seo: {
      title:
        "Web Development in Malappuram | Fathima Ranna | AI Digital Marketing Strategist",
      description:
        "Responsive, SEO-friendly web development in Malappuram by Fathima Ranna using WordPress and Next.js for businesses, startups, and personal brands.",
    },
    relatedProjectSlugs: ["seo-web-presence", "marketing-research"],
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    heroHeading: "Best Performance Marketer",
    shortDescription:
      "Targeted Meta Ads and Google Ads campaigns built around clear objectives, strong creatives, and ongoing analysis.",
    tagline:
      "Reach high-intent audiences with structured ad campaigns, clear messaging, and disciplined tracking.",
    icon: "Target",
    overview: [
      "Paid advertising works best when strategy, creative, and targeting align. Running boosted posts without a clear objective often wastes budget on the wrong clicks.",
      "I set up and manage structured Meta Ads (Facebook and Instagram) and foundational Google Ads campaigns, pairing audience research with clear ad copy, creative testing, and transparent performance reviews.",
    ],
    included: [
      {
        title: "Meta Ads Campaign Setup",
        description:
          "Structured Facebook and Instagram campaigns aligned with awareness, traffic, or lead generation goals.",
      },
      {
        title: "Google Ads Basics",
        description:
          "Search campaign setup targeting people actively looking for your products or services on Google.",
      },
      {
        title: "Audience Research & Targeting",
        description:
          "Defining location, interest, and demographic segments relevant to your ideal customers.",
      },
      {
        title: "Ad Creative & Copywriting",
        description:
          "Clear ad visuals and multiple copy hooks designed to earn attention and qualified enquiries.",
      },
      {
        title: "Budget Planning & A/B Testing",
        description:
          "Sensible budget allocation and testing variations of headlines, visuals, or audiences.",
      },
      {
        title: "Tracking & Optimization Reviews",
        description:
          "Monitoring key campaign metrics and refining underperforming ads based on real data.",
      },
    ],
    audience: [
      "Local businesses in Malappuram & Kerala seeking qualified enquiries",
      "Institutes & schools promoting admissions or courses",
      "Brands launching new offers, events, or seasonal campaigns",
      "Businesses ready to pair a solid landing page with paid traffic",
    ],
    process: [
      {
        step: "01. Objective & Offer Alignment",
        description:
          "Clarify what action matters most (WhatsApp enquiries, form leads, or local reach) and ensure your landing page or profile is ready.",
      },
      {
        step: "02. Audience & Creative Prep",
        description:
          "Research target segments and prepare ad visuals and copy variations.",
      },
      {
        step: "03. Campaign Launch & Tracking",
        description:
          "Configure campaigns cleanly inside Meta Ads Manager or Google Ads with proper tracking.",
      },
      {
        step: "04. Monitoring & Refinement",
        description:
          "Review performance data regularly, pause weak variations, and scale what resonates.",
      },
    ],
    tools: ["Meta Ads Manager", "Google Ads", "Canva", "Campaign Analytics"],
    faqs: [
      {
        question: "Do you guarantee a specific number of leads or ROAS?",
        answer:
          "No ethical marketer can guarantee exact lead counts or ROAS in advance, because results depend on your offer, market demand, competition, and budget. My focus is building clean campaigns, strong creatives, and continuous optimization.",
      },
      {
        question: "What is the difference between boosting a post and Meta Ads Manager?",
        answer:
          "Meta Ads Manager gives full control over campaign objectives, detailed audience targeting, placements, A/B testing, and conversion tracking, making your ad spend far more intentional than a simple boost.",
      },
      {
        question: "Who pays for the ad budget?",
        answer:
          "Your ad spend goes directly through your own Meta or Google Ads account so you always retain full ownership and transparency over every rupee spent.",
      },
      {
        question: "Should I have a website or landing page before running ads?",
        answer:
          "Having a clear landing page helps conversions significantly, though local businesses can also run click-to-WhatsApp or lead-form campaigns while building out their site.",
      },
    ],
    seo: {
      title:
        "Performance Marketing in Malappuram | Fathima Ranna | AI Digital Marketing Strategist",
      description:
        "Performance marketing in Malappuram by Fathima Ranna: Meta Ads (Facebook & Instagram), Google Ads basics, audience targeting, ad copy, and optimization.",
    },
    relatedProjectSlugs: ["meta-ads-campaigns", "creative-ad-copywriting"],
  },
];
