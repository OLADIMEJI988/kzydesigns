"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type FeedbackProps = {
  clientImage: string;
};

export default function Feedback({ clientImage }: FeedbackProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el); // animate once
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -40px 0px", // triggers slightly earlier (feels smoother)
      }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`bg-[#F6F7FB] border-[1.5px] border-[#080735] rounded-2xl font-[Interregular] py-9 px-6 flex flex-col gap-8 h-73.5
      transition-all duration-700 ease-out
      ${visible ? "opacity-100 translate-y-0" : "opacity-50 translate-y-6"}`}
    >
      <div className="flex gap-21">
        <div className="flex items-center gap-3">
          <div className="flex gap-3 shrink-0">
            <Image src={clientImage} alt="client" width={60} height={60} />
          </div>

          <div className="flex flex-col gap-1 shrink-0">
            <p className="text-[18px]">Zainab</p>
            <p className="text-[12px]">Founder of Sabon Salo</p>
          </div>
        </div>

        <Image src="/semicolon.svg" alt="client" width={43} height={31} />
      </div>

      <div>
        <p className="text-[16px] leading-8">
          I appreciate the effort you put into this. You created a solid
          foundation to build on, and it made things come together smoothly.
          Thank you.
        </p>
      </div>
    </div>
  );
}