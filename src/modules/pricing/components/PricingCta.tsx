export default function PricingCta() {
  return (
    <div className="bg-[linear-gradient(135deg,rgba(129,140,248,0.1),rgba(167,139,250,0.08))] border border-[rgba(129,140,248,0.2)] rounded-[20px] p-14 px-12 text-center max-md:p-9 max-md:px-6 max-md:rounded-[16px]">
      <div className="text-[32px] font-extrabold text-txt tracking-tight mb-3 max-md:text-[24px]">
        Начни бесплатно прямо сейчас
      </div>
      <div className="text-[15px] text-txt2 mb-7 font-medium">
        Никакой карты, никакой регистрации — просто введи профессию и посмотри что рынок от тебя хочет
      </div>
      <div className="flex items-center justify-center gap-3 max-md:flex-col">
        <button className="bg-transparent text-txt2 border border-[var(--border2)] rounded-brand-sm px-7 py-[13px] text-[15px] font-bold cursor-pointer font-sans transition-all hover:text-txt hover:bg-s2 max-md:w-full">
          Посмотреть демо
        </button>
        <button className="bg-[linear-gradient(135deg,var(--indigo),var(--violet))] text-white border-none rounded-brand-sm px-8 py-[13px] text-[15px] font-bold cursor-pointer font-sans shadow-[0_4px_16px_rgba(129,140,248,0.35)] transition-opacity hover:opacity-90 max-md:w-full">
          ✨ Попробовать бесплатно
        </button>
      </div>
    </div>
  );
}
