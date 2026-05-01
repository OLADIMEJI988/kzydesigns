"use client";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";

const textContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.025,
    },
  },
};

const letter: Variants = {
  hidden: { y: "100%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const socials = [
  { icon: "instagram", href: "https://www.instagram.com/designedbykzy/" },
  {
    icon: "whatsapp",
    href: "https://api.whatsapp.com/send/?phone=2348121868995&text&type=phone_number&app_absent=0",
  },
  {
    icon: "linkedin",
    href: "https://www.linkedin.com/in/salaudeen-kasim-00843a2a3/",
  },
];

function RevealText({ text, className = "" }: any) {
  return (
    <motion.span
      variants={textContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className={`inline-block overflow-hidden ${className}`}
    >
      {text.split("").map((char: string, i: number) => (
        <motion.span key={i} variants={letter} className="inline-block">
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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

  return (
    <div className="2xl:px-[5%] lg:px-[3%] px-4 sm:px-6 flex flex-col items-center gap-12 sm:gap-23 bg-[var(--footerbg)] text-[var(--text)] py-12 sm:py-13 font-[Interregular]">
      {/* TOP */}
      <div className="flex flex-col sm:flex-row w-full justify-between items-center gap-10 lg:gap-6">
        <Image
          src={darkMode ? "/logodark.svg" : "/logo.svg"}
          alt="icon"
          width={570}
          height={163}
          className="w-75 md:w-142.5 h-auto"
        />

        <motion.div
          initial={{ y: 12, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.4,
          }}
          viewport={{ once: true }}
          className="flex gap-4 sm:gap-6.25"
        >
          {socials.map((item) => (
            <Link
              key={item.icon}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-12.5 h-12.5 border border-[#8E90A6] bg-[#f6f7fb] rounded-full flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition">
                <Image
                  src={`/${item.icon}.svg`}
                  alt={item.icon}
                  width={26}
                  height={26}
                />
              </div>
            </Link>
          ))}
        </motion.div>
      </div>

      {/* MIDDLE */}
      <div className="flex flex-col lg:flex-row w-full gap-10 lg:gap-0 justify-between">
        <div className="flex flex-col gap-6 sm:gap-8 w-full lg:w-90.25 items-center lg:items-start text-center lg:text-left">
          <div className="flex flex-col gap-5">
            <p className="font-[Intermedium] text-[32px]">
              <RevealText text="Let's Connect" />
            </p>

            <p className="text-[16px]">
              <RevealText text="Feel free to reach out with any questions, we’re available for new projects or a quick chat." />
            </p>
          </div>

          <Link href="/contact">
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.6,
              }}
              viewport={{ once: true }}
              className="flex items-center justify-center py-3.5 px-6 gap-2.5 w-full sm:w-44.75 rounded-full border border-[#8E90A6] cursor-pointer hover:scale-105 active:scale-95 transition"
            >
              <p>Book a Demo</p>
              <Image
                src={darkMode ? "/arrowupwhite.svg" : "/arrowupdark.svg"}
                alt="logo"
                width={20}
                height={20}
              />
            </motion.div>
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row w-full lg:w-110.25 gap-10 sm:gap-16 justify-between text-center sm:text-left">
          <div className="flex flex-col gap-6">
            <p className="text-[24px] font-[Intermedium]">
              <RevealText text="Explore" />
            </p>

            <div className="flex flex-col gap-5">
              {[
                { label: "Portfolio", href: "/portfolio" },
                { label: "Rates", href: "/rates" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="inline-block cursor-pointer hover:opacity-70 active:scale-95 transition"
                >
                  <p>
                    <RevealText text={item.label} />
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <p className="text-[24px] font-[Intermedium]">
              <RevealText text="Opening Hours" />
            </p>

            <div className="flex flex-col gap-5">
              <p>
                <RevealText text="Monday - Saturday : 8AM - 7PM" />
              </p>
              <p>
                <RevealText text="Phone : +86 155 2783 9816" />
              </p>
              <p>
                <RevealText text="Email : info@kzydesigns.com" />
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-14 lg:gap-18">
        <div className="w-full">
          <Image
            className="w-full"
            src={darkMode ? "/footerimagedark.svg" : "/footerimage.svg"}
            alt="footerimg"
            width={570}
            height={163}
          />
        </div>

        <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
          <p className="text-[12px] sm:text-[16px]">
            <RevealText text="Copyright @ 2026 KZY DESIGNS & TECH HUB | All Rights Reserved" />
          </p>

          <motion.div
            onClick={scrollToTop}
            initial={{ y: 12, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.8,
            }}
            viewport={{ once: true }}
            className="border border-[#8E90A6] bg-[#f6f7fb] rounded-full flex items-center justify-center cursor-pointer p-2.5 hover:scale-105 active:scale-95 transition"
          >
            <Image
              src="/uparrow.svg"
              alt="arrow"
              width={50}
              height={50}
              className="w-8 sm:w-12.5 h-auto"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
