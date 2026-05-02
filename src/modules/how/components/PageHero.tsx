export default function PageHero() {
  return (
    <div className="text-center mb-20 max-md:mb-12">
      <div className="inline-flex items-center gap-[7px] text-[12px] font-bold bg-[rgba(129,140,248,0.12)] border border-[rgba(129,140,248,0.25)] text-accent-l px-[14px] py-[5px] rounded-full mb-5 animate-fade-up">
        ⚡ Занимает 2 минуты
      </div>
      <h1 className="text-[44px] font-extrabold text-txt tracking-[-0.03em] leading-[1.1] mb-4 animate-fade-up [animation-delay:0.05s] max-md:text-[28px] max-lg:text-[36px]">
        Три шага до<br />
        <span className="text-grad">понимания рынка</span>
      </h1>
      <p className="text-[17px] font-medium text-txt2 max-w-[500px] mx-auto leading-[1.55] animate-fade-up [animation-delay:0.1s] max-md:text-[14px]">
        Никакой регистрации для старта. Просто введи профессию и получи реальные данные.
      </p>
    </div>
  );
}
