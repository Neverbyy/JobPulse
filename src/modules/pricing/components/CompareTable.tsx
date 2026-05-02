const rows: Array<{ gr?: true; label: string; free?: string; pro?: string }> = [
  { gr: true,  label: "Аналитика рынка" },
  { label: "Skills Radar",            free: "✅", pro: "✅" },
  { label: "Salary Intelligence",     free: "✅", pro: "✅" },
  { label: "Hiring Tracker",          free: "✅", pro: "✅" },
  { label: "Market Trends",           free: "Базово", pro: "✅" },
  { label: "Глубина истории",         free: "1 месяц", pro: "6 месяцев" },
  { gr: true,  label: "AI-инструменты" },
  { label: "Resume Analyzer",         free: "❌", pro: "✅" },
  { label: "Job Fit Score",           free: "❌", pro: "✅" },
  { label: "ATS Keywords",            free: "❌", pro: "✅" },
  { label: "Salary Script",           free: "❌", pro: "✅" },
  { label: "Mock Interview",          free: "❌", pro: "Доп." },
  { gr: true,  label: "Лимиты" },
  { label: "Запросов в день",         free: "10", pro: "Безлимит" },
  { label: "Сохранённых профессий",   free: "3",  pro: "Безлимит" },
  { label: "Анализов резюме/мес",     free: "❌", pro: "20" },
  { label: "Экспорт данных",          free: "❌", pro: "✅" },
];

function Cell({ val }: { val?: string }) {
  if (!val) return <td />;
  if (val === "✅") return <td className="text-center"><span className="text-emerald text-[15px]">✓</span></td>;
  if (val === "❌") return <td className="text-center"><span className="text-txt3 text-[15px]">—</span></td>;
  if (val === "Доп." || val === "Базово") return <td className="text-center"><span className="text-amber text-[12px] font-semibold">{val}</span></td>;
  return <td className="text-center text-[13px] text-txt2">{val}</td>;
}

export default function CompareTable() {
  return (
    <div className="mb-20 max-md:mb-14 overflow-x-auto">
      <div className="text-[32px] font-extrabold text-txt tracking-tight text-center mb-2 max-md:text-[26px]">Сравнение тарифов</div>
      <div className="text-[15px] text-txt2 text-center mb-10 font-medium">Детально — что в каком плане</div>
      <table className="w-full border-collapse min-w-[540px]">
        <thead>
          <tr>
            <th className="text-left text-[12px] font-bold text-txt3 uppercase tracking-[0.08em] pb-4 border-b border-[var(--border)] w-1/2">Функция</th>
            <th className="text-center text-[12px] font-bold text-txt3 uppercase tracking-[0.08em] pb-4 border-b border-[var(--border)]">Free</th>
            <th className="text-center text-[12px] font-bold text-txt3 uppercase tracking-[0.08em] pb-4 border-b border-[var(--border)]">Pro</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) =>
            r.gr ? (
              <tr key={i}>
                <td colSpan={3} className="text-[10px] font-bold uppercase tracking-[0.09em] text-txt3 pt-6 pb-3 border-b border-[var(--border)]">
                  {r.label}
                </td>
              </tr>
            ) : (
              <tr key={i} className="border-b border-[var(--border)] last:border-b-0">
                <td className="py-3 px-0 text-[13px] text-txt2">{r.label}</td>
                <Cell val={r.free} />
                <Cell val={r.pro} />
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}
