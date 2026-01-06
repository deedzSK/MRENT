"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ReviewItem } from "./dataReview";

const DEFAULT_HEIGHT_MOBILE = 480;
const DEFAULT_HEIGHT_DESKTOP = 380;

interface ReviewCardProps {
  item: ReviewItem;
  isOpen: boolean;
  onToggle: () => void;
  isFirst: boolean;
}

export function ReviewCard({
  item,
  isOpen,
  onToggle,
  isFirst,
}: ReviewCardProps) {
  const textRef = useRef<HTMLDivElement>(null);
  const [canExpand, setCanExpand] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [extraHeight, setExtraHeight] = useState(0);

  useEffect(() => {
    if (!textRef.current) return;

    const TEXT_CONFIG = isMobile
      ? { lines: 14, lineHeight: 22 }
      : { lines: 10, lineHeight: 22.2 };

    const totalLines = Math.round(
      textRef.current.scrollHeight / TEXT_CONFIG.lineHeight,
    );

    const extraLines = Math.max(0, totalLines - TEXT_CONFIG.lines);

    setExtraHeight(extraLines * TEXT_CONFIG.lineHeight);
    setCanExpand(extraLines > 0);
  }, [item.text, isMobile]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");

    const update = () => setIsMobile(media.matches);

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const DEFAULT_HEIGHT = isMobile
    ? DEFAULT_HEIGHT_MOBILE
    : DEFAULT_HEIGHT_DESKTOP;

  return (
    <div
      className={`relative flex-shrink-0 w-[335px] md:w-[563px] rounded-[8px] 
      border border-[#00E4F0] overflow-hidden transition-all duration-500 ease-in-out ${
        isFirst ? "ml-9" : ""
      }`}
      style={{
        height: isOpen ? DEFAULT_HEIGHT + extraHeight : DEFAULT_HEIGHT,
      }}
    >
      <Image
        src={item.image}
        alt={item.company}
        fill
        className="object-cover"
      />

      <div className="relative z-10 flex flex-col justify-between pl-[15px] pr-3.5 pt-[21px] md:pl-6 md:pr-0 md:pt-6">
        <div>
          <div className="flex mb-11">
            <h2 className="mr-6.5 md:mr-8 text-[12px] md:text-sm leading-4 md:leading-[19px] text-[#00E4F0]">
              <span className="uppercase tracking-[0.05em] md:font-medium">
                {item.company}
              </span>
              <br />
              {item.name}
            </h2>

            <p className="text-[12px] md:text-sm leading-[19px]">
              {item.position}
              <br />
              {item.department}
            </p>
          </div>

          <div
            ref={textRef}
            className={`text-[18px] leading-[22px] md:leading-[22.2px] transition-all
                        duration-500 ease-in-out overflow-hidden
                        ${isOpen ? "" : "line-clamp-[14] md:line-clamp-[10]"}`}
          >
            {item.text}
          </div>
        </div>
      </div>

      {canExpand && (
        <button
          aria-label={isOpen ? "Свернуть отзыв" : "Развернуть отзыв"}
          onClick={onToggle}
          className="absolute bottom-[23px] right-3.5 z-20 hover:scale-110 transition-transform"
        >
          <svg
            width="19"
            height="11"
            viewBox="0 0 19 11"
            fill="none"
            className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          >
            <path
              d="M0.353516 0.353516L9.35351 9.35352L18.3535 0.353516"
              stroke="white"
              strokeWidth="1.5"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
