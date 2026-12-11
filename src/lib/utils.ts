export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}

export const SITE_CONFIG = {
  name: "Fathima Ranna",
  shortName: "RANNA",
  url: "https://fathimaranna.com",
  email: "info@fathimaranna.com",
  phone: "+91 6238482914",
  phoneHref: "tel:+916238482914",
  location: "Malappuram, Kerala, India",
  primaryKeyword: "Best AI Digital Marketing Strategist In Malappuram",
  heroTagline: "AI Digital Marketing Strategist in Malappuram",
  heroAlt:
    "Fathima Ranna, AI digital marketing strategist in Malappuram, smiling in an orange top and black hijab",
  social: {
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
  },
} as const;
