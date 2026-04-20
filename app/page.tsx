'use client'
import { AboutSection } from "@/components/home/AboutSection";
import { CTASection } from "@/components/home/CTASection";
import { Footer } from "@/components/home/Footer";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Navbar } from "@/components/home/Navbar";
import { ScalesSection } from "@/components/home/ScalesSection";
import { StatsBar } from "@/components/home/StatsBar";

export default function HomePage() {
  return (
    <div className="relative z-10">
      <Navbar />
      <Hero />
      <StatsBar />
      <AboutSection />
      <ScalesSection />
      <HowItWorks />
      <CTASection />
      <Footer />
    </div>
  );
}
