import React from "react";
import HeroSection from "@/components/pages/Landing/HeroSection";
import TryIt from "@/components/pages/Landing/TryIt";
import Features from "@/components/pages/Landing/Features";
import FAQ from "@/components/pages/Landing/FAQ";
import CTA from "@/components/pages/Landing/CTA";

const LandingPage = () => (
  <>
    <HeroSection />
    <TryIt />
    <Features />
    <FAQ />
    <CTA />
  </>
);

export default LandingPage;
