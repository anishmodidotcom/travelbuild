import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import HowItWorks from "@/components/HowItWorks";
import InteractiveDemo from "@/components/InteractiveDemo";
import Features from "@/components/Features";
import AppShowcase from "@/components/AppShowcase";
import StatBar from "@/components/StatBar";
import Closer from "@/components/Closer";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Marquee />
      <HowItWorks />
      <InteractiveDemo />
      <Features />
      <AppShowcase />
      <StatBar />
      <Closer />
      <Footer />
    </main>
  );
}
