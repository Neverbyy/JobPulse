const trends = [
  { name: "Data Scientist",   val: "↑ 22%", color: "var(--emerald)", stroke: "var(--indigo)",  points: "0,26 66,22 132,19 198,21 264,13 330,9 400,7"  },
  { name: "ML-инженер",       val: "↑ 38%", color: "var(--emerald)", stroke: "var(--violet)",  points: "0,29 66,27 132,22 198,17 264,11 330,7 400,3"  },
  { name: "Аналитик данных",  val: "↑ 11%", color: "var(--amber)",   stroke: "var(--amber)",   points: "0,20 66,18 132,16 198,15 264,18 330,14 400,13" },
  { name: "BI-аналитик",      val: "↓ 9%",  color: "var(--red)",     stroke: "var(--red)",     points: "0,11 66,13 132,16 198,18 264,21 330,23 400,25" },
];

export default function TrendsCard() {
  return (
    <div className="bg-s1 border border-[var(--border)] rounded-brand overflow-hidden transition-[border-color,transform] duration-200 hover:border-[var(--border2)] hover:-translate-y-0.5">
      <div className="flex items-center justify-between px-[18px] py-[14px] border-b border-[var(--border)]">
        <span className="text-[13px] font-bold text-txt">📈 Спрос на роли · 6 месяцев</span>
        <span className="text-[11px] text-txt3 flex items-center gap-1">🔒 Pro</span>
      </div>
      <div className="p-[18px] relative overflow-hidden">
        <div className="blur-[2px] pointer-events-none select-none">
          <div className="flex flex-col gap-[14px]">
            {trends.map((t) => (
              <div key={t.name}>
                <div className="flex justify-between items-center mb-[5px]">
                  <span className="text-[13px] font-semibold text-txt">{t.name}</span>
                  <span className="font-mono text-[11px] font-bold" style={{ color: t.color }}>{t.val}</span>
                </div>
                <svg width="100%" height="32" viewBox="0 0 400 32" preserveAspectRatio="none">
                  <polyline points={t.points} fill="none" stroke={t.stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <polyline points={`${t.points} 400,32 0,32`} fill={t.stroke} fillOpacity="0.1" />
                </svg>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center bg-[rgba(22,22,26,0.6)] rounded-b-brand">
          <button className="text-[13px] font-bold text-accent-l bg-[rgba(129,140,248,0.14)] border border-[rgba(129,140,248,0.3)] px-5 py-2 rounded-full cursor-pointer font-sans transition-all hover:bg-[rgba(129,140,248,0.22)]">
            🔓 Разблокировать тренды
          </button>
        </div>
      </div>
    </div>
  );
}
