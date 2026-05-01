"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

export default function About() {
  const textRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const words = textRef.current.querySelectorAll("span");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            words.forEach((word, i) => {
              setTimeout(() => {
                word.classList.add("opacity-100", "translate-y-0");
              }, i * 40);
            });
          }
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(textRef.current);

    return () => observer.disconnect();
  }, []);

  const text = `KZY Designs & Tech Hub is a digital marketing and web development
  company with 4+ years of experience creating impactful graphics,
  custom websites, and user friendly digital experiences tailored to
  each client. Our team leverages modern trends and technologies to
  deliver results that help brands stand out and grow. Based in Wuhan,
  China.`;

  return (
    <div className="flex flex-col items-center text-[var(--text)] bg-[var(--background)] gap-10 sm:gap-15.5 py-12 sm:py-20 relative px-4 sm:px-0 2xl:px-[5%] lg:px-[3%]">
      <p className="text-[40px] sm:text-[60px] md:text-[80px] font-[Serifregular] tracking-wider leading-tight text-center">
        About & Background
      </p>

      <div className="hidden lg:block lg:absolute top-0 right-17">
        <Image
          src="/boyonheadset.svg"
          alt="boyonheadset"
          width={174}
          height={192}
        />
      </div>

      <div className="flex flex-col md:flex-row gap-8 md:gap-27.5 font-[Playfairregular] w-full">
        <p className="text-[14px] sm:text-[16px] tracking-[-0.04em] leading-[150%] w-full md:w-16 shrink-0 text-left">
          About Us
        </p>

        <p
          ref={textRef}
          className="text-[20px] sm:text-[28px] md:text-[38px] tracking-[-0.04em] leading-[140%] flex flex-wrap gap-x-1 sm:gap-x-2 text-center md:text-left justify-center md:justify-start"
        >
          {text.split(" ").map((word, i) => (
            <span
              key={i}
              className="opacity-50 translate-y-2 transition-all duration-500 ease-out"
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
