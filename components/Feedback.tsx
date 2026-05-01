"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type FeedbackProps = {
  clientImage: string;
  name: string;
  role: string;
  message: string;
  quoteIcon?: string;
  quoteIconDark?: string;
};

export default function Feedback({
  clientImage,
  name,
  role,
  message,
  quoteIcon = "/semicolon.svg",
  quoteIconDark = "/semicolondark.svg",
}: FeedbackProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`bg-[var(--background)] border-[1.5px] border-[var(--text)] rounded-2xl font-[Interregular] py-9 px-6 flex flex-col gap-8 h-73.5 transition-all duration-700 ease-out
      ${visible ? "opacity-100 translate-y-0" : "opacity-50 translate-y-6"}`}
    >
      <div className="flex justify-between">
        <div className="flex items-center gap-3">
          <Image src={clientImage} alt={name} width={60} height={60} />

          <div className="flex flex-col gap-1">
            <p className="text-[18px]">{name}</p>
            <p className="text-[12px]">{role}</p>
          </div>
        </div>

        <Image
          src={isDark ? quoteIconDark : quoteIcon}
          alt="quote"
          width={43}
          height={31}
        />
      </div>

      <p className="text-[16px] leading-8">{message}</p>
    </div>
  );
}
