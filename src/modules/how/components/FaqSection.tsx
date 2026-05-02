"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Откуда берутся данные?",
    a: "Мы ежедневно анализируем вакансии с hh.ru, Habr Career, SuperJob и других площадок. Данные агрегируются и обрабатываются — вы видите не сырые вакансии, а аналитику по рынку.",
  },
  {
    q: "Нужна ли регистрация?",
    a: "Базовую аналитику (навыки, зарплаты, компании) можно смотреть без регистрации. Для AI-инструментов (анализ резюме, ключевые слова, тренды) нужен Pro аккаунт.",
  },
  {
    q: "Как часто обновляются данные?",
    a: "Данные о вакансиях и навыках обновляются ежедневно. Зарплатные бенчмарки пересчитываются еженедельно. Исторические тренды — раз в месяц.",
  },
  {
    q: "Чем это лучше чем просто смотреть hh.ru?",
    a: "HH показывает вакансии. Мы показываем паттерны — что рынок хочет от конкретной профессии, как меняются требования, кто сколько платит. Плюс AI анализирует твоё резюме против этих данных и говорит что конкретно изменить.",
  },
  {
    q: "Можно ли отменить подписку?",
    a: "Да, в любой момент без штрафов. Подписка действует до конца оплаченного периода, после чего переходит на бесплатный тариф.",
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mb-20 max-md:mb-14">
      <div className="text-[32px] font-extrabold text-txt tracking-tight text-center mb-10 max-md:text-[24px] max-md:mb-7">
        Частые вопросы
      </div>
      <div className="flex flex-col gap-2 max-w-[720px] mx-auto">
        {faqs.map((f, i) => (
          <div key={i} className={`bg-s1 border border-[var(--border)] rounded-brand overflow-hidden${openIdx === i ? " faq-open" : ""}`}>
            <button
              className="flex items-center justify-between w-full px-5 py-4 cursor-pointer text-[14px] font-semibold text-txt transition-colors hover:bg-s2 bg-transparent border-none text-left font-sans"
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
            >
              {f.q}
              <span className="faq-arr text-[12px] text-txt3 shrink-0 ml-4">›</span>
            </button>
            <div className="faq-ans px-5 text-[13px] text-txt2 leading-[1.65] font-medium">
              {f.a}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
