const items = [
  { name: "Python",             stat: "91% ↑3.2%",  cls: "text-emerald" },
  { name: "SQL",                stat: "84% ↑1.1%",  cls: "text-emerald" },
  { name: "PyTorch",            stat: "58% ↑6.4%",  cls: "text-emerald" },
  { name: "ClickHouse",         stat: "39% ↑11.2%", cls: "text-emerald" },
  { name: "Airflow",            stat: "47% ↑2.3%",  cls: "text-emerald" },
  { name: "LLM / GigaChat API", stat: "31% ↑18.7%", cls: "text-emerald" },
  { name: "Spark",              stat: "44% →",       cls: ""             },
  { name: "dbt",                stat: "22% ↑9.1%",  cls: "text-emerald" },
  { name: "Kafka",              stat: "36% →",       cls: ""             },
  { name: "Tableau",            stat: "15% ↓3.1%",  cls: "text-danger"  },
];

export default function TickerBar() {
  return (
    <div className="bg-s1 border border-[var(--border)] rounded-brand overflow-hidden flex items-center mb-5">
      <div className="shrink-0 px-[14px] py-[9px] border-r border-[var(--border)] text-[10px] font-bold uppercase tracking-[0.1em] text-txt3 whitespace-nowrap max-md:hidden">
        🔥 Скиллы сейчас
      </div>
      <div className="overflow-hidden flex-1">
        <div className="ticker-track">
          {[...items, ...items].map((item, i) => (
            <div key={i} className="inline-flex items-center gap-1.5 px-[18px] py-[9px] border-r border-[var(--border)] font-mono text-[11px] text-txt2 whitespace-nowrap">
              <span className="text-txt font-medium">{item.name}</span>
              <span className={item.cls}>{item.stat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
