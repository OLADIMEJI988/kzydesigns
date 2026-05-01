"use client";
import Image from "next/image";

type FeatureItem = {
  text: string;
  type?: "included" | "excluded";
};

type PricingCardProps = {
  isPopular?: boolean;
  title: string;
  subtitle: string;
  price: string;
  duration: string;
  description: string;
  features: FeatureItem[];
  buttonText?: string;
};

export default function PricingCard({
  isPopular = false,
  title,
  subtitle,
  price,
  duration,
  description,
  features,
  buttonText = "Get Started",
}: PricingCardProps) {
  return (
    <div className="bg-[var(--card)] flex flex-col gap-5 md:gap-7.5 p-5 md:p-8 font-[Interregular] rounded-xl text-[var(--text)] w-full lg:w-137.5">
      {/* HEADER */}
      <div className="flex flex-col gap-2 md:gap-3">
        <div className="w-full flex items-start md:items-center justify-between gap-2">
          <p className="font-[Intersemibold] text-[22px] md:text-[32px] leading-tight">
            {title}
          </p>

          {isPopular && (
            <div className="px-3 py-0.5 md:px-4 md:py-1 text-[12px] md:text-[14px] font-[Intermedium] bg-[var(--text)] rounded-full text-[var(--background)] whitespace-nowrap">
              Popular
            </div>
          )}
        </div>

        <p className="text-[#6B7280] text-[14px] md:text-[16px]">{subtitle}</p>
      </div>

      {/* PRICE */}
      <div className="flex gap-2 items-center">
        <p className="text-[28px] md:text-[40px] font-[Intersemibold]">
          {price}
        </p>
        <p className="text-[14px] md:text-[18px] text-[#6B7280]">{duration}</p>
      </div>

      {/* DESCRIPTION */}
      <p className="text-[14px] md:text-[16px] leading-[150%]">{description}</p>

      {/* FEATURES */}
      <div className="flex flex-col gap-4 md:gap-6">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-2.5 md:gap-3">
            {feature.type === "excluded" ? (
              <Image
                src="/closeimg.svg"
                alt="not included"
                width={20}
                height={20}
                className="mt-1 md:mt-0"
              />
            ) : (
              <Image
                src="/greentick.svg"
                alt="included"
                width={20}
                height={20}
                className="mt-1 md:mt-0"
              />
            )}

            <p
              className={`font-[Intermedium] text-[15px] md:text-[19px] leading-[140%] ${
                feature.type === "excluded"
                  ? "text-[#6B7280]"
                  : "text-[var(--text)]"
              }`}
            >
              {feature.text}
            </p>
          </div>
        ))}
      </div>

      {/* BUTTON */}
      <div className="mt-auto w-full flex items-center bg-[var(--text)] py-3 md:py-3.5 text-[var(--background)] justify-center rounded-full cursor-pointer transition-all duration-200 ease-out hover:scale-105 active:scale-95">
        <p className="font-[Intermedium] text-[14px] md:text-[16px]">
          {buttonText}
        </p>
      </div>
    </div>
  );
}
