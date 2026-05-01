"use client";
import Navbar from "@/components/Navbar";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Rates() {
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

  const text = `Our pricing is designed to be transparent, scalable, and tailored to your needs. Whether you're a startup or an established brand, we offer solutions that align with your goals and deliver real value. Each project is approached strategically to ensure you get the best results within your budget.`;

  return (
    <>
      <div className="flex flex-col gap-0 md:gap-13">
        <Navbar />

        <div className="
          flex flex-col items-center 
          text-[var(--text)] bg-[var(--background)]
          gap-10 md:gap-15.5 
          py-12 md:py-15 
          relative 
          px-4 sm:px-6 md:px-[3%] 2xl:px-[5%]
        ">

          <p className="
            text-[36px] sm:text-[48px] 
            md:text-[80px] 
            font-[Serifregular] tracking-wider leading-tight text-center
          ">
            Simple, Flexible Pricing
          </p>

          <div className="
            hidden lg:block lg:absolute 
            top-2 right-2 
            sm:top-4 sm:right-6
            md:top-0 md:right-17
          ">
            <Image
              src="/boysmiling.svg"
              alt="boysmiling"
              width={174}
              height={192}
              className="w-20 sm:w-30 md:w-43.5 h-auto"
            />
          </div>

          <div className="
            flex flex-col md:flex-row 
            gap-6 md:gap-27.5 
            font-[Playfairregular] 
            w-full
          ">

            <p className="
              text-[14px] sm:text-[16px] 
              tracking-[-0.04em] leading-[150%] 
              w-full md:w-23 
              shrink-0
            ">
              How we price
            </p>

            <p
              ref={textRef}
              className="
                text-[20px] sm:text-[28px] 
                md:text-[38px] 
                tracking-[-0.04em] leading-[140%] 
                flex flex-wrap gap-x-2
              "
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

        <Pricing />
        <Footer />
      </div>
    </>
  );
}