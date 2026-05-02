import type { Metadata } from "next";
import { Navbar, Footer } from "@/modules/home";
import { PageHero, StepsSection, FeaturesGrid, FaqSection, HowCtaSection } from "@/modules/how";

export const metadata: Metadata = {
  title: "Как это работает — JobPulse",
  description: "Три шага до понимания рынка труда: поиск профессии, аналитика данных, AI-анализ резюме.",
};

export default function HowPage() {
  return (
    <>
      <Navbar />
      <div className="pt-[100px] pb-20 px-10 max-w-[1100px] mx-auto w-full max-lg:pt-[90px] max-lg:pb-[70px] max-lg:px-6 max-md:pt-20 max-md:pb-[60px] max-md:px-4">
        <PageHero />
        <StepsSection />
        <FeaturesGrid />
        <FaqSection />
        <HowCtaSection />
      </div>
      <Footer />
    </>
  );
}
