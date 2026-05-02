import type { Metadata } from "next";
import { Navbar, Footer } from "@/modules/home";
import { PlansWithToggle, AddonsSection, CompareTable, Testimonials, PricingCta } from "@/modules/pricing";

export const metadata: Metadata = {
  title: "Тарифы — JobPulse",
  description: "Бесплатный доступ к аналитике рынка труда. Pro открывает AI-инструменты: анализ резюме, Job Fit Score, Salary Script.",
};

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <div className="pt-[100px] pb-20 px-10 max-w-[1000px] mx-auto w-full max-lg:pt-[90px] max-lg:pb-[70px] max-lg:px-6 max-md:pt-20 max-md:pb-[60px] max-md:px-4">
        <div className="text-center mb-14 max-md:mb-10">
          <div className="inline-flex items-center gap-[7px] text-[12px] font-bold bg-[rgba(129,140,248,0.12)] border border-[rgba(129,140,248,0.25)] text-accent-l px-[14px] py-[5px] rounded-full mb-5 animate-fade-up">
            <span className="size-[6px] rounded-full bg-accent shrink-0 animate-pulse-dot" />
            Тарифы
          </div>
          <h1 className="text-[44px] font-extrabold text-txt tracking-[-0.03em] leading-[1.1] mb-4 animate-fade-up [animation-delay:0.05s] max-md:text-[28px] max-lg:text-[36px]">
            Прозрачные цены.<br />
            <span className="text-grad">Без сюрпризов.</span>
          </h1>
          <p className="text-[17px] font-medium text-txt2 max-w-[500px] mx-auto leading-[1.55] animate-fade-up [animation-delay:0.1s] max-md:text-[14px]">
            Базовая аналитика бесплатно навсегда. Pro открывает AI-инструменты которые реально меняют результат поиска.
          </p>
        </div>

        <PlansWithToggle />
        <AddonsSection />
        <CompareTable />
        <Testimonials />
        <PricingCta />
      </div>
      <Footer />
    </>
  );
}
