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
    <div className="2xl:px-[5%] lg:px-[3%] px-4 sm:px-6 flex flex-col items-center gap-12 sm:gap-18 bg-[var(--background)] text-[var(--text)] py-12 sm:py-20">
      <p className="text-[40px] sm:text-[60px] md:text-[80px] font-[Serifregular] tracking-wider leading-tight text-center">
        Client Reviews & Feedback
      </p>

      <div className="flex flex-col gap-7 sm:gap-9.5 w-full" ref={containerRef}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-7.5 w-full">
          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback
              clientImage="/client1.svg"
              name="Sabon Salo"
              role="Founder of Sabon Salo"
              message="I appreciate the effort you put into this. You created a solid foundation to build on, and it made things come together smoothly. Thank you."
            />
          </div>

          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback
              clientImage="/client2.svg"
              name="Goma Sourcing"
              role="Founder of Goma Sourcing"
              message="I enjoyed working with him on GOMA’s website. His creativity, attention to detail, and ability to deliver clean, functional designs make him highly recommended."
            />
          </div>

          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback
              clientImage="/client3.svg"
              name="Global Shopper"
              role="Founder of Global Shopper"
              message="Working with KZY was excellent. He delivered clean, functional designs with strong attention to detail, making the overall experience smooth and reliable."
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-7.5 w-full">
          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback
              clientImage="/client4.svg"
              name="Nuva"
              role="CEO of Nuva"
              message="Working with him on NUVA website and design was great. He delivered a modern polished brand while keeping it user-friendly and visually consistent throughout project."
            />
          </div>

          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback
              clientImage="/client5.svg"
              name="SLNO"
              role="Founder of SLNO"
              message="They handled website and graphic content for SLNO and results were impressive. The site feels smooth and professional, with visuals that are cohesive and clean overall."
            />
          </div>

          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback
              clientImage="/client6.svg"
              name="PushNdeliver"
              role="CEO of PushNdeliver"
              message="They worked on app, website, and content design and delivered a smooth experience across platforms. Everything felt consistent and well structured from start to finish."
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7.5 w-full">
          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback
              clientImage="/client7.svg"
              name="Chacha Kaftans"
              role="CEO of Chacha Kaftans"
              message="Working with him was a smooth experience. He handled Shopify design and management with care, keeping everything clean, functional, and easy to use."
            />
          </div>

          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback
              clientImage="/client8.svg"
              name="Zarzac Circuitry"
              role="Founder of Zarzac Circuitry"
              message="He created logo and brand identity for Zarzac and the result was sharp and clear. The design feels modern and aligned with brand direction and stands out well overall."
            />
          </div>

          <div className="feedback-item opacity-0 translate-y-6 transition-all duration-700 ease-out">
            <Feedback
              clientImage="/client9.svg"
              name="Proyecto Tech"
              role="Founder of Proyecto Tech"
              message="He handled logo and brand design for Proyecto Tech and outcome was clean and modern. The identity feels cohesive and suited to tech with strong execution overall."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
