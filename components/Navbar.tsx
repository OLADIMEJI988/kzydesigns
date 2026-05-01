"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [pathname, setPathname] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setPathname(window.location.pathname);
  }, []);

  const isHome = pathname === "/";
  const isPortfolio = pathname === "/portfolio";
  const isRates = pathname === "/rates";

  const base =
    "relative text-[16px] cursor-pointer transition-all duration-300";

  const active =
    "border-b-[1.5px] border-[#080735] py-[1.5px] font-[Interregular]";

  const inactive = "font-[Interlight]";

  const underline =
    "relative w-fit border-b border-[#080735] md:border-b-0 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-full after:bg-[#080735] md:after:block after:scale-x-0 after:origin-left after:transition-transform after:duration-300 md:hover:after:scale-x-100";

  return (
    <div className="h-24 flex py-6 items-center justify-between font-[Interregular] 2xl:px-[5%] px-[3%] lg:px-[3%] text-[#080735] bg-[#F6F7FB] relative">
      <Image src="/logo.svg" alt="logo" width={200} height={48} />

      <div className="hidden md:flex gap-10 items-center">
        <Link
          href="/"
          className={`${base} ${isHome ? active : inactive} ${
            !isHome ? underline : ""
          }`}
        >
          HOME
        </Link>

        <Link
          href="/portfolio"
          className={`${base} ${isPortfolio ? active : inactive} ${
            !isPortfolio ? underline : ""
          }`}
        >
          PORTFOLIO
        </Link>

        <Link
          href="/rates"
          className={`${base} ${isRates ? active : inactive} ${
            !isRates ? underline : ""
          }`}
        >
          RATES
        </Link>

        <Link
          href="/contact"
          className="flex font-[Interlight] gap-2.5 rounded-full px-6 py-3.5 text-white bg-[#080735] cursor-pointer transition-all duration-200 ease-out hover:scale-105 active:scale-95"
        >
          CONTACT
          <Image src="/arrowupwhite.svg" alt="arrow" width={20} height={20} />
        </Link>

        <div className="h-12 w-12 rounded-full border border-[#8E90A6] flex items-center justify-center cursor-pointer transition-all duration-200 ease-out hover:scale-105 active:scale-95">
          <Image src="/moon.svg" alt="darkmode" width={30} height={30} />
        </div>
      </div>

      <div
        className="md:hidden flex items-center gap-3"
        onClick={() => setOpen(!open)}
      >
        <div className="h-10 w-10 border border-[#8E90A6] rounded-full flex items-center justify-center text-[20px] transition-all duration-300">
          {open ? "✕" : "☰"}
        </div>
      </div>

      {open && (
        <div className="absolute top-24 left-0 w-full bg-[#F6F7FB] flex flex-col gap-6 p-6 md:hidden border-t border-[#e5e5e5] z-50">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className={`${base} w-fit inline-block ${isHome ? active : "font-[Interlight] active:scale-95 transition"}`}
          >
            HOME
          </Link>

          <Link
            href="/portfolio"
            onClick={() => setOpen(false)}
            className={`${base} w-fit inline-block ${isPortfolio ? active : "font-[Interlight] active:scale-95 transition"}`}
          >
            PORTFOLIO
          </Link>

          <Link
            href="/rates"
            onClick={() => setOpen(false)}
            className={`${base} w-fit inline-block ${isRates ? active : "font-[Interlight] active:scale-95 transition"}`}
          >
            RATES
          </Link>

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#080735] text-white w-fit"
          >
            CONTACT
            <Image src="/arrowupwhite.svg" alt="arrow" width={18} height={18} />
          </Link>
        </div>
      )}
    </div>
  );
}
