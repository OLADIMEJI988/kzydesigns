"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

type ItemProps = {
  num: string;
  text: string;
};

const Item = ({ num, text }: ItemProps) => (
  <div className="flex gap-5.5 items-center">
    <div className="w-11 h-11 bg-[var(--muted)] rounded-full flex items-center justify-center shrink-0">
      <p className="font-[Interregular] lg:text-[19px]">{num}</p>
    </div>
    <p className="text-[18px] lg:text-[21px] leading-[150%]">{text}</p>
  </div>
);

export default function Service() {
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
    <div className="2xl:px-[5%] px-8 lg:px-[3%] flex flex-col items-center gap-18 bg-[var(--background)] text-[var(--text)] py-20">
      <p className="text-[40px] sm:text-[60px] md:text-[80px] font-[Serifregular] tracking-wider leading-tight text-center">
        Service & Expertise
      </p>

      <div className="flex flex-col gap-32 lg:gap-40">
        {/* Creativity */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-18 items-center">
          <div className="relative w-full md:w-auto flex justify-center md:block">
            <div className="w-90 md:w-127">
              <Image
                src="/subtract1.svg"
                alt="subtract"
                width={508}
                height={351}
                className="w-full h-auto"
              />
            </div>
            <p className="text-[28px] sm:text-[32px] md:text-[40px] left-2 lg:left-0 absolute sm:top-0 tracking-[0.02em] leading-[140%] font-[Serifregular]">
              Creativity
            </p>
            <div className="hidden lg:block lg:absolute top-0 -translate-x-30 -translate-y-10">
              <Image
                src={darkMode ? "/bulbdark.svg" : "/bulb.svg"}
                alt="icon"
                width={96}
                height={104}
              />
            </div>
          </div>

          <div className="w-full md:w-99 font-[Interregular] flex flex-col gap-3 md:gap-4.5">
            <Item num="1" text="Product design" />
            <Item num="2" text="Photo, video and sound editing" />
            <Item num="3" text="Sales and marketing material development" />
            <Item num="4" text="Graphic design and illustration" />
            <Item num="5" text="Technical and creative copywriting" />
          </div>
        </div>

        {/* Marketing */}
        <div className="lg:hidden flex flex-col md:flex-row gap-10 md:gap-18 items-center">
          <div className="relative w-full md:w-auto flex justify-center md:block">
            <div className="w-90 md:w-127">
              <Image
                src="/subtract2.svg"
                alt="subtract"
                width={508}
                height={351}
                className="w-full h-auto"
              />
            </div>
            <p className="text-[28px] sm:text-[32px] md:text-[40px] left-2 lg:left-0 absolute sm:top-0 tracking-[0.02em] leading-[140%] font-[Serifregular]">
              Marketing
            </p>
            <div className="hidden lg:block lg:absolute top-0 right-0 -translate-y-30 lg:translate-x-25">
              <Image
                src={darkMode ? "/messageclouddark.svg" : "/messagecloud.svg"}
                alt="icon"
                width={126}
                height={105}
              />
            </div>
          </div>

          <div className="w-full md:w-99 font-[Interregular] flex flex-col gap-3 md:gap-4.5">
            <Item num="1" text="Email marketing" />
            <Item num="2" text="Social media management" />
            <Item num="3" text="Content marketing" />
            <Item num="4" text="Search engine optimization (SEO)" />
            <Item num="5" text="Technical and creative copywriting" />
          </div>
        </div>

        {/* Marketing */}
        <div className="hidden lg:flex flex-col md:flex-row gap-10 md:gap-18 items-center">
          <div className="w-full md:w-99 font-[Interregular] flex flex-col gap-3 md:gap-4.5">
            <Item num="1" text="Email marketing" />
            <Item num="2" text="Social media management" />
            <Item num="3" text="Content marketing" />
            <Item num="4" text="Search engine optimization (SEO)" />
            <Item num="5" text="Technical and creative copywriting" />
          </div>

          <div className="relative w-full md:w-auto flex justify-center md:block">
            <div className="w-90 md:w-127">
              <Image
                src="/subtract2.svg"
                alt="subtract"
                width={508}
                height={351}
                className="w-full h-auto"
              />
            </div>
            <p className="text-[28px] sm:text-[32px] md:text-[40px] left-10 lg:left-0 absolute sm:top-0 tracking-[0.02em] leading-[140%] font-[Serifregular]">
              Marketing
            </p>
            <div className="hidden lg:block lg:absolute top-0 right-0 -translate-y-30 lg:translate-x-25">
              <Image
                src={darkMode ? "/messageclouddark.svg" : "/messagecloud.svg"}
                alt="icon"
                width={126}
                height={105}
              />
            </div>
          </div>
        </div>

        {/* Technology */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-18 items-center">
          <div className="relative w-full md:w-auto flex justify-center md:block">
            <div className="w-90 md:w-127">
              <Image
                src="/subtract3.svg"
                alt="subtract"
                width={508}
                height={351}
                className="w-full h-auto"
              />
            </div>
            <p className="text-[28px] sm:text-[32px] md:text-[40px] left-2 lg:left-0 absolute sm:top-0 tracking-[0.02em] leading-[140%] font-[Serifregular]">
              Technology
            </p>
            <div className="hidden lg:block lg:absolute top-0 -translate-x-30 -translate-y-18">
              <Image
                src={
                  darkMode
                    ? "/handholdingphonedark.svg"
                    : "/handholdingphone.svg"
                }
                alt="icon"
                width={96}
                height={104}
              />
            </div>
          </div>

          <div className="w-full md:w-99 font-[Interregular] flex flex-col gap-3 md:gap-4.5">
            <Item num="1" text="CMS (Wordpress, Shopify, Webflow etc)" />
            <Item num="2" text="Web development" />
            <Item num="3" text="Server and DNS support" />
          </div>
        </div>

        {/* AdminOps Mobile */}
        <div className="lg:hidden flex flex-col md:flex-row gap-10 md:gap-18 items-center">
          <div className="relative w-full md:w-auto flex justify-center md:block">
            <div className="w-90 md:w-127">
              <Image
                src="/subtract4.svg"
                alt="subtract"
                width={508}
                height={351}
                className="w-full h-auto"
              />
            </div>
            <p className="text-[28px] sm:text-[32px] md:text-[40px] left-2 lg:left-0 absolute sm:top-0 tracking-[0.02em] leading-[140%] font-[Serifregular]">
              AdminOps
            </p>
            <div className="hidden lg:block lg:absolute top-0 right-0 -translate-y-54 lg:translate-x-25">
              <Image
                src={darkMode ? "/guyinpicdark.svg" : "/guyinpic.svg"}
                alt="icon"
                width={201}
                height={204}
              />
            </div>
          </div>

          <div className="w-full md:w-99 font-[Interregular] flex flex-col gap-3 md:gap-4.5">
            <Item num="1" text="Managing data entry" />
            <Item num="2" text="Organizing and maintaining files" />
            <Item
              num="3"
              text="Personal assistant services to executives or teams"
            />
            <Item
              num="4"
              text="Handling secretarial duties including scheduling and correspondence"
            />
          </div>
        </div>

        {/* AdminOps Desktop */}
        <div className="hidden lg:flex flex-col md:flex-row gap-10 md:gap-18 items-center">
          <div className="w-full md:w-99 font-[Interregular] flex flex-col gap-3 md:gap-4.5">
            <Item num="1" text="Managing data entry" />
            <Item num="2" text="Organizing and maintaining files" />
            <Item
              num="3"
              text="Personal assistant services to executives or teams"
            />
            <Item
              num="4"
              text="Handling secretarial duties including scheduling and correspondence"
            />
          </div>

          <div className="relative w-full md:w-auto flex justify-center md:block">
            <div className="w-90 md:w-127">
              <Image
                src="/subtract4.svg"
                alt="subtract"
                width={508}
                height={351}
                className="w-full h-auto"
              />
            </div>
            <p className="text-[28px] sm:text-[32px] md:text-[40px] left-10 lg:left-0 absolute sm:top-0 tracking-[0.02em] leading-[140%] font-[Serifregular]">
              AdminOps
            </p>
            <div className="hidden lg:block lg:absolute top-0 right-0 -translate-y-54 lg:translate-x-25">
              <Image
                src={darkMode ? "/guyinpicdark.svg" : "/guyinpic.svg"}
                alt="icon"
                width={201}
                height={204}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
