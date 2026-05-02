const mockBarCls = "bg-s2 border border-[var(--border)] rounded-brand overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(0,0,0,0.5)]";
const mockTopBarCls = "flex items-center gap-1.5 px-4 py-3 border-b border-[var(--border)] bg-s3";
const mockDotCls = "size-[10px] rounded-full shrink-0";
const mockTitleCls = "text-[11px] text-txt3 font-mono ml-1.5";
const mockBodyCls = "p-5";

function MockSearch() {
  return (
    <div className={mockBarCls}>
      <div className={mockTopBarCls}>
        <div className={mockDotCls} style={{ background: "#ff5f57" }} />
        <div className={mockDotCls} style={{ background: "#febc2e" }} />
        <div className={mockDotCls} style={{ background: "#28c840" }} />
        <span className={mockTitleCls}>jobpulse.ru</span>
      </div>
      <div className={mockBodyCls}>
        <div className="flex items-center gap-2 bg-s3 border-[1.5px] border-[rgba(129,140,248,0.4)] rounded-[12px] px-4 py-3 mb-4 shadow-[0_0_0_4px_rgba(129,140,248,0.08)]">
          <span className="text-[16px] opacity-40">🔍</span>
          <div className="text-[13px] text-txt font-medium flex-1">Data Scientist</div>
          <div className="blink-cursor w-[2px] h-4 bg-accent shrink-0" />
          <div className="bg-[linear-gradient(135deg,var(--indigo),var(--violet))] text-white text-[11px] font-bold font-sans px-[14px] py-[6px] rounded-[8px] border-none shrink-0">
            Анализировать →
          </div>
        </div>
        <div className="flex gap-[7px] flex-wrap">
          {["Data Scientist", "ML-инженер", "Python Dev", "DevOps", "Аналитик"].map((c, i) => (
            <div key={c} className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${i === 0 ? "bg-[rgba(129,140,248,0.14)] border-[rgba(129,140,248,0.4)] text-accent-l" : "bg-s3 border-[var(--border)] text-txt2"}`}>
              {c}
            </div>
          ))}
        </div>
        <div className="flex gap-2 mt-4">
          {[["Город", "Москва ⌄"], ["Формат", "Все ⌄"], ["Грейд", "Middle ⌄"]].map(([lbl, val]) => (
            <div key={lbl} className="flex-1 bg-s3 border border-[var(--border)] rounded-[8px] px-3 py-[10px]">
              <div className="text-[10px] text-txt3 font-bold uppercase tracking-[0.08em] mb-1">{lbl}</div>
              <div className="text-[13px] text-txt font-semibold">{val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MockResults() {
  const skills = [
    { name: "Python",            pct: 91, color: "var(--indigo)",  val: "91%", valColor: "var(--emerald)", suffix: "↑" },
    { name: "SQL",               pct: 84, color: "var(--violet)",  val: "84%", valColor: "var(--emerald)", suffix: "↑" },
    { name: "ClickHouse 🔥",     pct: 39, color: "var(--amber)",   val: "39%", valColor: "var(--amber)",  suffix: "↑↑" },
    { name: "LLM / GigaChat 🔥", pct: 31, color: "var(--pink)",    val: "31%", valColor: "var(--amber)",  suffix: "↑↑" },
  ];
  return (
    <div className={mockBarCls}>
      <div className={mockTopBarCls}>
        <div className={mockDotCls} style={{ background: "#ff5f57" }} />
        <div className={mockDotCls} style={{ background: "#febc2e" }} />
        <div className={mockDotCls} style={{ background: "#28c840" }} />
        <span className={mockTitleCls}>Data Scientist · Москва · 18 430 вакансий</span>
      </div>
      <div className={mockBodyCls}>
        <div className="grid grid-cols-2 gap-2 mb-3">
          {[["Медиана зарплаты", "210k", "↑ 15k за квартал"], ["Открытых вакансий", "18 430", "↑ 8.7% за неделю"]].map(([lbl, val, delta]) => (
            <div key={lbl} className="bg-s3 border border-[var(--border)] rounded-[8px] px-3 py-[10px]">
              <div className="text-[9px] text-txt3 font-bold uppercase tracking-[0.08em] mb-1">{lbl}</div>
              <div className="font-mono text-[18px] font-medium text-txt">{val}</div>
              <div className="font-mono text-[9px] text-emerald mt-0.5">{delta}</div>
            </div>
          ))}
        </div>
        <div className="text-[10px] text-txt3 font-bold uppercase tracking-[0.08em] mb-[10px]">Топ навыков</div>
        <div className="flex flex-col gap-[7px]">
          {skills.map((s) => (
            <div key={s.name} className="flex flex-col gap-1">
              <div className="flex justify-between items-center">
                <span className="text-[11px] text-txt font-medium">{s.name}</span>
                <span className="font-mono text-[11px]" style={{ color: s.valColor }}>{s.val} {s.suffix}</span>
              </div>
              <div className="h-[3px] bg-s4 rounded-sm overflow-hidden">
                <div className="mock-bar-fill h-full rounded-sm" style={{ width: `${s.pct}%`, background: s.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MockResume() {
  const gaps = [
    { color: "var(--red)",     text: <><b>ClickHouse</b> отсутствует — есть в 39% вакансий</> },
    { color: "var(--amber)",   text: <><b>LLM-инструменты</b> не упомянуты — горящий тренд</> },
    { color: "var(--amber)",   text: <><b>Метрики бизнеса</b> — блокируют переход на Senior</> },
    { color: "var(--emerald)", text: <><b>Python, SQL, PyTorch</b> — хорошо отражены ✓</> },
  ];
  return (
    <div className={mockBarCls}>
      <div className={mockTopBarCls}>
        <div className={mockDotCls} style={{ background: "#ff5f57" }} />
        <div className={mockDotCls} style={{ background: "#febc2e" }} />
        <div className={mockDotCls} style={{ background: "#28c840" }} />
        <span className={mockTitleCls}>AI Анализ резюме</span>
      </div>
      <div className={mockBodyCls}>
        <div className="border-[1.5px] border-dashed border-s4 rounded-[10px] p-5 text-center mb-3 bg-bg">
          <div className="text-[24px] mb-1.5">✅</div>
          <div className="text-[12px] font-bold text-txt mb-0.5">resume_ivanov.pdf загружен</div>
          <div className="text-[10px] text-txt3">Анализирую против 18 430 вакансий…</div>
        </div>
        <div className="flex items-center justify-between mb-[10px]">
          <div className="text-[10px] text-txt3 font-bold uppercase tracking-[0.08em]">Результаты анализа</div>
          <div className="bg-[rgba(129,140,248,0.14)] text-accent-l text-[11px] font-bold px-[10px] py-0.5 rounded-full">Job Fit: 67%</div>
        </div>
        <div className="flex flex-col gap-1.5">
          {gaps.map((g, i) => (
            <div key={i} className="flex items-start gap-2 px-[10px] py-2 rounded-[7px] bg-s3 border border-[var(--border)]">
              <div className="size-[6px] rounded-full shrink-0 mt-1" style={{ background: g.color }} />
              <div className="text-[11px] text-txt2 leading-[1.4]">{g.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MockActions() {
  const actions = [
    { icon: "💬", title: "Скрипт переговоров", sub: "Медиана 210k — проси 240k, вот аргументы", featured: true },
    { icon: "📊", title: "Оценить оффер",       sub: "Яндекс предлагает 280k — это выгодно?" },
    { icon: "🤝", title: "Подготовка к собесу", sub: "Топ-10 вопросов для Тинькофф DS" },
    { icon: "🗺️", title: "Карьерный план",       sub: "Middle → Senior за 8 месяцев" },
  ];
  return (
    <div className={mockBarCls}>
      <div className={mockTopBarCls}>
        <div className={mockDotCls} style={{ background: "#ff5f57" }} />
        <div className={mockDotCls} style={{ background: "#febc2e" }} />
        <div className={mockDotCls} style={{ background: "#28c840" }} />
        <span className={mockTitleCls}>AI-инструменты</span>
      </div>
      <div className={mockBodyCls}>
        <div className="flex flex-col gap-2">
          {actions.map((a) => (
            <div key={a.title} className={`flex items-center justify-between px-[14px] py-3 rounded-[9px] border transition-colors ${a.featured ? "border-[rgba(129,140,248,0.3)] bg-[rgba(129,140,248,0.06)]" : "bg-s3 border-[var(--border)] hover:border-[var(--border2)]"}`}>
              <div className="flex items-center gap-[10px]">
                <span className="text-[18px] shrink-0">{a.icon}</span>
                <div>
                  <div className="text-[12px] font-bold text-txt">{a.title}</div>
                  <div className="text-[10px] text-txt3 mt-px">{a.sub}</div>
                </div>
              </div>
              <span className={`text-[14px] ${a.featured ? "text-accent" : "text-txt3"}`}>›</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const steps = [
  {
    num: "Шаг 01", dotColor: "var(--indigo)", reverse: false, delay: "0.1s",
    title: "Введи профессию и город",
    desc: "Начни с поиска — просто напиши кем работаешь или хочешь работать. Или выбери из популярных.",
    points: [
      "Поддерживается 200+ IT-профессий — от Junior до Lead",
      "Фильтры по городу: Москва, СПб, Новосибирск и ещё 80 городов",
      "Данные обновляются ежедневно — актуально прямо сейчас",
    ],
    visual: <MockSearch />,
  },
  {
    num: "Шаг 02", dotColor: "var(--emerald)", reverse: true, delay: "0.15s",
    title: "Изучи рынок за 30 секунд",
    desc: "Сразу видишь полную картину: какие навыки нужны, сколько платят, кто нанимает прямо сейчас.",
    points: [
      "Топ навыков с трендами — что растёт, что падает, что взлетает",
      "Зарплаты по грейдам с медианой и перцентилями",
      "850+ компаний с количеством открытых вакансий прямо сейчас",
    ],
    visual: <MockResults />,
  },
  {
    num: "Шаг 03", dotColor: "var(--pink)", reverse: false, delay: "0.2s",
    title: "Прокачай резюме с AI",
    desc: "Загрузи резюме — AI сравнит его с реальными вакансиями и скажет что конкретно изменить чтобы получать больше откликов.",
    points: [
      "Gap-анализ: каких навыков не хватает и как их добавить в резюме",
      "ATS-оптимизация: ключевые слова которые ищут автоматические системы",
      "Job Fit Score: насколько твоё резюме подходит под конкретную вакансию",
      "Сопроводительное письмо под каждую вакансию за 20 секунд",
    ],
    visual: <MockResume />,
  },
  {
    num: "Шаг 04", dotColor: "var(--amber)", reverse: true, delay: "0.25s",
    title: "Действуй с данными в руках",
    desc: "Используй инструменты чтобы конвертировать аналитику в реальные результаты — офферы, повышения, новые возможности.",
    points: [
      "Скрипт переговоров о зарплате с цифрами рынка",
      "Оценка оффера: выше или ниже рынка, стоит ли торговаться",
      "Mock interview: подготовка к собесу в конкретную компанию",
      "Карьерный план: дорожная карта до следующего грейда",
    ],
    visual: <MockActions />,
  },
];

export default function StepsSection() {
  return (
    <div className="flex flex-col mb-20 max-md:mb-14">
      {steps.map((s) => (
        <div
          key={s.num}
          className={`grid grid-cols-2 gap-[60px] items-center py-[60px] border-b border-[var(--border)] last:border-b-0 animate-fade-up max-lg:gap-9 max-lg:py-12 max-md:grid-cols-1 max-md:gap-7 max-md:py-10 ${s.reverse ? "step-rev" : ""}`}
          style={{ animationDelay: s.delay }}
        >
          <div>
            <div className="font-mono text-[11px] font-medium text-accent bg-[rgba(129,140,248,0.12)] border border-[rgba(129,140,248,0.25)] px-[10px] py-[3px] rounded-full inline-block mb-4">
              {s.num}
            </div>
            <div className="text-[28px] font-extrabold text-txt tracking-tight leading-[1.2] mb-3 max-md:text-[22px]">{s.title}</div>
            <div className="text-[15px] text-txt2 leading-[1.65] mb-5 font-medium">{s.desc}</div>
            <div className="flex flex-col gap-[10px]">
              {s.points.map((p) => (
                <div key={p} className="flex items-start gap-[10px] text-[13px] text-txt2 leading-[1.45]">
                  <div className="size-[6px] rounded-full shrink-0 mt-[5px]" style={{ background: s.dotColor }} />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>
          {s.visual}
        </div>
      ))}
    </div>
  );
}
