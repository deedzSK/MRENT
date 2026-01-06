export function MobileSingleLight() {
  return (
    <div
      className="flex items-center md:hidden absolute pointer-events-none"
      style={{ top: "30px", left: "95px", transform: "translate(-50%, -50%)" }}
    >
      <svg width={70} height={70} viewBox="0 0 160 160">
        <defs>
          <linearGradient
            id="single-light"
            x1="0"
            y1="0"
            x2="500"
            y2="500"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.105" stopColor="#FF4C00" />
            <stop offset="1" stopOpacity={0} />
          </linearGradient>
        </defs>
        <g transform={`translate(70 70) scale(-0.08 -0.08)`}>
          <rect width="1026.32" height="1026.32" fill="url(#single-light)" />
          <rect
            width="1026.32"
            height="1026.32"
            transform="scale(1 -1)"
            fill="url(#single-light)"
          />
          <rect
            width="1026.32"
            height="1026.32"
            transform="scale(-1 1)"
            fill="url(#single-light)"
          />
          <rect
            width="1026.32"
            height="1026.32"
            transform="scale(-1)"
            fill="url(#single-light)"
          />
        </g>
      </svg>
      <p className="text-[12px] leading-[19px] tracking-[0.07em] uppercase">
        Наши клиенты
      </p>
    </div>
  );
}
