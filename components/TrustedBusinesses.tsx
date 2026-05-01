"use client";
import Image from "next/image";

export default function TrustedBusinesses() {
  return (
    <div className="relative pt-3 lg:pt-10 pb-22 lg:pb-27.5 w-full flex flex-col items-center gap-10.5 overflow-hidden text-[var(--text)] bg-[var(--background)]">

      <div>
        <p className="font-[Interregular]">Trusted by forward thinking businesses</p>
      </div>

      <div className="relative w-full overflow-hidden">

        {/* Left Fade */}
        <div className="absolute left-0 top-0 h-full w-28 z-20 pointer-events-none bg-linear-to-r from-[var(--background)] to-transparent" />

        {/* Right Fade */}
        <div className="absolute right-0 top-0 h-full w-28 z-20 pointer-events-none bg-linear-to-l from-[var(--background)] to-transparent" />

        <div className="flex gap-16 w-max animate-logos">
        
          <Image src="/business1.svg" alt="businesslogo" width={58} height={61} />
          <Image src="/business2.svg" alt="businesslogo" width={61} height={61} />
          <Image src="/business3.svg" alt="businesslogo" width={180} height={61} />
          <Image src="/business4.svg" alt="businesslogo" width={62} height={61} />
          <Image src="/business5.svg" alt="businesslogo" width={118} height={61} />
          <Image src="/business6.svg" alt="businesslogo" width={139} height={61} />
          <Image src="/business7.svg" alt="businesslogo" width={255} height={61} />
          <Image src="/business8.svg" alt="businesslogo" width={100} height={61} />

          {/* Duplicate set */}
          <Image src="/business1.svg" alt="businesslogo" width={58} height={61} />
          <Image src="/business2.svg" alt="businesslogo" width={61} height={61} />
          <Image src="/business3.svg" alt="businesslogo" width={180} height={61} />
          <Image src="/business4.svg" alt="businesslogo" width={62} height={61} />
          <Image src="/business5.svg" alt="businesslogo" width={118} height={61} />
          <Image src="/business6.svg" alt="businesslogo" width={139} height={61} />
          <Image src="/business7.svg" alt="businesslogo" width={255} height={61} />
          <Image src="/business8.svg" alt="businesslogo" width={100} height={61} />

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

        .animate-logos {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}