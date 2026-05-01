"use client";
import BrandDesign from "@/components/BrandDesign";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WebDevelopment from "@/components/WebDevelopment";
import Reveal from "@/components/Reveal";
import Image from "next/image";

export default function Portfolio() {
  return (
    <div>
      <div className="h-24">
        <Navbar />
      </div>

      <div className="relative h-[calc(100vh-96px)] w-full overflow-hidden">
        <Image
          src="/mainimg.svg"
          alt="salaudeenshot"
          fill
          className="object-cover z-0"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/75 z-10" />

        <div className="absolute z-20 left-10 top-10 max-w-75.5 text-white font-[Serifregular] tracking-wider">
          <p className="text-[49px]">I Create; Therefore, I am</p>
        </div>

        <div
          className="
            absolute z-20 
            bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm
            md:right-10 md:left-auto md:translate-x-0 md:bottom-10 md:max-w-88.25
            bg-white/7 backdrop-blur-md text-white py-12.5 px-8.75 font-[Interregular]
          "
        >
          <p>
            I’m Salaudeen, founder of KZY Designs & Tech Hub, a studio building
            digital products and shaping brand identities. I’m also growing
            HUFF.CO™ and co-founded Pushndeliver™, a logistics startup. At KZY,
            we believe every brand should have a clear voice and purpose.
          </p>
        </div>
      </div>

      <Reveal>
        <WebDevelopment />
      </Reveal>

      <Reveal>
        <BrandDesign />
      </Reveal>

      <Footer />
    </div>
  );
}
