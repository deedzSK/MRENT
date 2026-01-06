"use client";
import Image from "next/image";
import ButtonGradient from "@/app/components/ui/ButtonGradient";
import { useEffect, useRef, useState } from "react";

const topCards = [
  {
    id: 1,
    title: <>Ценим ваше время</>,
    subtitle1: (
      <>
        Подключите мультироутер
        <br className="block lg:hidden" /> с быстрым
        <br className="hidden xl:block" /> интернетом всего за{" "}
        <br className="block lg:hidden" />7 минут. Наши
        <br className="hidden xl:block" /> устройства работают по принципу
        <br className="hidden xl:block" /> Plug'n'Play (подключи и пользуйся).
      </>
    ),
    subtitle2: (
      <>
        Вы получаете надёжную связь
        <br className="block lg:hidden" /> и отсутствие
        <br className="hidden xl:block" /> головной боли в виде договоров с
        разными
        <br className="hidden xl:block" /> провайдерами
      </>
    ),
  },
  {
    id: 2,
    title: (
      <>
        Безграничные <br /> Возможности
      </>
    ),
    subtitle1: (
      <>
        Подберём оборудование для <br className="block lg:hidden" />
        новых точек
        <br className="hidden xl:block" /> и оперативно подключим к интернету
        <br className="hidden xl:block" /> по <br className="block lg:hidden" />
        любому адресу.
      </>
    ),
    subtitle2: (
      <>
        Всё это — без необходимости заключения
        <br className="hidden xl:block" /> дополнительных контрактов
      </>
    ),
  },
  {
    id: 3,
    title: (
      <>
        Индивидуальный <br /> подход
      </>
    ),
    subtitle1: (
      <>
        Мы всегда идем навстречу <br className="block lg:hidden" />
        клиенту,
        <br className="hidden xl:block" /> предлагая оптимальное{" "}
        <br className="block lg:hidden" />
        по стоимости
        <br className="hidden xl:block" /> решение.
      </>
    ),
    subtitle2: (
      <>
        Заполните заявку, и в рабочее время мы
        <br className="hidden xl:block" /> за 1 час сделаем
        <br className="block lg:hidden" /> расчёт
      </>
    ),
  },
];

const CARD_WIDTH = 335; // mobile ширина синий карточки
const GAP = 12;

export default function Advantages() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [maxIndex, setMaxIndex] = useState(0);

  useEffect(() => {
    const update = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.offsetWidth;
      const count = Math.floor(width / (CARD_WIDTH + GAP));
      const newVisible = Math.max(1, count);
      setVisibleCount(newVisible);

      const newMax = Math.max(0, topCards.length - newVisible);
      setMaxIndex(newMax);

      setCurrent((prev) => Math.min(prev, newMax));
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section className="mt-[73px]">
      <h1 className="text-2xl lg:text-[32px] leading-8 lg:leading-[40px] tracking-[0.05em] uppercase">
        Решение, созданное айтишниками <br /> для айтишников
      </h1>
      <div className="relative mt-[21px] lg:mt-[43px] flex flex-col gap-3">
        {/* Верхние карточки */}
        <div className="hidden lg:flex gap-3">
          {topCards.map((card) => (
            <div
              key={card.id}
              className="relative flex-1 overflow-hidden h-[340px] xl:h-[308px] rounded-[8px] border border-[#FF4C00]"
            >
              <Image
                src="/images/mainRed.png"
                alt=""
                aria-hidden
                fill
                className="object-cover"
              />
              <div className="relative z-10 h-full flex flex-col justify-between pl-[21px] pt-[14px] pb-4">
                <div className="h-[93px]">
                  <h2 className="text-[19px] xl:text-[26px] leading-none xl:leading-[32px] tracking-[0.04em] xl:tracking-[0.05em] uppercase">
                    {card.title}
                  </h2>
                </div>
                <div className="flex flex-col gap-6">
                  <p className="text-lg leading-[22px] xl:leading-[22.2px]">
                    {card.subtitle1}
                  </p>
                  <p className="text-lg leading-[22px] xl:leading-[22.2px]">
                    {card.subtitle2}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Мобильный слайдер */}
        <div ref={containerRef} className="mt-3 lg:hidden overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${current * (CARD_WIDTH + GAP)}px)`,
              gap: `${GAP}px`,
            }}
          >
            {topCards.map((card) => (
              <div
                key={card.id}
                className="relative shrink-0 w-[335px] h-[340px] overflow-hidden
                rounded-[8px] border border-[#FF4C00]"
              >
                <Image
                  src="/images/mainRed.png"
                  alt=""
                  aria-hidden
                  fill
                  className="object-cover"
                />
                <div
                  className="relative z-10 h-full flex flex-col justify-between
                pl-[15px] pt-[15px] pb-[15px]"
                >
                  <h2 className="text-[19px] xl:text-[26px] leading-none xl:leading-[32px] tracking-[0.04em] xl:tracking-[0.05em] uppercase">
                    {card.title}
                  </h2>
                  <div className="flex flex-col gap-6">
                    <p className="text-lg leading-[22px] xl:leading-[22.2px]">
                      {card.subtitle1}
                    </p>
                    <p className="text-lg leading-[22px] xl:leading-[22.2px]">
                      {card.subtitle2}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-[13px] mt-[46px] mb-[19px]">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-[10px] h-[10px] rounded-full transition ${
                  current === i ? "bg-[#00E4F0]" : "border border-[#00E4F0]"
                }`}
              />
            ))}
          </div>

          {/* Arrows */}
          <button
            aria-label="Previous card"
            onClick={() => setCurrent((v) => Math.max(v - 1, 0))}
            disabled={current === 0}
            className="absolute left-0 bottom-0 w-12 h-12
                     flex items-center justify-center hover:scale-110 duration-300
                     rounded-full border border-[#00E4F0] disabled:opacity-30"
          >
            <svg width="16" height="29" viewBox="0 0 16 29" fill="none">
              <path
                d="M14.7071 0.353516L0.707093 14.3535L14.7071 28.3535"
                stroke="#00E4F0"
              />
            </svg>
          </button>

          <button
            aria-label="Next card"
            onClick={() => setCurrent((v) => Math.min(v + 1, maxIndex))}
            disabled={current === maxIndex}
            className="absolute right-0 bottom-0 w-12 h-12
                     flex items-center justify-center hover:scale-110 duration-300
                     rounded-full border border-[#00E4F0] disabled:opacity-30"
          >
            <svg width="16" height="29" viewBox="0 0 16 29" fill="none">
              <path
                d="M0.353516 0.353516L14.3535 14.3535L0.353516 28.3535"
                stroke="#00E4F0"
              />
            </svg>
          </button>
        </div>
      </div>
      <div className="mt-[63px] lg:mt-3 flex flex-col xl:flex-row gap-3">
        <div className="relative flex-1 overflow-hidden rounded-[8px] order-2 xl:order-1">
          <Image
            src="/images/advantages/gradient.png"
            alt=""
            aria-hidden
            fill
          />
          <div className="relative z-10 h-[310px] xl:h-full flex flex-col justify-between py-3.5 pl-[13px] xl:pl-[30px] xl:pt-[18px] xl:pb-[26px]">
            <h2
              className="font-medium text-black text-2xl xl:text-[45px] leading-8 xl:leading-[53px]
            tracking-[-0.01em] xl:tracking-normal uppercase"
            >
              Попробуйте <br className="hidden xl:block" />
              14 дней бесплатно
            </h2>
            <h2 className="text-lg xl:text-2xl text-black leading-[22px] xl:leading-[30px]">
              Развивайте свою инфру с{" "}
              <span className="font-medium">mrnet.</span> Без лишних
              <br className="hidden xl:block" /> затрат и костылей.
              Высокоскоростной интернет —<br className="hidden xl:block" />{" "}
              удобно, эффективно!
            </h2>
          </div>
        </div>
        <div className="flex justify-center order-1 xl:order-2">
          <Image
            src="/images/advantages/router.png"
            alt="Роутер"
            width={678}
            height={398}
            className="w-auto sm:w-full h-[220px] sm:h-auto xl:h-[398px]"
          />
        </div>
      </div>
      <div className="mt-2.5 sm:mt-[34px] flex justify-center">
        <ButtonGradient className="w-[334px]">Начать!</ButtonGradient>
      </div>
    </section>
  );
}
