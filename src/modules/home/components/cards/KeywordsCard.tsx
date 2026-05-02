const mustHave = ["машинное обучение", "python", "sql", "A/B тесты", "pandas", "визуализация данных"];
const trending  = ["llm / gigachat", "clickhouse", "rag", "dbt", "feature store", "vector db", "mlflow"];

export default function KeywordsCard() {
  return (
    <div className="bg-s1 border border-[var(--border)] rounded-brand overflow-hidden transition-[border-color,transform] duration-200 hover:border-[var(--border2)] hover:-translate-y-0.5">
      <div className="flex items-center justify-between px-[18px] py-[14px] border-b border-[var(--border)]">
        <span className="text-[13px] font-bold text-txt">🏷 ATS-ключевые слова</span>
        <span className="text-[11px] text-txt3 flex items-center gap-1">🔒 Pro</span>
      </div>
      <div className="p-[18px] relative overflow-hidden">
        <div className="blur-[2px] pointer-events-none select-none">
          <div className="mb-[14px]">
            <div className="text-[10px] font-bold uppercase tracking-[0.09em] text-txt3 mb-[9px]">Обязательно · 50%+ вакансий</div>
            <div className="flex flex-wrap gap-1.5">
              {mustHave.map((k) => (
                <span key={k} className="font-mono text-[11px] px-[10px] py-1 rounded-[6px] border bg-[rgba(129,140,248,0.12)] border-[rgba(129,140,248,0.3)] text-accent-l">
                  {k}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.09em] text-txt3 mb-[9px]">Растущие · тренд квартала 🔥</div>
            <div className="flex flex-wrap gap-1.5">
              {trending.map((k, i) => (
                <span key={k} className={`font-mono text-[11px] px-[10px] py-1 rounded-[6px] border ${i < 5 ? "bg-[rgba(251,191,36,0.1)] border-[rgba(251,191,36,0.3)] text-amber" : "bg-s2 border-[var(--border)] text-txt2"}`}>
                  {k}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center bg-[rgba(22,22,26,0.6)] rounded-b-brand">
          <button className="text-[13px] font-bold text-accent-l bg-[rgba(129,140,248,0.14)] border border-[rgba(129,140,248,0.3)] px-5 py-2 rounded-full cursor-pointer font-sans transition-all hover:bg-[rgba(129,140,248,0.22)]">
            🔓 Получить ключевые слова
          </button>
        </div>
      </div>
    </div>
  );
}
