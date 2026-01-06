"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { reviews } from "./dataReview";
import { ReviewCard } from "./ReviewCard";

const CARD_WIDTH = 563;
const CARD_WIDTH_MOBILE = 335;
const GAP = 12;

export default function Review() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [current, setCurrent] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [maxIndex, setMaxIndex] = useState(0);
  const [openId, setOpenId] = useState<number | null>(null);
  const step = useMemo(
    () => (isMobile ? CARD_WIDTH_MOBILE : CARD_WIDTH) + GAP,
    [isMobile],
  );

  useEffect(() => {
    const update = () => {
      if (!containerRef.current) return;

      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);

      const cardWidth = mobile ? CARD_WIDTH_MOBILE : CARD_WIDTH;
      const step = cardWidth + GAP;

      const width = containerRef.current.offsetWidth;
      const count = Math.floor((width + GAP) / step);
      const newVisible = Math.max(1, count);

      const newMax = Math.max(0, reviews.length - newVisible);

      setVisibleCount(newVisible);
      setMaxIndex(newMax);
      setCurrent((prev) => Math.min(prev, newMax));
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section className="ml-[-36px] md:mr-[-36px] mt-[43px] md:mt-[66px] relative">
      <div className="ml-9">
        <h1 className="text-2xl md:text-[32px] leading-8 md:leading-[40px] tracking-[0.05em] uppercase">
          95% клиентов выбирают
          <span className="text-[34px] md:text-[46px] lowercase"> mrnet</span>
          <br />
          после тест-драйва
        </h1>
      </div>

      {/* viewport */}
      <div
        ref={containerRef}
        className="mt-[17px] md:mt-[44px] overflow-hidden"
      >
        <div
          className="flex gap-3 transition-transform duration-500"
          style={{ transform: `translateX(-${current * step}px)` }}
        >
          {reviews.map((item, index) => (
            <ReviewCard
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
              isFirst={index === 0}
            />
          ))}
        </div>
      </div>

      {/* arrows */}
      <button
        aria-label="Предыдущий отзыв"
        onClick={() => setCurrent((v) => Math.max(v - 1, 0))}
        disabled={current === 0}
        className="absolute left-8 md:left-[36px] -bottom-5 md:bottom-[-30px] w-[52px] h-[52px]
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
        aria-label="Следующий отзыв"
        onClick={() => setCurrent((v) => Math.min(v + 1, maxIndex))}
        disabled={current === maxIndex}
        className="absolute right-0 md:right-[35px] -bottom-4 md:bottom-[-30px] w-[52px] h-[52px]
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

      {/* dots */}
      <div className="flex justify-center gap-4 mt-[51px] ml-8.5 md:mr-0">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition duration-300 ${
              current === i ? "bg-[#00E4F0]" : "border border-[#00E4F0]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
