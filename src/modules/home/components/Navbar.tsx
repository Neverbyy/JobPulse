"use client";

import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/how",     label: "Как это работает" },
  { href: "/pricing", label: "Тарифы" },
  { href: "/login",   label: "Войти" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 h-[58px] bg-[rgba(22,22,26,0.85)] backdrop-blur-[12px] border-b border-[var(--border)] max-md:px-4">
      <a className="flex items-center gap-[9px] no-underline" href="/">
        <div className="w-[30px] h-[30px] flex items-center justify-center shrink-0">
          <img src="/jobpulse-logo.svg" width={30} height={30} alt="JobPulse" />
        </div>
        <span className="text-[16px] font-extrabold text-txt tracking-tight">JobPulse</span>
      </a>

      <div className="flex items-center gap-[10px]">
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-[13px] font-semibold no-underline px-3 py-1.5 rounded-brand-sm transition-colors whitespace-nowrap
                ${pathname === link.href ? "text-accent-l" : "text-txt2 hover:text-txt"}`}
            >
              {link.label}
            </a>
          ))}
        </div>
        <button className="text-[13px] font-bold text-white bg-[linear-gradient(135deg,var(--indigo),var(--violet))] border-none rounded-brand-sm px-[18px] py-[7px] cursor-pointer font-sans shadow-[0_3px_12px_rgba(129,140,248,0.3)] transition-opacity hover:opacity-90 whitespace-nowrap">
          Попробовать бесплатно
        </button>
      </div>
    </nav>
  );
}
