import type { Metadata } from "next";
import { Space_Grotesk, Inter, Anton } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/lib/utils";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.primaryKeyword}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Fathima Ranna | Best AI Digital Marketing Strategist In Malappuram. Helping businesses grow through creative content, social media marketing, performance ads, SEO, and web development.",
  keywords: [
    "Best AI Digital Marketing Strategist In Malappuram",
    "AI digital marketing",
    "digital marketer in Malappuram",
    "social media marketing Malappuram",
    "SEO Malappuram",
    "web development Malappuram",
    "Fathima Ranna",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.primaryKeyword}`,
    description:
      "Creative thinking, strategic marketing, and meaningful digital growth in Malappuram, Kerala.",
    images: [
      {
        url: "/images/fathima-hero.png",
        width: 900,
        height: 1200,
        alt: SITE_CONFIG.heroAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.primaryKeyword}`,
    description:
      "Creative thinking, strategic marketing, and meaningful digital growth in Malappuram, Kerala.",
    images: ["/images/fathima-hero.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_CONFIG.url}/#person`,
      name: SITE_CONFIG.name,
      alternateName: SITE_CONFIG.shortName,
      url: SITE_CONFIG.url,
      image: `${SITE_CONFIG.url}/images/fathima-hero.png`,
      jobTitle: SITE_CONFIG.primaryKeyword,
      description:
        "AI Digital Marketing Strategist in Malappuram specializing in Social Media Marketing, Performance Marketing, Content Strategy, Brand Strategy, SEO, and Web Development.",
      email: `mailto:${SITE_CONFIG.email}`,
      telephone: SITE_CONFIG.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Malappuram",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      knowsAbout: [
        "Social Media Marketing",
        "Performance Marketing",
        "Content Marketing",
        "Brand Strategy",
        "Search Engine Optimization",
        "Web Development",
        "AI-Integrated Digital Marketing",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_CONFIG.url}/#service`,
      name: `${SITE_CONFIG.name}, Digital Marketing & Web Strategy`,
      url: SITE_CONFIG.url,
      image: `${SITE_CONFIG.url}/images/fathima-hero.png`,
      email: SITE_CONFIG.email,
      telephone: SITE_CONFIG.phone,
      areaServed: {
        "@type": "City",
        name: "Malappuram",
        containedInPlace: {
          "@type": "State",
          name: "Kerala",
        },
      },
      provider: {
        "@id": `${SITE_CONFIG.url}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${anton.variable} dark`}
    >
      <body className="min-h-screen bg-[#080808] text-[#F5F5F5] antialiased selection:bg-[#FF6B2C]/30 selection:text-[#F5F5F5]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="relative flex min-h-screen flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
