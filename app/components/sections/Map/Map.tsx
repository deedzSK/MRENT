"use client";

import { useMemo } from "react";
import { lights } from "./dataMap";
import { useIsMobile } from "./useIsMobile";
import { Lights } from "./Lights";
import { MobileClientColumn } from "./MobileClientColumn";
import { DesktopLegend } from "./DesktopLegend";
import { SingleMobileLight } from "@/app/components/sections/Map/SingleMobileLight";
import { MapBackground } from "@/app/components/sections/Map/MapBackground";

export default function Map() {
  const isMobile = useIsMobile();
  const cities = useMemo(
    () => lights.filter((light) => light.city),
    [],
  ) as ((typeof lights)[number] & {
    city: NonNullable<(typeof lights)[number]["city"]>;
  })[];

  const half = Math.ceil(cities.length / 2);
  const col1 = cities.slice(0, half);
  const col2 = cities.slice(half);

  return (
    <section className="mt-14 md:mt-18">
      <h1 className="text-2xl md:text-[32px] leading-8 md:leading-10 tracking-[0.05em] uppercase">
        <span className="hidden md:block">
          Подключаем к стабильному интернету по всей России
        </span>
        <span className="block md:hidden">
          Делаем стабильный Интернет в любой точке России
        </span>
      </h1>

      <div
        className="relative flex-1 overflow-hidden mt-7.5 md:mt-10.5 pt-[53px] md:pt-8 pb-[83px] md:pb-[52px] px-[9px] md:pl-10 md:pr-10 w-full mx-auto rounded-lg border border-[#FF4C00]"
        style={{
          boxShadow:
            "0px 0px 7px 4px #FF4C0099, inset 0px 0px 7px 4px #FF4C0099",
        }}
      >
        <MapBackground />

        {/* Огни в виде SVG мобла */}
        <div>
          {/* ОДИНОЧНЫЙ огонёк сверху слева в мобле */}
          <SingleMobileLight />

          {lights.map((light) => (
            <Lights
              key={`${light.top}-${light.left}`}
              light={light}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>
      <DesktopLegend />
      <div className="mt-8.5 block md:hidden leading-[19px] tracking-[0.07em] uppercase">
        <h1 className="text-[12px]">Отделы продаж:</h1>
        <div className="flex justify-between mt-5">
          <MobileClientColumn lights={col1} />
          <MobileClientColumn lights={col2} />
        </div>
      </div>
    </section>
  );
}
