"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import logoThefork from "../../images/logoThefork.png";
import type { Review } from "@/data/site-content";

type ReviewsSliderProps = {
  reviews: Review[];
  moreReviewsUrl: string;
  autoplayMs?: number;
};

export default function ReviewsSlider({
  reviews,
  moreReviewsUrl,
  autoplayMs = 5000,
}: ReviewsSliderProps) {
  const [index, setIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const dragState = useRef({
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
  });

  useEffect(() => {
    if (reviews.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, autoplayMs);

    return () => window.clearInterval(timer);
  }, [autoplayMs, reviews.length]);

  useEffect(() => {
    const container = sliderRef.current;
    const node = slideRefs.current[index];
    if (!container || !node) return;

    const targetLeft = node.offsetLeft - (container.clientWidth - node.clientWidth) / 2;
    container.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });
  }, [index]);

  if (reviews.length === 0) return null;

  const goTo = (target: number) => setIndex(target);

  const updateCurrentFromScroll = () => {
    const container = sliderRef.current;
    if (!container) return;

    const center = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
      const distance = Math.abs(slideCenter - center);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIdx = idx;
      }
    });

    setIndex((prev) => (prev === closestIdx ? prev : closestIdx));
  };

  const onMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    const container = sliderRef.current;
    if (!container) return;
    dragState.current.isDragging = true;
    dragState.current.startX = event.pageX - container.offsetLeft;
    dragState.current.scrollLeft = container.scrollLeft;
    container.classList.add("cursor-grabbing");
  };

  const onMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const container = sliderRef.current;
    if (!container || !dragState.current.isDragging) return;
    event.preventDefault();
    const x = event.pageX - container.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.1;
    container.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    const container = sliderRef.current;
    dragState.current.isDragging = false;
    if (container) {
      container.classList.remove("cursor-grabbing");
    }
    updateCurrentFromScroll();
  };

  return (
    <div>
      <div
        ref={sliderRef}
        className="no-scrollbar mx-auto flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto px-1 py-2 cursor-grab"
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        onTouchEnd={updateCurrentFromScroll}
      >
        {reviews.map((review, reviewIndex) => (
          <article
            key={`${review.name}-${reviewIndex}`}
            ref={(el) => {
              slideRefs.current[reviewIndex] = el;
            }}
            onClick={() => goTo(reviewIndex)}
            className={`h-[320px] w-[320px] shrink-0 snap-center rounded-3xl border p-6 transition-all duration-500 sm:h-[340px] sm:w-[340px] ${
              reviewIndex === index
                ? "cursor-pointer border-[#c4cfbc] bg-white opacity-100 shadow-[0_10px_24px_rgba(47,68,35,0.10)]"
                : "cursor-pointer border-[#becab4]/70 bg-white/80 opacity-50 blur-[1px]"
            }`}
          >
            <div className="flex h-full flex-col">
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-[#617E4D]">{`${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}`}</p>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#f3f7f0] px-3 py-1">
                  {review.source === "google" ? (
                    <>
                      <Image src="/google-logo.svg" alt="Google" width={18} height={18} />
                      <span className="text-xs font-semibold text-[#2f4423]">Google</span>
                    </>
                  ) : (
                    <>
                      <Image src={logoThefork} alt="TheFork" width={64} height={16} />
                      <span className="text-xs font-semibold text-[#2f4423]">TheFork</span>
                    </>
                  )}
                </div>
              </div>

              <div className="flex flex-1 items-center">
                <p className="max-h-[150px] overflow-hidden text-lg leading-relaxed text-[#3f4f35]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <p className="mt-4 text-sm font-semibold text-[#233118]">{review.name}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-2">
        {reviews.map((_, dotIndex) => (
          <button
            key={dotIndex}
            type="button"
            onClick={() => goTo(dotIndex)}
            aria-label={`Vai alla recensione ${dotIndex + 1}`}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              dotIndex === index ? "bg-[#617E4D]" : "bg-[#becab4]"
            }`}
          />
        ))}
      </div>

      <div className="mt-8 text-center">
        <a
          href={moreReviewsUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-outline inline-flex rounded-full px-6 py-3 text-sm font-semibold"
        >
          Vedi altre recensioni
        </a>
      </div>
    </div>
  );
}
