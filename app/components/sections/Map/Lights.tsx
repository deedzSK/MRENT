"use client";

import { Light } from "./types";

interface LightsProps {
  light: Light;
  isMobile: boolean;
}

export function Lights({ light, isMobile }: LightsProps) {
  const size = isMobile ? 70 : light.size;
  const dotSize = isMobile ? 6 : 12;
  const svgCenter = isMobile ? size / 1.1 : size / 2;

  // карта в процентах
  const MAP_PERCENT_CENTER = 50;
  const MAP_TRANSFORM = {
    mobile: { centerX: 48, centerY: 52, scaleX: 1.01, scaleY: 0.6 },
    desktop: { centerX: 51, centerY: 50, scaleX: 1.01, scaleY: 1.01 },
  } as const;

  const transform = isMobile ? MAP_TRANSFORM.mobile : MAP_TRANSFORM.desktop;

  const compressedLeft =
    MAP_PERCENT_CENTER + (light.left - transform.centerX) * transform.scaleX;
  const compressedTop =
    MAP_PERCENT_CENTER + (light.top - transform.centerY) * transform.scaleY;

  const gradientId = `grad-${light.top}-${light.left}`;

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        top: `${compressedTop}%`,
        left: `${compressedLeft}%`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <svg width={size} height={size} viewBox="0 0 160 160">
        <defs>
          <linearGradient
            id={gradientId}
            x1="0"
            y1="0"
            x2="500"
            y2="500"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.105" stopColor={light.color} />
            <stop offset="1" stopOpacity={0} />
          </linearGradient>
        </defs>

        <g transform={`matrix(-0.08 0 0 -0.08 ${svgCenter} ${svgCenter})`}>
          <rect width="1026.32" height="1026.32" fill={`url(#${gradientId})`} />
          <rect
            width="1026.32"
            height="1026.32"
            transform="scale(1 -1)"
            fill={`url(#${gradientId})`}
          />
          <rect
            width="1026.32"
            height="1026.32"
            transform="scale(-1 1)"
            fill={`url(#${gradientId})`}
          />
          <rect
            width="1026.32"
            height="1026.32"
            transform="scale(-1)"
            fill={`url(#${gradientId})`}
          />
        </g>

        {/* Точка для города (desktop) */}
        {light.city && (
          <rect
            x={svgCenter - dotSize / 2}
            y={svgCenter - dotSize / 2}
            width={dotSize}
            height={dotSize}
            fill="#FFFFFF"
            className="hidden md:block"
          />
        )}
      </svg>

      {/* Подпись города (desktop) */}
      {light.city && (
        <div
          className={`absolute text-[16px] text-black leading-[22px] whitespace-nowrap ml-[86px] ${
            light.city.labelOffset?.desktop ?? "-mt-[135px]"
          }`}
        >
          <span className="hidden md:inline-block bg-[#00E4F0] pt-[1px] pb-1 pr-1 pl-1 -mb-[4px] font-medium">
            {light.city.name}
          </span>
          <br />
          <span className="hidden md:inline-block bg-[#00E4F0] pt-[2px] pb-[2px] pr-2 pl-1">
            {light.city.people}
          </span>
        </div>
      )}

      {/* Подпись для мобайла */}
      {light.city && (
        <div
          className={`absolute text-[12px] text-black leading-[22px] whitespace-nowrap ml-[22px] ${
            light.city.labelOffset?.mobile ?? "-mt-[49px]"
          }`}
        >
          <span className="flex items-center justify-center md:hidden bg-[#00E4F0] w-[15px] h-[15px] pt-[1px]">
            {light.city.id}
          </span>
        </div>
      )}
    </div>
  );
}
