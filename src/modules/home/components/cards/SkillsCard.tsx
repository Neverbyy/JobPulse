type Skill = { name: string; pct: number; color: string; tag: string; tagClass: string };

const skills: Skill[] = [
  { name: "Python",               pct: 91, color: "var(--indigo)",  tag: "↑ 3.2%",      tagClass: "bg-[rgba(52,211,153,0.15)] text-emerald"  },
  { name: "SQL",                  pct: 84, color: "var(--violet)",  tag: "↑ 1.1%",      tagClass: "bg-[rgba(52,211,153,0.15)] text-emerald"  },
  { name: "PyTorch / TensorFlow", pct: 58, color: "var(--sky)",     tag: "↑ 6.4%",      tagClass: "bg-[rgba(52,211,153,0.15)] text-emerald"  },
  { name: "Airflow",              pct: 47, color: "var(--emerald)", tag: "↑ 2.3%",      tagClass: "bg-[rgba(52,211,153,0.15)] text-emerald"  },
  { name: "ClickHouse",           pct: 39, color: "var(--amber)",   tag: "↑ 11.2% 🔥",  tagClass: "bg-[rgba(251,191,36,0.15)] text-amber"    },
  { name: "LLM / GigaChat API",   pct: 31, color: "var(--pink)",    tag: "↑ 18.7% 🔥",  tagClass: "bg-[rgba(251,191,36,0.15)] text-amber"    },
  { name: "dbt",                  pct: 22, color: "var(--amber)",   tag: "↑ 9.1% 🔥",   tagClass: "bg-[rgba(251,191,36,0.15)] text-amber"    },
];

export default function SkillsCard() {
  return (
    <div className="bg-s1 border border-[var(--border)] rounded-brand overflow-hidden transition-[border-color,transform] duration-200 hover:border-[var(--border2)] hover:-translate-y-0.5">
      <div className="flex items-center justify-between px-[18px] py-[14px] border-b border-[var(--border)]">
        <span className="text-[13px] font-bold text-txt">🎯 Топ навыков</span>
        <span className="text-[10px] font-bold bg-[rgba(129,140,248,0.12)] text-accent-l px-2 py-0.5 rounded-full">Бесплатно</span>
      </div>
      <div className="p-[18px]">
        <div className="relative">
          <div className="flex flex-col gap-[10px]">
            {skills.map((s, i) => (
              <div key={s.name} className="flex flex-col gap-[5px]" style={{ opacity: i >= 5 ? 1 - (i - 4) * 0.6 : 1 }}>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-txt font-medium">{s.name}</span>
                  <div className="flex items-center gap-[7px] shrink-0">
                    <span className="font-mono text-[12px] font-medium text-txt">{s.pct}%</span>
                    <span className={`text-[10px] font-bold px-[7px] py-px rounded-full font-sans whitespace-nowrap ${s.tagClass}`}>{s.tag}</span>
                  </div>
                </div>
                <div className="h-1 bg-s3 rounded-sm overflow-hidden">
                  <div className="bar-fill" style={{ width: `${s.pct}%`, background: s.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-[linear-gradient(to_bottom,transparent,var(--s1))] flex items-end justify-center pb-3 rounded-b-brand">
            <button className="text-[11px] font-bold text-accent-l bg-[rgba(129,140,248,0.14)] border border-[rgba(129,140,248,0.3)] px-[14px] py-[5px] rounded-full cursor-pointer font-sans transition-all hover:bg-[rgba(129,140,248,0.22)]">
              ✨ Показать все 24 навыка
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
