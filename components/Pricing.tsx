"use client";

import React, { useState, useRef, useEffect } from "react";
import PricingCard from "./PricingCard";

export default function Pricing() {
  const [activeTab, setActiveTab] = useState<"web" | "brand">("web");

  const containerRef = useRef<HTMLDivElement | null>(null);
  const webRef = useRef<HTMLButtonElement | null>(null);
  const brandRef = useRef<HTMLButtonElement | null>(null);

  const [indicatorStyle, setIndicatorStyle] = useState({
    width: 0,
    left: 0,
  });

  useEffect(() => {
    const activeEl = activeTab === "web" ? webRef.current : brandRef.current;
    const container = containerRef.current;

    if (activeEl && container) {
      const { offsetLeft, offsetWidth } = activeEl;

      setIndicatorStyle({
        left: offsetLeft,
        width: offsetWidth,
      });
    }
  }, [activeTab]);

  return (
    <div className="flex flex-col pt-12 lg:pt-17 pb-30 lg:pb-37.5 items-center text-[#080735] bg-[#F6F7FB]">
      <div className="flex flex-col gap-13 w-full max-w-300 px-4 md:px-0">
        {/* HEADER */}
        <div className="flex flex-col gap-5 items-center text-center">
          <p className="text-[40px] sm:text-[60px] md:text-[80px] font-[Serifregular] tracking-wider leading-tight">
            Pricing & Plans
          </p>
          <p className="font-[Interregular] w-full md:w-88.5 px-4 md:px-0">
            Flexible pricing plans designed to elevate your business and deliver
            real results.
          </p>
        </div>

        {/* TAB SELECTOR */}
        <div className="flex justify-center w-full overflow-x-auto">
          <div
            ref={containerRef}
            className="relative flex bg-[#ECEEF5] p-1 rounded-full"
          >
            <div
              className="absolute top-1 bottom-1 rounded-full bg-[#080735] shadow-sm transition-all duration-300 ease-in-out"
              style={{
                width: indicatorStyle.width,
                left: indicatorStyle.left,
              }}
            />

            <button
              ref={webRef}
              onClick={() => setActiveTab("web")}
              className={`relative z-10 px-6 py-2.5 text-[15px] rounded-full transition-all duration-300 cursor-pointer ${
                activeTab === "web"
                  ? "font-[Interregular] text-white"
                  : "font-[Interlight] text-[#8E90A6]"
              }`}
            >
              Website Development
            </button>

            <button
              ref={brandRef}
              onClick={() => setActiveTab("brand")}
              className={`relative z-10 px-6 py-2.5 text-[15px] rounded-full transition-all duration-300 cursor-pointer ${
                activeTab === "brand"
                  ? "font-[Interregular] text-white"
                  : "font-[Interlight] text-[#8E90A6]"
              }`}
            >
              Brand Design
            </button>
          </div>
        </div>

        {/* TAB CONTENT */}
        <div className="mt-5">
          {activeTab === "web" && (
            <div className="flex flex-col lg:items-center gap-8 lg:gap-15">
              <div className="flex flex-col md:flex-row gap-8 lg:gap-7.5">
                <PricingCard
                  title="Basic Website"
                  subtitle="Perfect plan to get started"
                  price="$259.99"
                  duration="2 weeks"
                  description="This plan includes essential features to get your site up and running."
                  features={[
                    "Up to 5 pages",
                    "Domain name",
                    "Web hosting",
                    "Basic SEO",
                    "Copywriting",
                    "Up to 5 custom email addresses",
                  ]}
                />
                <PricingCard
                  isPopular
                  title="Pro-basic Website"
                  subtitle="Ideal plan for growing professionals."
                  price="$359.99"
                  duration="3 weeks"
                  description="All the essentials, enhanced for a professional, high-performing website."
                  features={[
                    "Up to 10 pages",
                    "Domain name",
                    "Everything in basic website plan",
                    "Live Chat integration",
                    "Blog Page",
                    "Unlimited custom email addresses",
                  ]}
                />
              </div>

              <div className="flex flex-col md:flex-row gap-7.5">
                <PricingCard
                  title="E-commerce Website"
                  subtitle="Everything you need to start selling online."
                  price="$559.99"
                  duration="3 weeks"
                  description="Built for e-commerce, with tools to power your store and drive sales."
                  features={[
                    "Up to 7 pages",
                    "Shopping integration",
                    "Live Chat integration",
                    "Everything in basic website plan",
                    "Shipping payment integration",
                    "Coupon code capability",
                    "Up to 2 payment integrations",
                    "Up to 7 custom email addresses",
                  ]}
                />

                <PricingCard
                  title="Pro E-commerce Website"
                  subtitle="Perfect for brands ready to scale their store."
                  price="$799.99"
                  duration="4 weeks"
                  description="Built for serious growth, with powerful features to drive your store’s success."
                  features={[
                    "Up to 15 pages",
                    "Everything in e-commerce plan",
                    "International and local payment integration",
                    "Currency converter",
                    "Customer sign up / login portal",
                    "Customer wallet integration",
                    "Shipment tracking integration",
                    "Unlimited custom email addresses",
                  ]}
                />
              </div>
            </div>
          )}
          {activeTab === "brand" && (
            <div className="flex flex-col lg:items-center gap-8 lg:gap-15">
              <div className="flex flex-col md:flex-row gap-8 lg:gap-7.5">
                <PricingCard
                  title="Brand Authority"
                  subtitle="Perfect plan to get started"
                  price="$139.99"
                  duration="3-5 days"
                  description="This plan includes essential features to get your brand up and running."
                  features={[
                    "Logo design (2 concepts, 2 revisions)",
                    "Basic brand guidelines",
                    "Business card design",
                    "2 Social media graphics",
                    "Stationery design (Letterhead, I.D Cards, envelopes, etc)",
                    "Brochure/ Flyer (Up to 4 pages)",
                    "Social media graphics (Cover image, Profile picture and up to 3 post graphics)",
                  ]}
                />
                <PricingCard
                  title="Core Identity"
                  subtitle="Ideal plan for growing professionals."
                  price="$199.99"
                  duration="3 weeks"
                  description="All the essentials, enhanced for a professional, high-performing brand."
                  features={[
                    "Logo design (3 concepts, 3 revisions)",
                    "Detailed brand guidelines",
                    "Business card design",
                    "Everything in brand authority plan",
                    "Stationery design (Letterhead, I.D Cards, envelopes, etc)",
                    "Brochure/ Flyer (Up to 4 pages)",
                    "Social media graphics (Cover image, Profile picture and up to 3 post graphics)",
                  ]}
                />
              </div>

              <div className="flex flex-col md:flex-row gap-7.5">
                <PricingCard
                  isPopular
                  title="Business Pulse"
                  subtitle="Everything you need to build a brand that sells."
                  price="$449.99"
                  duration="7-10 days"
                  description="Built for businesses, with tools to power your brand and drive sales."
                  features={[
                    "Logo design (4 concepts, 4 revisions)",
                    "Comprehensive brand guidelines",
                    "Business card design",
                    "Stationery design (Letterhead, I.D Cards, envelopes, etc)",
                    "Brochure / Flyer design (Up to 6 pages)",
                    "Basic website design (Up to 5 pages)",
                    "Social media graphics (Cover image, Profile picture and up to 10 post graphics)",
                    "Email template design (1 template)",
                  ]}
                />

                <PricingCard
                  title="Prestige Standard"
                  subtitle="Elevate your brand to the standard it deserves."
                  price="$599.99"
                  duration="12-15 days"
                  description="Built for serious growth, with powerful features to drive your brand’s success."
                  features={[
                    "Tailored logo design concepts",
                    "Extensive brand guidelines",
                    "Business card design",
                    "Stationery design (Letterhead, I.D Cards, envelopes, etc)",
                    "Pro Basic website design (Up to 10 pages)",
                    "Social media graphics (Cover image, Profile picture, custom post graphics)",
                    "Email template design (2 templates)",
                    "Ongoing suppot and revisions",
                  ]}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
