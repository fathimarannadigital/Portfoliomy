import React from "react";
import Hero from "@/components/home/Hero";
import Introduction from "@/components/home/Introduction";
import FloatingTiles from "@/components/home/FloatingTiles";
import AnimatedMarquee from "@/components/home/AnimatedMarquee";
import ParallelProjects from "@/components/home/ParallelProjects";
import AboutPreview from "@/components/home/AboutPreview";
import ServiceCarousel from "@/components/home/ServiceCarousel";
import Skills from "@/components/home/Skills";
import TestimonialFan from "@/components/home/TestimonialFan";
import BlogPreview from "@/components/home/BlogPreview";
import FAQ from "@/components/home/FAQ";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      {/* 01 - Hero with Lanyard Name Tag */}
      <Hero />
      {/* 02 - Introduction */}
      <Introduction />
      {/* 03 - Floating Tiles (3rd major homepage section) */}
      <FloatingTiles />
      {/* 04 - Animated Typography Marquee */}
      <AnimatedMarquee />
      {/* 05 - Featured Projects (Opposite-direction parallel carousels) */}
      <ParallelProjects />
      {/* 06 - About Preview */}
      <AboutPreview />
      {/* 07 - 3D Service Carousel */}
      <ServiceCarousel />
      {/* 08 - Skills & Certificates */}
      <Skills />
      {/* 09 - Testimonial Fan */}
      <TestimonialFan />
      {/* 10 - Blog Preview */}
      <BlogPreview />
      {/* 11 - FAQ Accordion */}
      <FAQ />
      {/* 12 - Final CTA */}
      <ContactCTA />
    </>
  );
}
