const links = ["О сервисе", "Тарифы", "API", "Политика конфиденциальности"];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] px-10 py-6 flex items-center justify-between flex-wrap gap-3 max-md:px-4 max-md:flex-col max-md:items-start max-md:gap-[14px]">
      <div className="text-[14px] font-bold text-txt2">📊 JobPulse</div>
      <div className="flex gap-5 flex-wrap">
        {links.map((l) => (
          <a key={l} href="#" className="text-[12px] text-txt3 no-underline transition-colors hover:text-txt2">
            {l}
          </a>
        ))}
      </div>
      <div className="text-[12px] text-txt3">© 2025 JobPulse</div>
    </footer>
  );
}
