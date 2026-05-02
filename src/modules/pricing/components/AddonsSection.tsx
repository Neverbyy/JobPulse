type Addon = { badge: string; badgeClass: string; icon: string; title: string; desc: string; price: string };

const addons: Addon[] = [
  { badge: "Хит",    badgeClass: "bg-[rgba(251,191,36,0.15)] text-amber",   icon: "🚀", title: "Career Accelerator Pack",  desc: "Resume Analyzer + Job Fit Score + ATS Keywords в одном пакете. Для активного поиска.",              price: "990₽ разово"  },
  { badge: "Новое",  badgeClass: "bg-[rgba(52,211,153,0.12)] text-emerald", icon: "🤝", title: "Mock Interview Session",    desc: "3 AI-собеседования по конкретной компании и вакансии с детальным фидбеком.",                        price: "490₽ / 3 шт"  },
  { badge: "Хит",    badgeClass: "bg-[rgba(251,191,36,0.15)] text-amber",   icon: "💬", title: "Salary Negotiation Kit",    desc: "Скрипт переговоров + рыночные данные под твою ситуацию + ответы на контраргументы.",                price: "390₽ разово"  },
  { badge: "Новое",  badgeClass: "bg-[rgba(52,211,153,0.12)] text-emerald", icon: "📊", title: "Deep Industry Report",      desc: "Полный отчёт по отрасли: тренды, топ-компании, зарплатные бенчмарки, прогноз.",                     price: "790₽ разово"  },
  { badge: "Для HR", badgeClass: "bg-[rgba(56,189,248,0.12)] text-sky",     icon: "🏢", title: "Employer Brand Analytics",  desc: "Как компания выглядит на рынке труда: рейтинг, отзывы, конкурентный анализ.",                        price: "1990₽/мес"    },
  { badge: "Для HR", badgeClass: "bg-[rgba(56,189,248,0.12)] text-sky",     icon: "🎯", title: "Talent Pool Insights",      desc: "Сколько кандидатов по профилю на рынке, откуда приходят, чего хотят.",                                price: "2490₽/мес"    },
  { badge: "Новое",  badgeClass: "bg-[rgba(52,211,153,0.12)] text-emerald", icon: "🧠", title: "Skills Gap Roadmap",         desc: "Персональный план прокачки навыков с ресурсами и временными оценками.",                             price: "590₽ разово"  },
  { badge: "Хит",    badgeClass: "bg-[rgba(251,191,36,0.15)] text-amber",   icon: "📝", title: "CV Rewrite AI",             desc: "AI полностью переписывает резюме под конкретную вакансию или профессию.",                           price: "490₽ разово"  },
  { badge: "Для HR", badgeClass: "bg-[rgba(56,189,248,0.12)] text-sky",     icon: "📈", title: "Hiring Market Pulse",       desc: "Еженедельный дайджест: активность найма по секторам, горячие профессии, изменения.",                price: "990₽/мес"     },
];

export default function AddonsSection() {
  return (
    <div className="mb-20 max-md:mb-14">
      <div className="text-[32px] font-extrabold text-txt tracking-tight text-center mb-2 max-md:text-[26px]">Дополнения</div>
      <div className="text-[15px] text-txt2 text-center mb-10 font-medium">Разовые покупки и отраслевые инструменты — без подписки</div>
      <div className="grid grid-cols-3 gap-3 max-lg:grid-cols-2 max-[479px]:grid-cols-1">
        {addons.map((a) => (
          <div key={a.title} className="bg-s1 border border-[var(--border)] rounded-brand p-[22px] flex flex-col transition-[border-color,transform] duration-200 hover:border-[var(--border2)] hover:-translate-y-0.5">
            <span className={`inline-block text-[10px] font-bold px-[9px] py-0.5 rounded-full mb-[14px] ${a.badgeClass}`}>{a.badge}</span>
            <div className="text-[28px] mb-[10px]">{a.icon}</div>
            <div className="text-[14px] font-bold text-txt mb-1.5">{a.title}</div>
            <div className="text-[12px] text-txt2 leading-[1.6] font-medium flex-1 mb-4">{a.desc}</div>
            <div className="flex items-center justify-between border-t border-[var(--border)] pt-[14px] mt-auto">
              <span className="font-mono text-[14px] font-bold text-txt">{a.price}</span>
              <button className="text-[12px] font-bold px-[14px] py-[6px] rounded-brand-sm bg-s3 text-txt2 border-none cursor-pointer font-sans transition-all hover:bg-s4 hover:text-txt">
                Купить
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
