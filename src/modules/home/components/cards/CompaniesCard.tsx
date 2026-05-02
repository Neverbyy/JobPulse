const companies = [
  { n: 1, abbr: "Яд", name: "Яндекс",        meta: "Москва · Tech",        count: "94 вак.", dimmed: false },
  { n: 2, abbr: "Сб", name: "Сбер / СберТех", meta: "Москва · Fintech",     count: "61 вак.", dimmed: false },
  { n: 3, abbr: "VK", name: "VK / Mail.ru",   meta: "Москва · Tech",        count: "48 вак.", dimmed: false },
  { n: 4, abbr: "Тк", name: "Тинькофф",       meta: "Москва · Fintech",     count: "37 вак.", dimmed: false },
  { n: 5, abbr: "Ав", name: "Авито",          meta: "Москва · Marketplace", count: "29 вак.", dimmed: false },
  { n: 6, abbr: "2к", name: "2ГИС",           meta: "Новосибирск · GeoTech",count: "21 вак.", dimmed: true  },
];

export default function CompaniesCard() {
  return (
    <div className="bg-s1 border border-[var(--border)] rounded-brand overflow-hidden transition-[border-color,transform] duration-200 hover:border-[var(--border2)] hover:-translate-y-0.5">
      <div className="flex items-center justify-between px-[18px] py-[14px] border-b border-[var(--border)]">
        <span className="text-[13px] font-bold text-txt">🏢 Активно нанимают</span>
        <span className="text-[10px] font-bold bg-[rgba(129,140,248,0.12)] text-accent-l px-2 py-0.5 rounded-full">Бесплатно</span>
      </div>
      <div className="px-3 py-[10px]">
        <div className="flex flex-col">
          {companies.map((c) => (
            <div key={c.n} className="flex items-center gap-[10px] px-1.5 py-[9px] rounded-brand-sm cursor-pointer transition-colors hover:bg-s2" style={{ opacity: c.dimmed ? 0.4 : 1 }}>
              <span className="font-mono text-[10px] text-txt3 w-[14px] text-right shrink-0">{c.n}</span>
              <div className="size-[30px] rounded-[8px] bg-s2 border border-[var(--border)] flex items-center justify-center text-[10px] font-bold text-txt2 shrink-0">
                {c.abbr}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[12.5px] font-semibold text-txt whitespace-nowrap overflow-hidden text-ellipsis">{c.name}</div>
                <div className="text-[10.5px] text-txt3 mt-px">{c.meta}</div>
              </div>
              <span className="text-[11px] font-bold font-mono bg-[rgba(129,140,248,0.14)] text-accent px-[9px] py-0.5 rounded-full whitespace-nowrap">
                {c.count}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-[10px] px-[10px] py-2 bg-s2 rounded-brand-sm text-[11px] text-txt3 flex items-center gap-[5px]">
          🔒 850+ компаний — в Pro
        </div>
      </div>
    </div>
  );
}
