"use client";

import BrandComp from "./BrandComp";

const brands = [
  { image: "/brandimg1.svg", title: "Zarzac Circuitry" },
  { image: "/brandimg2.svg", title: "Push'N'Deliver", reverse: true },
  { image: "/brandimg3.svg", title: "25_12 Gadgets" },
  { image: "/brandimg4.svg", title: "Liri Essentials", reverse: true },
  { image: "/brandimg5.svg", title: "Summer like no other" },
  { image: "/brandimg6.svg", title: "100 Roses", reverse: true },
  { image: "/brandimg7.svg", title: "Wear Isola" },
  { image: "/brandimg8.svg", title: "MagicFeet NG", reverse: true },
  { image: "/brandimg9.svg", title: "The 23rd Legacy" },
  { image: "/brandimg10.svg", title: "Proyecto Tech", reverse: true },
  { image: "/brandimg11.svg", title: "The Scent Smith" },
  { image: "/brandimg12.svg", title: "Crismyla", reverse: true },
];

export default function BrandDesign() {
  return (
    <div
      className="
      pt-16 pb-30 
      md:pt-20 md:pb-37.5
      flex flex-col items-center 
      gap-12 md:gap-18 
      bg-[var(--background)] text-[var(--text)] 
      px-4 sm:px-6 md:px-[3%] 2xl:px-[5%]
    "
    >
      <div className="flex flex-col gap-4 md:gap-5 items-center text-center">
        <p
          className="
          text-[40px] sm:text-[60px] md:text-[80px]
          font-[Serifregular] tracking-wider leading-tight
        "
        >
          Brand Design
        </p>

        <p
          className="
          font-[Interregular] 
          w-full sm:w-[80%] md:w-123.5
          text-[14px] sm:text-[16px]
        "
        >
          Strategic brand design crafted to elevate your identity and drive real
          impact through seamless visual experiences.
        </p>
      </div>

      <div className="flex flex-col gap-16 md:gap-30 w-full">
        {brands.map((brand, index) => (
          <BrandComp
            key={index}
            image={brand.image}
            title={brand.title}
            reverse={brand.reverse}
          />
        ))}
      </div>
    </div>
  );
}
