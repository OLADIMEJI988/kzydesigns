"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

interface WebsiteCompProps {
  image: string;
  title: string;
  description: string;
  reverse?: boolean;
}

export default function WebsiteComp({
  image,
  title,
  description,
  reverse = false,
}: WebsiteCompProps) {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;

      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");

      return next;
    });
  };

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved === "dark";

    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  return (
    <div
      className={`flex flex-col md:flex-row gap-10 md:gap-18 font-[Interregular] items-center ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className="w-full sm:w-[80%] md:w-auto">
        <Image
          src={image}
          alt={title}
          width={508}
          height={476}
          className="w-full h-auto"
        />
      </div>

      <div className="flex flex-col gap-6 w-full md:w-102.75 text-center md:text-left items-center md:items-start">
        <p className="text-[28px] sm:text-[36px] md:text-[48px] font-[Serifregular] tracking-wider leading-tight">
          {title}
        </p>

        <p className="text-[14px] sm:text-[16px]">{description}</p>

        <div className="py-3.5 px-6 flex items-center justify-center gap-2.5 border border-[#8E90A6] w-full sm:w-37.75 rounded-full cursor-pointer transition-all duration-200 ease-out hover:scale-105 active:scale-95">
          <p>View Live</p>
          <Image
            src={darkMode ? "/arrowupwhite.svg" : "/arrowupdark.svg"}
            alt="logo"
            width={20}
            height={20}
          />
        </div>
      </div>
    </div>
  );
}
