import { FinalCta } from "@/components/landing/FinalCta";
import { FloatingBuy } from "@/components/landing/FloatingBuy";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { KitContents } from "@/components/landing/KitContents";
import { Navbar } from "@/components/landing/Navbar";
import { StorySection } from "@/components/landing/StorySection";
import { WhyLove } from "@/components/landing/WhyLove";

export default function Home() {
  return (
    <div className="min-h-full bg-cream text-plum selection:bg-coral/25 selection:text-plum">
      <Navbar />
      <main>
        <Hero />
        <StorySection />
        <KitContents />
        <WhyLove />
        <FinalCta />
      </main>
      <Footer />
      <FloatingBuy />
    </div>
  );
}