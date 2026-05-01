"use client";
import Image from "next/image";

interface BrandCompProps {
  image: string;
  title: string;
  reverse?: boolean;
}

export default function BrandComp({
  image,
  title,
  reverse = false,
}: BrandCompProps) {
  return (
    <div
      className={`
        flex flex-col md:items-stretch
        gap-6 md:gap-8 
        font-[Interregular]
        md:${reverse ? "flex-row-reverse" : "flex-row"}
      `}
    >
      <Image
        src={image}
        alt={title}
        width={747}
        height={420}
        className="w-full h-auto md:w-186.75 md:h-105"
      />

      <div className="flex-1 flex items-center justify-center">
        <p
          className="
            text-[28px] sm:text-[36px] 
            md:text-[48px] 
            font-[Serifregular] 
            tracking-wider 
            leading-tight 
            text-center
          "
        >
          {title}
        </p>
      </div>
    </div>
  );
}
