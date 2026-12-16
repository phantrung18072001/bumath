import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import TracksSection from "@/components/landing/TracksSection";
import HighlightsSection from "@/components/landing/HighlightsSection";
import TuitionSection from "@/components/landing/TuitionSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace(/^#/, "");
    const el = document.getElementById(id);
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-bm-surface text-bm-ink flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TracksSection />
        <HighlightsSection />
        <TuitionSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
