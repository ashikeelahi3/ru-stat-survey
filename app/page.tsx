'use client'
import { AboutSection } from "@/components/home/AboutSection";
import { CTASection } from "@/components/home/CTASection";
import { Footer } from "@/components/home/Footer";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Navbar } from "@/components/home/Navbar";
import { ScalesSection } from "@/components/home/ScalesSection";
import { StatsBar } from "@/components/home/StatsBar";

// ── Data ──────────────────────────────────────────────────────────────────────
const stats = [
  { value: "22", label: "Questions", sub: "across 3 short sections" },
  { value: "~8", label: "Minutes", sub: "estimated completion time" },
  { value: "2", label: "Scales", sub: "PSS-10 · Financial Anxiety" },
  { value: "100%", label: "Anonymous", sub: "no account required" },
];

const scales = [
  {
    code: "PSS-10",
    full: "Perceived Stress Scale",
    author: "Cohen, Kamarck & Mermelstein, 1983",
    items: "10 items · Scale 0–4",
    desc: "A globally validated instrument measuring how often you have felt stressed, overwhelmed, or out of control over the past month.",
    accent: "border-sky-200 bg-sky-50/60",
    badge: "bg-sky-100 text-sky-700",
  },
  {
    code: "PFAS",
    full: "Personal Financial Anxiety Scale",
    author: "Archuleta, Dale & Spann, 2013",
    items: "7 items · Scale 1–7",
    desc: "Measures the degree to which financial concerns cause anxiety, tension, and worry in your day-to-day life.",
    accent: "border-amber-200 bg-amber-50/60",
    badge: "bg-amber-100 text-amber-700",
  },
];

const steps = [
  {
    n: "01",
    title: "Fill in your details",
    body: "A short form — name, department, year, and a few background questions. Takes under a minute.",
  },
  {
    n: "02",
    title: "Answer the questionnaire",
    body: "Three sections of straightforward questions. Each question appears in English with a Bengali translation.",
  },
  {
    n: "03",
    title: "See your results",
    body: "After submitting, you'll immediately see your personal stress and financial anxiety scores with a plain-language interpretation.",
  },
];


// ── App ───────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div style={{ position: "relative", zIndex: 1 }}>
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
