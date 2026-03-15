import Image, { StaticImageData } from "next/image";

type DishItem = {
  title: string;
  image: StaticImageData;
};

type InfiniteDishRowsProps = {
  items: DishItem[];
};

function DishRow({ items, direction }: { items: DishItem[]; direction: "right" | "left" }) {
  const duplicated = [...items, ...items];

  return (
    <div className="marquee-fade overflow-hidden">
      <div className={`marquee-track ${direction === "right" ? "marquee-right" : "marquee-left"}`}>
        {duplicated.map((item, index) => (
          <article
            key={`${item.title}-${index}`}
            className="relative h-60 w-[18rem] shrink-0 overflow-hidden rounded-2xl md:h-64 md:w-[20rem]"
          >
            <Image src={item.image} alt={item.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <h3 className="absolute right-4 bottom-4 left-4 text-2xl text-white">{item.title}</h3>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function InfiniteDishRows({ items }: InfiniteDishRowsProps) {
  const midpoint = Math.ceil(items.length / 2);
  const firstRow = items.slice(0, midpoint);
  const secondRow = items.slice(midpoint);

  return (
    <div className="space-y-5">
      <DishRow items={firstRow} direction="right" />
      <DishRow items={secondRow} direction="left" />
    </div>
  );
}
