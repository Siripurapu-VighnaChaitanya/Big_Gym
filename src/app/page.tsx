import { Hero } from "@/components/home/Hero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TrainersPreview } from "@/components/home/TrainersPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBanner } from "@/components/home/CtaBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="relative z-20 bg-background">
        <AboutPreview />
        <ServicesSection />
        <TrainersPreview />
        <Testimonials />
        <CtaBanner />
      </div>
    </>
  );
}
