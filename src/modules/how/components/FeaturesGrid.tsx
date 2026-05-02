type Feature = { icon: string; title: string; desc: string; tag: string; tagClass: string };

const features: Feature[] = [
  { icon: "🎯", title: "Skills Radar",       desc: "Топ навыков по профессии с частотой в вакансиях и трендами за квартал.",            tag: "Бесплатно", tagClass: "bg-[rgba(52,211,153,0.12)] text-emerald"  },
  { icon: "💸", title: "Salary Intelligence", desc: "Зарплаты по грейдам, городам и типам компаний. Медиана и перцентили.",              tag: "Бесплатно", tagClass: "bg-[rgba(52,211,153,0.12)] text-emerald"  },
  { icon: "🏢", title: "Hiring Tracker",      desc: "850+ компаний с количеством открытых вакансий и динамикой найма.",                  tag: "Бесплатно", tagClass: "bg-[rgba(52,211,153,0.12)] text-emerald"  },
  { icon: "🤖", title: "Resume Analyzer",     desc: "AI сравнивает резюме с топ-200 вакансиями и выдаёт конкретный gap-анализ.",         tag: "Pro",       tagClass: "bg-[rgba(129,140,248,0.12)] text-accent-l" },
  { icon: "🎯", title: "Job Fit Score",       desc: "Процент совпадения своего резюме с конкретной вакансией + что докрутить.",          tag: "Pro",       tagClass: "bg-[rgba(129,140,248,0.12)] text-accent-l" },
  { icon: "🏷", title: "ATS Keywords",        desc: "Ключевые слова которые ищут автоматические системы отбора резюме.",                  tag: "Pro",       tagClass: "bg-[rgba(129,140,248,0.12)] text-accent-l" },
  { icon: "💬", title: "Salary Script",       desc: "Готовый скрипт переговоров с данными рынка под твою ситуацию.",                     tag: "Pro",       tagClass: "bg-[rgba(129,140,248,0.12)] text-accent-l" },
  { icon: "🤝", title: "Mock Interview",      desc: "AI-собеседование с фидбеком по конкретной компании и вакансии.",                    tag: "Pro+",      tagClass: "bg-[rgba(167,139,250,0.12)] text-violet"   },
  { icon: "📈", title: "Market Trends",       desc: "График роста спроса на профессии за 6 месяцев. Что взлетает, что умирает.",         tag: "Pro",       tagClass: "bg-[rgba(129,140,248,0.12)] text-accent-l" },
];

export default function FeaturesGrid() {
  return (
    <div className="mb-20 max-md:mb-14">
      <div className="text-[32px] font-extrabold text-txt tracking-tight text-center mb-2 max-md:text-[24px]">Всё в одном месте</div>
      <div className="text-[15px] text-txt2 text-center mb-10 font-medium">
        Никакой регистрации для базовой аналитики. Pro открывает AI-инструменты.
      </div>
      <div className="grid grid-cols-3 gap-3 max-lg:grid-cols-2 max-md:grid-cols-1">
        {features.map((f) => (
          <div key={f.title} className="bg-s1 border border-[var(--border)] rounded-brand p-[22px] transition-[border-color,transform] duration-200 hover:border-[var(--border2)] hover:-translate-y-0.5">
            <div className="text-[28px] mb-3">{f.icon}</div>
            <div className="text-[15px] font-bold text-txt mb-[7px]">{f.title}</div>
            <div className="text-[12.5px] text-txt2 leading-[1.55] font-medium">{f.desc}</div>
            <span className={`inline-block mt-3 text-[10px] font-bold px-[9px] py-0.5 rounded-full ${f.tagClass}`}>{f.tag}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
