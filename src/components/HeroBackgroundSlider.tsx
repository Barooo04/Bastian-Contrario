"use client";

import Image, { StaticImageData } from "next/image";
import { useEffect, useState } from "react";

type HeroBackgroundSliderProps = {
  images: StaticImageData[];
  intervalMs?: number;
};

export default function HeroBackgroundSlider({
  images,
  intervalMs = 5000,
}: HeroBackgroundSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [images.length, intervalMs]);

  return (
    <div className="absolute inset-0">
      {images.map((image, index) => (
        <Image
          key={`${index}-${image.src}`}
          src={image}
          alt=""
          fill
          priority={index === 0}
          className={`object-cover transition-opacity duration-[1400ms] ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
