"use client";

import Image, { StaticImageData } from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type Category = "interni" | "esterni" | "piatti";

type GalleryMosaicProps = {
  images: Record<Category, readonly StaticImageData[]>;
};

const labels: Record<Category, string> = {
  interni: "Interni",
  esterni: "Esterni",
  piatti: "Piatti",
};

export default function GalleryMosaic({ images }: GalleryMosaicProps) {
  const [active, setActive] = useState<Category>("interni");
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const currentImages = useMemo(() => images[active], [active, images]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("gallery-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
    );

    itemRefs.current.forEach((node) => {
      if (node) {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, [active, currentImages.length]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-3">
        {(Object.keys(labels) as Category[]).map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={`cursor-pointer rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-200 ${
              active === category
                ? "border-[#617E4D] bg-[#617E4D] text-white shadow-md"
                : "border-[#7f976e] bg-[#f2f6ef] text-[#2f4423] shadow-sm hover:-translate-y-0.5 hover:border-[#617E4D] hover:bg-[#e4ecde] hover:shadow-md"
            }`}
            type="button"
          >
            {labels[category]}
          </button>
        ))}
      </div>

      <div className="columns-2 gap-4 lg:columns-3">
        {currentImages.map((image, index) => (
          <div
            key={`${active}-${index}`}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            className="gallery-item mb-4 break-inside-avoid overflow-hidden rounded-xl transition-all duration-700 ease-out"
            style={{ transitionDelay: `${index * 80}ms` }}
          >
            <Image
              src={image}
              alt={`${labels[active]} foto ${index + 1}`}
              className="h-auto w-full cursor-pointer object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
