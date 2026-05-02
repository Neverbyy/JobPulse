const testimonials = [
  {
    stars: "★★★★★",
    body: "Загрузил резюме — через минуту получил список из 12 конкретных навыков которых не хватает. Не «прокачай soft skills», а «добавь Kafka и опыт с Kubernetes». Это реально полезно.",
    name: "Дмитрий К.",
    role: "Backend-разработчик, Москва",
    ava: "ДК",
    avaColor: "rgba(129,140,248,0.2)",
  },
  {
    stars: "★★★★★",
    body: "Использую для найма. Hiring Tracker показывает кто активно нанимает — не трачу время на компании где заморожен hiring. Salary Intelligence помогает правильно позиционировать офферы.",
    name: "Анна М.",
    role: "HR-менеджер, Яндекс",
    ava: "АМ",
    avaColor: "rgba(52,211,153,0.2)",
  },
  {
    stars: "★★★★★",
    body: "Salary Script — это магия. Пришёл на переговоры с реальными данными по рынку. Получил на 25% больше чем планировал просить. Подписка окупилась за один оффер.",
    name: "Сергей Р.",
    role: "Product Manager, удалённо",
    ava: "СР",
    avaColor: "rgba(251,191,36,0.2)",
  },
];

export default function Testimonials() {
  return (
    <div className="mb-20 max-md:mb-14">
      <div className="text-[32px] font-extrabold text-txt tracking-tight text-center mb-2 max-md:text-[26px]">Что говорят пользователи</div>
      <div className="text-[15px] text-txt2 text-center mb-10 font-medium">Реальные результаты от реальных людей</div>
      <div className="grid grid-cols-3 gap-4 max-lg:grid-cols-2 max-md:grid-cols-1">
        {testimonials.map((t) => (
          <div key={t.name} className="bg-s1 border border-[var(--border)] rounded-brand p-6">
            <div className="text-[14px] mb-3">{t.stars}</div>
            <div className="text-[13px] text-txt2 leading-[1.65] font-medium mb-4">"{t.body}"</div>
            <div className="flex items-center gap-[10px] border-t border-[var(--border)] pt-[14px]">
              <div className="size-9 rounded-full flex items-center justify-center text-[14px] font-bold shrink-0" style={{ background: t.avaColor }}>
                {t.ava}
              </div>
              <div>
                <div className="text-[13px] font-bold text-txt">{t.name}</div>
                <div className="text-[11px] text-txt3 mt-px">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
