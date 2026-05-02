const grades = [
  { label: "Senior · 5+ лет",   range: "280k — 500k ₽", median: "350k ₽", color: "var(--emerald)" },
  { label: "Middle · 2–5 лет",  range: "160k — 280k ₽", median: "210k ₽", color: "var(--indigo)"  },
  { label: "Junior · 0–2 года", range: "70k — 140k ₽",  median: "100k ₽", color: "var(--text2)"   },
];

const cities = [
  { name: "Санкт-Петербург", val: "175k ₽" },
  { name: "Новосибирск",     val: "140k ₽" },
  { name: "Удалённо",        val: "230k ₽" },
];

export default function SalaryCard() {
  return (
    <div className="bg-s1 border border-[var(--border)] rounded-brand overflow-hidden transition-[border-color,transform] duration-200 hover:border-[var(--border2)] hover:-translate-y-0.5">
      <div className="flex items-center justify-between px-[18px] py-[14px] border-b border-[var(--border)]">
        <span className="text-[13px] font-bold text-txt">💸 Зарплаты · Москва</span>
        <span className="text-[10px] font-bold bg-[rgba(129,140,248,0.12)] text-accent-l px-2 py-0.5 rounded-full">Бесплатно</span>
      </div>
      <div className="p-[18px]">
        <div className="flex flex-col gap-2">
          {grades.map((g) => (
            <div key={g.label} className="flex items-center justify-between px-[13px] py-[11px] rounded-brand-sm bg-s2 border border-[var(--border)]">
              <div>
                <div className="text-[10px] text-txt3 font-bold uppercase tracking-[0.08em] mb-[3px]">{g.label}</div>
                <div className="font-mono text-[13px] font-medium text-txt">{g.range}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[10px] text-txt3 font-semibold">Медиана</div>
                <div className="font-mono text-[15px] font-bold" style={{ color: g.color }}>{g.median}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 p-[12px_14px] bg-s2 rounded-brand-sm border border-[var(--border)]">
          <div className="text-[11px] text-txt3 font-bold uppercase tracking-[0.08em] mb-[10px]">По городам</div>
          <div className="flex flex-col gap-[7px]">
            {cities.map((c) => (
              <div key={c.name} className="flex justify-between items-center">
                <span className="text-[12px] text-txt2">{c.name}</span>
                <span className="font-mono text-[12px] text-txt font-medium blur-[5px] select-none pointer-events-none">{c.val}</span>
              </div>
            ))}
          </div>
          <div className="mt-[10px] text-[11px] text-txt3 flex items-center gap-[5px]">
            🔒 Разблокируй Pro для точных данных по городам
          </div>
        </div>
      </div>
    </div>
  );
}
