"use client";
import Image from "next/image";
import Link from "next/link";

const feedColumns = [
  {
    items: [
      { src: "/feedimg1.svg", href: "https://www.instagram.com/p/DT29KGWCIrv/", w: 379, h: 545 },
      { src: "/feedimg2.svg", href: "https://www.instagram.com/p/DRNoh9_kq45/", w: 379, h: 545 },
      { src: "/feedimg3.svg", href: "https://www.instagram.com/p/DU1HYxtCDap/", w: 379, h: 545 },
    ],
  },
  {
    items: [
      { src: "/feedimg4.svg", href: "https://www.instagram.com/p/DU8hXu-CHIj/", w: 379, h: 411 },
      { src: "/feedimg5.svg", href: "https://www.instagram.com/p/DU-WUxACD_4/", w: 379, h: 411 },
      { src: "/feedimg6.svg", href: "https://www.instagram.com/p/DU1H5nHiF_I/", w: 379, h: 411 },
      { src: "/feedimg7.svg", href: "https://www.instagram.com/p/DU-gxUpiBE9/", w: 379, h: 411 },
    ],
  },
  {
    items: [
      { src: "/feedimg8.svg", href: "https://www.instagram.com/p/DWGFJLJjyjL/", w: 379, h: 317 },
      { src: "/feedimg9.svg", href: "https://www.instagram.com/p/DQOdEh7CPjU/", w: 379, h: 317 },
      { src: "/feedimg10.svg", href: "https://www.instagram.com/p/DRMeWNlFH4_/", w: 379, h: 317 },
      { src: "/feedimg11.svg", href: "https://www.instagram.com/p/DRNo3YREpU4/", w: 379, h: 317 },
      { src: "/feedimg12.svg", href: "https://www.instagram.com/p/DQOq10eiO2i/", w: 379, h: 317 },
    ],
  },
];

export default function Feed() {
  return (
    <div className="2xl:px-[5%] px-4 lg:px-[3%] flex flex-col items-center gap-12 sm:gap-18 bg-[var(--background)] text-[var(--text)] pt-20 pb-30 lg:pb-37.5">
      <p className="text-[40px] sm:text-[60px] md:text-[80px] font-[Serifregular] tracking-wider leading-tight text-center">
        Feed & Activity
      </p>

      <div className="flex gap-3 lg:gap-6">
        {feedColumns.map((column, colIndex) => (
          <div key={colIndex} className="flex flex-col gap-3 lg:gap-6">
            {column.items.map((item) => (
              <Link key={item.src} href={item.href}>
                <Image
                  src={item.src}
                  alt="feed"
                  width={item.w}
                  height={item.h}
                  className="cursor-pointer hover:scale-[1.02] transition"
                />
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}