export function SingleMobileLight() {
  return (
    <div
      className="flex items-center md:hidden absolute pointer-events-none"
      style={{ top: "30px", left: "95px", transform: "translate(-50%, -50%)" }}
    >
      <svg width={70} height={70} viewBox="0 0 160 160" className="mt-2">
        …
      </svg>
      <p className="text-[12px] leading-[19px] tracking-[0.07em] uppercase">
        Наши клиенты
      </p>
    </div>
  );
}
