import TickerBar from "./cards/TickerBar";
import SkillsCard from "./cards/SkillsCard";
import SalaryCard from "./cards/SalaryCard";
import CompaniesCard from "./cards/CompaniesCard";
import TrendsCard from "./cards/TrendsCard";
import KeywordsCard from "./cards/KeywordsCard";

export default function PreviewSection() {
  return (
    <section className="px-10 pb-20 max-w-[1200px] mx-auto w-full max-md:px-4 max-md:pb-[60px]">
      <div className="flex items-center justify-center gap-3 text-[12px] font-bold text-txt3 uppercase tracking-[0.12em] mb-6 max-md:text-[11px]">
        <span className="flex-1 max-w-[120px] h-px bg-[var(--border)]" />
        Превью данных · Data Scientist · Россия
        <span className="flex-1 max-w-[120px] h-px bg-[var(--border)]" />
      </div>

      <TickerBar />

      <div className="grid grid-cols-3 gap-[14px] mb-[14px] max-lg:grid-cols-2 max-md:grid-cols-1">
        <SkillsCard />
        <SalaryCard />
        <CompaniesCard />
      </div>

      <div className="grid grid-cols-2 gap-[14px] max-md:grid-cols-1">
        <TrendsCard />
        <KeywordsCard />
      </div>
    </section>
  );
}
