"use client";

import { useState } from "react";

const popularTags = [
  "Data Scientist",
  "Python-разработчик",
  "ML-инженер",
  "Аналитик данных",
  "DevOps",
];

export default function Hero() {
  const [query, setQuery] = useState("");

  function doSearch() {
    if (query.trim()) {
      alert(`Поиск: ${query}\n\n(В реальном приложении откроется дашборд с данными)`);
    }
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-[120px] pb-20 overflow-hidden">
      {/* Decorative blobs */}
      <div aria-hidden className="absolute top-[10%] left-1/2 -translate-x-1/2 size-[600px] rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.12)_0%,transparent_70%)] pointer-events-none max-md:size-[320px]" />
      <div aria-hidden className="absolute bottom-[20%] right-[10%] size-[400px] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.08)_0%,transparent_70%)] pointer-events-none max-md:hidden" />

      <div className="inline-flex items-center gap-[7px] text-[12px] font-bold bg-[rgba(129,140,248,0.12)] border border-[rgba(129,140,248,0.25)] text-accent-l px-[14px] py-[5px] rounded-full mb-6 animate-fade-up">
        <span className="size-[6px] rounded-full bg-accent shrink-0 animate-pulse-dot" />
        18&nbsp;430 вакансий проанализировано сегодня
      </div>

      <h1 className="text-[52px] font-extrabold text-txt text-center leading-[1.1] tracking-[-0.03em] max-w-[680px] mb-4 animate-fade-up [animation-delay:0.05s] max-md:text-[30px] max-lg:text-[42px]">
        Узнай что <span className="text-grad">реально нужно</span> рынку труда
      </h1>

      <p className="text-[17px] font-medium text-txt2 text-center max-w-[480px] leading-[1.55] mb-10 animate-fade-up [animation-delay:0.1s] max-md:text-[15px] max-md:mb-7">
        Введи профессию — получи аналитику: какие навыки качают, сколько платят,
        кто нанимает прямо сейчас.
      </p>

      <div className="w-full max-w-[580px] mb-5 animate-fade-up [animation-delay:0.15s]">
        <div className="flex items-center bg-s1 border-[1.5px] border-[var(--border2)] rounded-[16px] px-5 py-1.5 gap-[10px] shadow-[0_8px_40px_rgba(0,0,0,0.4),0_0_0_1px_rgba(129,140,248,0.1)] transition-[border-color,box-shadow] duration-200 focus-within:border-[rgba(129,140,248,0.5)] focus-within:shadow-[0_8px_40px_rgba(0,0,0,0.4),0_0_0_4px_rgba(129,140,248,0.1)]">
          <span className="text-[18px] shrink-0 opacity-50">🔍</span>
          <input
            className="flex-1 bg-transparent border-none outline-none text-[16px] font-medium text-txt font-sans min-w-0 placeholder:text-txt3 placeholder:font-normal max-md:text-[14px]"
            type="text"
            placeholder="Например: Data Scientist, Python-разработчик…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && doSearch()}
          />
          <button
            onClick={doSearch}
            className="bg-[linear-gradient(135deg,var(--indigo),var(--violet))] text-white border-none rounded-[11px] px-6 py-[11px] text-[14px] font-bold cursor-pointer font-sans whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 shadow-[0_3px_12px_rgba(129,140,248,0.35)] max-md:px-4 max-md:py-[10px] max-md:text-[13px]"
          >
            Анализировать →
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap justify-center animate-fade-up [animation-delay:0.2s] max-[479px]:gap-1.5">
        <span className="text-[12px] text-txt3 font-semibold whitespace-nowrap">Популярное:</span>
        {popularTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setQuery(tag)}
            className="text-[12.5px] font-semibold px-[14px] py-[5px] rounded-full border border-[var(--border)] bg-s1 text-txt2 cursor-pointer transition-all hover:border-[var(--border2)] hover:text-txt hover:bg-s2 font-sans max-[479px]:text-[11.5px] max-[479px]:px-[11px] max-[479px]:py-1"
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-8 mt-12 animate-fade-up [animation-delay:0.25s] max-md:grid max-md:grid-cols-2 max-md:gap-4 max-md:mt-9">
        <div className="text-center">
          <div className="font-mono text-[22px] font-medium text-txt tracking-tight max-md:text-[18px]">18&thinsp;430</div>
          <div className="text-[11px] text-txt3 font-semibold mt-0.5">Вакансий в базе</div>
        </div>
        <div className="w-px h-9 bg-[var(--border)] max-md:hidden" />
        <div className="text-center">
          <div className="font-mono text-[22px] font-medium text-txt tracking-tight max-md:text-[18px]">850+</div>
          <div className="text-[11px] text-txt3 font-semibold mt-0.5">Компаний отслеживается</div>
        </div>
        <div className="w-px h-9 bg-[var(--border)] max-md:hidden" />
        <div className="text-center">
          <div className="font-mono text-[22px] font-medium text-txt tracking-tight max-md:text-[18px]">80+</div>
          <div className="text-[11px] text-txt3 font-semibold mt-0.5">Городов России</div>
        </div>
        <div className="w-px h-9 bg-[var(--border)] max-md:hidden" />
        <div className="text-center">
          <div className="font-mono text-[22px] font-medium text-txt tracking-tight max-md:text-[18px]">Ежедн.</div>
          <div className="text-[11px] text-txt3 font-semibold mt-0.5">Обновление данных</div>
        </div>
      </div>
    </section>
  );
}
