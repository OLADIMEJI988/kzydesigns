"use client";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function Hero() {
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const subRef = useRef<HTMLParagraphElement | null>(null);
  const btnRef = useRef<HTMLDivElement | null>(null);
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const handRef = useRef<HTMLDivElement | null>(null);
  const [titleDone, setTitleDone] = useState(false);
  const [subDone, setSubDone] = useState(false);
  const [heroPlayed, setHeroPlayed] = useState(false);
  const [ctaDone, setCtaDone] = useState(false);
  const [revealStarted, setRevealStarted] = useState(false);
  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const check = () => {
      setDarkMode(document.documentElement.classList.contains("dark"));
    };

    check();

    const observer = new MutationObserver(check);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved === "dark";

    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    if (!textRef.current) return;

    const run = async () => {
      const words = textRef.current!.querySelectorAll("span");

      for (let i = 0; i < words.length; i++) {
        words[i].classList.add("opacity-100", "translate-y-0");
        await wait(70);
      }

      await wait(500); // natural pause AFTER completion
      setTitleDone(true);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
        }
      },
      {
        threshold: 0.15,
      },
    );

    observer.observe(textRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!titleDone || !subRef.current) return;

    const run = async () => {
      const words = subRef.current!.querySelectorAll("span");

      for (let i = 0; i < words.length; i++) {
        words[i].classList.add("opacity-100", "translate-y-0");
        await wait(55);
      }

      await wait(300);
      setSubDone(true);
    };

    run();
  }, [titleDone]);

  useEffect(() => {
    if (!subDone) return;

    if (!btnRef.current) return;

    btnRef.current.classList.add("opacity-100", "translate-y-0");

    // wait for button animation BEFORE revealing extras
    const timer = setTimeout(() => {
      setCtaDone(true);
    }, 700);

    sessionStorage.setItem("heroPlayed", "true");
    setHeroPlayed(true);

    return () => clearTimeout(timer);
  }, [subDone]);

  useEffect(() => {
    if (!ctaDone) return;

    const timer = setTimeout(() => {
      setRevealStarted(true);
    }, 50);

    return () => clearTimeout(timer);
  }, [ctaDone]);

  return (
    <div className="relative flex flex-col items-center justify-center py-15 overflow-hidden text-[var(--text)] bg-[var(--background)]">
      {/* Background Text */}
      <h1 className="absolute hidden sm:block text-[260px] md:text-[360px] lg:text-[460px] font-[Serifregular] text-[#74777F]/1 tracking-[0.02em] -translate-y-20 sm:-translate-y-37 select-none pointer-events-none">
        Growth
      </h1>

      <div
        ref={bannerRef}
        className={`absolute w-12 sm:w-24 md:w-27.75 h-12 sm:h-20 md:h-23.75 top-2 sm:top-10 left-3 sm:left-10 z-10 transition-all duration-700 ease-out ${
          revealStarted
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-3"
        } animate-[floatSoft_4s_ease-in-out_infinite]`}
      >
        <Image
          src={darkMode ? "/bannerdark.svg" : "/banner.svg"}
          alt="num1"
          fill
          className="object-contain"
        />
      </div>

      <div className="relative px-4 sm:px-0 z-10 flex flex-col items-center text-center">
        <p
          ref={textRef}
          className="text-[40px] sm:text-[60px] md:text-[80px] w-full lg:w-219.5 sm:w-auto font-[Serifregular] tracking-wider leading-tight flex flex-wrap justify-center gap-x-3 sm:gap-x-5 -mt-5 px-4 sm:px-0"
        >
          {"We design & build products that drive company growth"
            .split(" ")
            .map((word, i) => (
              <span
                key={i}
                className="opacity-0 translate-y-4 transition-all duration-500 ease-out will-change-transform"
              >
                {word}
              </span>
            ))}
        </p>

        <p
          ref={subRef}
          className="mt-6 font-[Interregular] text-[14px] sm:text-[16px] flex flex-wrap justify-center gap-x-1 sm:gap-x-2 px-6 sm:px-0"
        >
          {"Delivering digital services that drive business success and measurable growth"
            .split(" ")
            .map((word, i) => (
              <span
                key={i}
                className="opacity-0 translate-y-3 transition-all duration-500 ease-out"
              >
                {word}
              </span>
            ))}
        </p>

        <Link href="/contact">
          <div
            ref={btnRef}
            className="border border-[var(--text)] rounded-full flex py-3 sm:py-3.5 px-5 sm:px-6 gap-2.5 text-[14px] sm:text-[16px] font-[Interregular] mt-4 sm:mt-2 cursor-pointer transition-all duration-700 ease-out opacity-0 translate-y-6 hover:scale-105 active:scale-95"
          >
            <p>Book a Demo</p>

            <Image
              src={darkMode ? "/arrowupwhite.svg" : "/arrowupdark.svg"}
              alt="logo"
              width={20}
              height={20}
            />
          </div>
        </Link>

        <div
          ref={handRef}
          className={`absolute lg:bottom-5 translate-x-27 lg:translate-x-120 z-10 transition-all duration-700 ease-out ${
            revealStarted
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-3"
          } animate-[floatSoft_4s_ease-in-out_infinite]
  
            left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-120
            bottom-3 sm:bottom-5
            `}
        >
          <Image
            src={darkMode ? "/handshakedark.svg" : "/handshake.svg"}
            alt="handimg"
            width={150}
            height={66}
            className="w-16 sm:w-37.5 h-auto"
          />
        </div>
      </div>

      <div className="mt-17 sm:mt-21.5 w-full overflow-hidden">
        <div className="flex gap-6 w-max items-end animate-marquee">
          <div className="relative w-60 sm:w-70 md:w-[320px] lg:w-88.75 h-64 sm:h-80 md:h-96 lg:h-105">
            <Image
              src="/carousel1.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 h-56 sm:h-88.25 md:w-[320px] lg:w-88.75">
            <Image
              src="/carousel2.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 md:w-[320px] lg:w-88.75 h-64 sm:h-80 md:h-96 lg:h-105">
            <Image
              src="/carousel3.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 h-56 sm:h-88.25 md:w-[320px] lg:w-88.75">
            <Image
              src="/carousel4.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 md:w-[320px] lg:w-88.75 h-64 sm:h-80 md:h-96 lg:h-105">
            <Image
              src="/carousel5.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 h-56 sm:h-88.25 md:w-[320px] lg:w-88.75">
            <Image
              src="/carousel6.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 md:w-[320px] lg:w-88.75 h-64 sm:h-80 md:h-96 lg:h-105">
            <Image
              src="/carousel7.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 h-56 sm:h-88.25 md:w-[320px] lg:w-88.75">
            <Image
              src="/carousel8.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 md:w-[320px] lg:w-88.75 h-64 sm:h-80 md:h-96 lg:h-105">
            <Image
              src="/carousel9.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 h-56 sm:h-88.25 md:w-[320px] lg:w-88.75">
            <Image
              src="/carousel10.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          {/* Duplicate set */}

          <div className="relative w-60 sm:w-70 md:w-[320px] lg:w-88.75 h-64 sm:h-80 md:h-96 lg:h-105">
            <Image
              src="/carousel1.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 md:w-[320px] lg:w-88.75 h-56 sm:h-88.25">
            <Image
              src="/carousel2.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 md:w-[320px] lg:w-88.75 h-64 sm:h-80 md:h-96 lg:h-105">
            <Image
              src="/carousel3.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 h-56 sm:h-88.25 md:w-[320px] lg:w-88.75">
            <Image
              src="/carousel4.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 md:w-[320px] lg:w-88.75 h-64 sm:h-80 md:h-96 lg:h-105">
            <Image
              src="/carousel5.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 md:w-[320px] lg:w-88.75 h-56 sm:h-88.25">
            <Image
              src="/carousel7.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 md:w-[320px] lg:w-88.75 h-64 sm:h-80 md:h-96 lg:h-105">
            <Image
              src="/carousel6.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 h-56 sm:h-88.25 md:w-[320px] lg:w-88.75">
            <Image
              src="/carousel8.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 md:w-[320px] lg:w-88.75 h-64 sm:h-80 md:h-96 lg:h-105">
            <Image
              src="/carousel9.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-60 sm:w-70 h-56 sm:h-88.25 md:w-[320px] lg:w-88.75">
            <Image
              src="/carousel11.svg"
              alt="carousel"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 40s linear infinite;
        }

        @keyframes floatSoft {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(6px);
          }
          100% {
            transform: translateY(0px);
          }
        }
      `}</style>
    </div>
  );
}
