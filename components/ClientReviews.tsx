"use client";
import { useEffect, useRef } from "react";
import Feedback from "./Feedback";

export default function ClientReviews() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll(".feedback-item");

    const isMobile = window.innerWidth < 640;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          items.forEach((el, i) => {
            setTimeout(
              () => {
                el.classList.add("opacity-100", "translate-y-0");
              },
              i * (isMobile ? 60 : 120),
            );
          });

          observer.unobserve(entry.target);
        }
      },
      {
        threshold: isMobile ? 0.05 : 0.2,
      },
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="2xl:px-[5%] lg:px-[3%] px-4 sm:px-6 flex flex-col items-center gap-12 sm:gap-18 bg-[#F6F7FB] text-[#080735] py-12 sm:py-20">
      <p className="text-[40px] sm:text-[60px] md:text-[80px] font-[Serifregular] tracking-wider leading-tight text-center">
        Client Reviews & Feedback
      </p>

      <div className="flex flex-col gap-7 sm:gap-9.5 w-full" ref={containerRef}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-7.5 w-full">
          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback clientImage="/client1.svg" />
          </div>

          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback clientImage="/client2.svg" />
          </div>

          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback clientImage="/client3.svg" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-7.5 w-full">
          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback clientImage="/client4.svg" />
          </div>

          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback clientImage="/client5.svg" />
          </div>

          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback clientImage="/client6.svg" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7.5 w-full">
          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback clientImage="/client7.svg" />
          </div>

          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback clientImage="/client8.svg" />
          </div>

          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback clientImage="/client9.svg" />
          </div>
        </div>
      </div>
    </div>
  );
}
