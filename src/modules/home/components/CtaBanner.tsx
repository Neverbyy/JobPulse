export default function CtaBanner() {
  return (
    <div className="px-10 pb-20 max-w-[1200px] mx-auto w-full max-md:px-4 max-md:pb-[60px]">
      <div className="bg-[linear-gradient(135deg,rgba(129,140,248,0.1),rgba(167,139,250,0.08))] border border-[rgba(129,140,248,0.2)] rounded-[20px] p-10 px-12 flex items-center justify-between gap-8 max-md:flex-col max-md:p-7 max-md:rounded-[16px] max-md:gap-6">
        <div>
          <div className="text-[22px] font-extrabold text-txt tracking-tight mb-2 max-md:text-[18px]">
            Готов прокачать карьеру? 🚀
          </div>
          <div className="text-[14px] text-txt2 font-medium leading-[1.5]">
            Загрузи резюме — AI найдут что мешает тебе получать офферы и покажет что добавить.
          </div>
        </div>
        <div className="flex items-center gap-[10px] shrink-0 max-md:flex-col max-md:w-full">
          <button className="bg-transparent text-txt2 border border-[var(--border2)] rounded-brand-sm px-6 py-3 text-[14px] font-bold cursor-pointer font-sans transition-all hover:text-txt hover:bg-s2 whitespace-nowrap max-md:w-full max-md:text-center">
            Посмотреть тарифы
          </button>
          <button className="bg-[linear-gradient(135deg,var(--indigo),var(--violet))] text-white border-none rounded-brand-sm px-7 py-3 text-[14px] font-bold cursor-pointer font-sans whitespace-nowrap shadow-[0_4px_16px_rgba(129,140,248,0.35)] transition-opacity hover:opacity-90 max-md:w-full max-md:text-center">
            ✨ Анализировать резюме бесплатно
          </button>
        </div>
      </div>
    </div>
  );
}
