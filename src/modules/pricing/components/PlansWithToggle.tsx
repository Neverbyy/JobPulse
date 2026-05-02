"use client";

import { useState } from "react";

type Billing = "monthly" | "annual";

const plans = [
  {
    name: "Free", nameGrad: false, featured: false, popular: false,
    monthly: { amount: "0", note: "" },
    annual:  { amount: "0", note: "" },
    free: true,
    desc: "Базовая аналитика рынка без регистрации. Посмотри на рынок перед тем как решить.",
    btnClass: "bg-transparent text-txt border-[1.5px] border-[var(--border2)] hover:bg-s2",
    btnText: "Начать бесплатно",
    featsLabel: "Что включено",
    feats: [
      { ic: "✅", t: "Skills Radar — топ навыков по профессии",    dim: false },
      { ic: "✅", t: "Salary Intelligence — зарплаты по грейдам",  dim: false },
      { ic: "✅", t: "Hiring Tracker — 850+ компаний",             dim: false },
      { ic: "✅", t: "Market Trends — базовые тренды",             dim: false },
      { ic: "❌", t: "AI-инструменты",                             dim: true  },
      { ic: "❌", t: "Resume Analyzer",                            dim: true  },
      { ic: "❌", t: "ATS Keywords",                               dim: true  },
    ],
  },
  {
    name: "Pro", nameGrad: true, featured: true, popular: true,
    monthly: { amount: "690", note: "" },
    annual:  { amount: "490", note: "Экономия 2400₽/год" },
    free: false,
    desc: "Полный доступ ко всем AI-инструментам. Для тех, кто серьёзно относится к карьере.",
    btnClass: "bg-[linear-gradient(135deg,var(--indigo),var(--violet))] text-white shadow-[0_4px_16px_rgba(129,140,248,0.35)] hover:opacity-90",
    btnText: "✨ Попробовать Pro",
    featsLabel: "Всё из Free, плюс",
    feats: [
      { ic: "🤖", t: "Resume Analyzer — gap-анализ резюме",         dim: false },
      { ic: "🎯", t: "Job Fit Score — совпадение с вакансией",      dim: false },
      { ic: "🏷", t: "ATS Keywords — ключевые слова для HR-систем", dim: false },
      { ic: "💬", t: "Salary Script — скрипт переговоров",          dim: false },
      { ic: "📈", t: "Market Trends — полная история 6 мес.",       dim: false },
      { ic: "⚡", t: "Приоритетный доступ к новым фичам",           dim: false },
      { ic: "🤝", t: "Mock Interview (Pro+)",                        dim: true  },
    ],
  },
];

export default function PlansWithToggle() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const annual = billing === "annual";

  return (
    <div className="mb-20 max-md:mb-14">
      <div className="flex items-center justify-center gap-3 mb-10 flex-wrap">
        <span
          className={`text-[13px] font-bold px-[14px] py-[5px] rounded-full cursor-pointer transition-all ${!annual ? "text-txt bg-s3" : "text-txt3"}`}
          onClick={() => setBilling("monthly")}
        >
          Ежемесячно
        </span>
        <div
          className={`w-[44px] h-6 rounded-full relative cursor-pointer transition-colors shrink-0 ${annual ? "bg-accent" : "bg-s3"}`}
          onClick={() => setBilling(annual ? "monthly" : "annual")}
        >
          <div className={`absolute top-[3px] left-[3px] size-[18px] rounded-full bg-white transition-transform ${annual ? "translate-x-5" : ""}`} />
        </div>
        <span
          className={`text-[13px] font-bold px-[14px] py-[5px] rounded-full cursor-pointer transition-all ${annual ? "text-txt bg-s3" : "text-txt3"}`}
          onClick={() => setBilling("annual")}
        >
          Ежегодно
        </span>
        <span className="text-[10px] font-bold bg-[rgba(52,211,153,0.15)] text-emerald px-2 py-0.5 rounded-full whitespace-nowrap">−29%</span>
      </div>

      <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
        {plans.map((p) => {
          const price = annual ? p.annual : p.monthly;
          return (
            <div key={p.name} className={`rounded-[20px] p-8 border transition-colors max-md:p-6 ${p.featured ? "border-[rgba(129,140,248,0.4)] bg-[linear-gradient(135deg,rgba(129,140,248,0.06),rgba(167,139,250,0.04))]" : "bg-s1 border-[var(--border)]"}`}>
              {p.popular && (
                <div className="inline-block text-[10px] font-bold bg-[linear-gradient(135deg,var(--indigo),var(--violet))] text-white px-[11px] py-[3px] rounded-full mb-[14px]">
                  Популярный
                </div>
              )}
              <div className={`text-[22px] font-extrabold mb-1 ${p.nameGrad ? "text-grad" : "text-txt"}`}>{p.name}</div>

              <div className="flex items-baseline gap-1 mt-5 mb-1">
                {p.free ? (
                  <span className="text-[40px] font-extrabold text-txt tracking-tight leading-none">0₽</span>
                ) : (
                  <>
                    <span className="text-[18px] font-bold text-txt2 self-start mt-1.5">₽</span>
                    <span className="text-[40px] font-extrabold text-txt tracking-tight leading-none">{price.amount}</span>
                    <span className="text-[13px] text-txt3 font-semibold self-end mb-1">/мес</span>
                  </>
                )}
              </div>
              <div className={`text-[12px] min-h-[16px] mb-5 font-medium ${price.note.includes("Экономия") ? "text-emerald" : "text-txt3"}`}>
                {p.free ? "навсегда бесплатно" : price.note}
              </div>

              <div className="text-[13px] text-txt2 leading-[1.6] mb-6 font-medium">{p.desc}</div>

              <button className={`w-full py-[13px] text-[14px] font-bold rounded-brand-sm cursor-pointer font-sans transition-all border-none block ${p.btnClass}`}>
                {p.btnText}
              </button>

              <div className="h-px bg-[var(--border)] my-6" />

              <div className="text-[10px] font-bold uppercase tracking-[0.09em] text-txt3 mb-3">{p.featsLabel}</div>
              <div className="flex flex-col gap-[10px]">
                {p.feats.map((f, i) => (
                  <div key={i} className="flex items-start gap-[9px]">
                    <span className="text-[14px] shrink-0 leading-[1.4]">{f.ic}</span>
                    <span className={`text-[13px] font-medium leading-[1.4] ${f.dim ? "text-txt3" : "text-txt2"}`}>{f.t}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
