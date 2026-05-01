"use client";

import React, { useState, useRef, useEffect } from "react";
import PricingCard from "./PricingCard";

export default function Pricing() {
  const [activeTab, setActiveTab] = useState<"web" | "brand" | "app">("web");

  const containerRef = useRef<HTMLDivElement | null>(null);
  const webRef = useRef<HTMLButtonElement | null>(null);
  const brandRef = useRef<HTMLButtonElement | null>(null);
  const appRef = useRef<HTMLButtonElement | null>(null);

  const [indicatorStyle, setIndicatorStyle] = useState({
    width: 0,
    left: 0,
  });

  useEffect(() => {
    const activeEl =
      activeTab === "web"
        ? webRef.current
        : activeTab === "brand"
          ? brandRef.current
          : appRef.current;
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
    <div className="flex flex-col pt-12 lg:pt-17 pb-30 lg:pb-37.5 items-center text-[var(--text)] bg-[var(--background)]">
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
            className="relative flex bg-[var(--card)] p-1 rounded-full"
          >
            <div
              className="absolute top-1 bottom-1 rounded-full bg-[var(--text)] shadow-sm transition-all duration-300 ease-in-out"
              style={{
                width: indicatorStyle.width,
                left: indicatorStyle.left,
              }}
            />

            <button
              ref={webRef}
              onClick={() => setActiveTab("web")}
              className={`relative z-10 px-3 lg:px-6 py-2.5 text-[12px] lg:text-[15px] rounded-full transition-all duration-300 cursor-pointer ${
                activeTab === "web"
                  ? "font-[Interregular] text-[var(--background)]"
                  : "font-[Interlight] text-[#8E90A6]"
              }`}
            >
              Website Development
            </button>

            <button
              ref={brandRef}
              onClick={() => setActiveTab("brand")}
              className={`relative z-10 px-3 lg:px-6 py-2.5 text-[12px] lg:text-[15px] rounded-full transition-all duration-300 cursor-pointer ${
                activeTab === "brand"
                  ? "font-[Interregular] text-[var(--background)]"
                  : "font-[Interlight] text-[#8E90A6]"
              }`}
            >
              Brand Design
            </button>

            <button
              ref={appRef}
              onClick={() => setActiveTab("app")}
              className={`relative z-10 px-3 lg:px-6 py-2.5 text-[12px] lg:text-[15px] rounded-full transition-all duration-300 cursor-pointer ${
                activeTab === "app"
                  ? "font-[Interregular] text-[var(--background)]"
                  : "font-[Interlight] text-[#8E90A6]"
              }`}
            >
              App Development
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
                    { text: "Up to 5 pages", type: "included" },
                    { text: "Domain name", type: "included" },
                    { text: "Web hosting", type: "included" },
                    { text: "Basic SEO", type: "included" },
                    { text: "Copywriting", type: "included" },
                    {
                      text: "Up to 5 custom email addresses",
                      type: "included",
                    },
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
                    { text: "Up to 10 pages", type: "included" },
                    { text: "Domain name", type: "included" },
                    {
                      text: "Everything in basic website plan",
                      type: "included",
                    },
                    { text: "Live Chat integration", type: "included" },
                    { text: "Blog Page", type: "included" },
                    {
                      text: "Unlimited custom email addresses",
                      type: "included",
                    },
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
                    { text: "Up to 7 pages", type: "included" },
                    { text: "Shopping integration", type: "included" },
                    { text: "Live Chat integration", type: "included" },
                    {
                      text: "Everything in basic website plan",
                      type: "included",
                    },
                    { text: "Shipping payment integration", type: "included" },
                    { text: "Coupon code capability", type: "included" },
                    { text: "Up to 2 payment integrations", type: "included" },
                    {
                      text: "Up to 7 custom email addresses",
                      type: "included",
                    },
                  ]}
                />

                <PricingCard
                  title="Pro E-commerce Website"
                  subtitle="Perfect for brands ready to scale their store."
                  price="$799.99"
                  duration="4 weeks"
                  description="Built for serious growth, with powerful features to drive your store’s success."
                  features={[
                    { text: "Up to 15 pages", type: "included" },
                    { text: "Everything in e-commerce plan", type: "included" },
                    {
                      text: "International and local payment integration",
                      type: "included",
                    },
                    { text: "Currency converter", type: "included" },
                    {
                      text: "Customer sign up / login portal",
                      type: "included",
                    },
                    { text: "Customer wallet integration", type: "included" },
                    { text: "Shipment tracking integration", type: "included" },
                    {
                      text: "Unlimited custom email addresses",
                      type: "included",
                    },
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
                    {
                      text: "Logo design (2 concepts, 2 revisions)",
                      type: "included",
                    },
                    { text: "Basic brand guidelines", type: "included" },
                    { text: "Business card design", type: "included" },
                    { text: "2 Social media graphics", type: "included" },
                    {
                      text: "Stationery design (Letterhead, I.D Cards, envelopes, etc)",
                      type: "excluded",
                    },
                    {
                      text: "Brochure/ Flyer (Up to 4 pages)",
                      type: "excluded",
                    },
                    {
                      text: "Social media graphics (Cover image, Profile picture and up to 3 post graphics)",
                      type: "excluded",
                    },
                  ]}
                />
                <PricingCard
                  title="Core Identity"
                  subtitle="Ideal plan for growing professionals."
                  price="$199.99"
                  duration="3 weeks"
                  description="All the essentials, enhanced for a professional, high-performing brand."
                  features={[
                    {
                      text: "Logo design (3 concepts, 3 revisions)",
                      type: "included",
                    },
                    { text: "Detailed brand guidelines", type: "included" },
                    { text: "Business card design", type: "included" },
                    {
                      text: "Everything in brand authority plan",
                      type: "included",
                    },
                    {
                      text: "Stationery design (Letterhead, I.D Cards, envelopes, etc)",
                      type: "included",
                    },
                    {
                      text: "Brochure/ Flyer (Up to 4 pages)",
                      type: "included",
                    },
                    {
                      text: "Social media graphics (Cover image, Profile picture and up to 3 post graphics)",
                      type: "included",
                    },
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
                    {
                      text: "Logo design (4 concepts, 4 revisions)",
                      type: "included",
                    },
                    {
                      text: "Comprehensive brand guidelines",
                      type: "included",
                    },
                    { text: "Business card design", type: "included" },
                    {
                      text: "Stationery design (Letterhead, I.D Cards, envelopes, etc)",
                      type: "included",
                    },
                    {
                      text: "Brochure / Flyer design (Up to 6 pages)",
                      type: "included",
                    },
                    {
                      text: "Basic website design (Up to 5 pages)",
                      type: "included",
                    },
                    {
                      text: "Social media graphics (Cover image, Profile picture and up to 10 post graphics)",
                      type: "included",
                    },
                    {
                      text: "Email template design (1 template)",
                      type: "included",
                    },
                  ]}
                />

                <PricingCard
                  title="Prestige Standard"
                  subtitle="Elevate your brand to the standard it deserves."
                  price="$599.99"
                  duration="12-15 days"
                  description="Built for serious growth, with powerful features to drive your brand’s success."
                  features={[
                    { text: "Tailored logo design concepts", type: "included" },
                    { text: "Extensive brand guidelines", type: "included" },
                    { text: "Business card design", type: "included" },
                    {
                      text: "Stationery design (Letterhead, I.D Cards, envelopes, etc)",
                      type: "included",
                    },
                    {
                      text: "Pro Basic website design (Up to 10 pages)",
                      type: "included",
                    },
                    {
                      text: "Social media graphics (Cover image, Profile picture, custom post graphics)",
                      type: "included",
                    },
                    {
                      text: "Email template design (2 templates)",
                      type: "included",
                    },
                    { text: "Ongoing suppot and revisions", type: "included" },
                  ]}
                />
              </div>
            </div>
          )}
          {activeTab === "app" && (
            <div className="flex flex-col lg:items-center gap-8 lg:gap-15">
              <div className="flex flex-col md:flex-row gap-8 lg:gap-7.5">
                <PricingCard
                  title="Starter App"
                  subtitle="Perfect plan to get started"
                  price="$2,499.99"
                  duration="3-4 weeks"
                  description="Everything you need to launch your first mobile presence."
                  features={[
                    {
                      text: "Up to 5 screens",
                      type: "included",
                    },
                    {
                      text: "Ios or Android (single platform)",
                      type: "included",
                    },
                    { text: "Basic UI/UX design", type: "included" },
                    {
                      text: "User authentication (login/sign up)",
                      type: "included",
                    },
                    {
                      text: "Push notifications",
                      type: "included",
                    },
                    {
                      text: "Contact / inquiry form",
                      type: "included",
                    },
                    {
                      text: "App Store or Google Play submission",
                      type: "included",
                    },
                  ]}
                />
                <PricingCard
                  title="Pro App"
                  subtitle="Ideal plan for growing professionals."
                  price="$5,999.99"
                  duration="4-5 weeks"
                  description="A polished, cross-platform app built for performance and engagement."
                  features={[
                    {
                      text: "Up to 10 screens",
                      type: "included",
                    },
                    { text: "Ios and Android (cross-platform)" },
                    { text: "Business card design", type: "included" },
                    {
                      text: "Custom UI/UX design",
                      type: "included",
                    },
                    {
                      text: "Social media login integration",
                      type: "included",
                    },
                    {
                      text: "In-app notifications & messaging",
                      type: "included",
                    },
                    {
                      text: "Admin panel (basic) & Analytics dashboard integration",
                      type: "included",
                    },
                  ]}
                />
              </div>

              <div className="flex flex-col md:flex-row gap-7.5">
                <PricingCard
                  isPopular
                  title="E-Commerce App"
                  subtitle="Everything you need to start selling on mobile devices."
                  price="$9999.99"
                  duration="5-6 weeks"
                  description="Built for mobile commerce, with tools to power your store and drive sales."
                  features={[
                    {
                      text: "Up to 10 screens",
                      type: "included",
                    },
                    {
                      text: "Ios and Android (cross-platform)",
                      type: "included",
                    },
                    { text: "Everything in Pro App plan", type: "included" },
                    {
                      text: "Custom UI/UX design",
                      type: "included",
                    },
                    {
                      text: "Product catalog & search",
                      type: "included",
                    },
                    {
                      text: "Shopping cart & wishlist",
                      type: "included",
                    },
                    {
                      text: "Up to 2 payment gateway integrations",
                      type: "included",
                    },
                    {
                      text: "Order tracking",
                      type: "included",
                    },
                    {
                      text: "Coupon & promo code support",
                      type: "included",
                    },
                    {
                      text: "Basic inventory management",
                      type: "included",
                    },
                  ]}
                />

                <PricingCard
                  title="Pro E-commerce App"
                  subtitle="Built with powerful features to scale your business."
                  price="$14,999.99"
                  duration="7-8 weeks"
                  description="A full-featured mobile commerce solution for brands ready to dominate."
                  features={[
                    { text: "Up to 20 screens", type: "included" },
                    {
                      text: "Ios and Android (cross-platform)",
                      type: "included",
                    },
                    {
                      text: "Everything in E-commerce and Pro App plan",
                      type: "included",
                    },
                    {
                      text: "Adavanced admin dashboard",
                      type: "included",
                    },
                    {
                      text: "Real-time order & inventory management",
                      type: "included",
                    },
                    {
                      text: "Multi-currency & shipping integration",
                      type: "included",
                    },
                    {
                      text: "Live chat support integration",
                      type: "included",
                    },
                    {
                      text: "performance optimization & QA testing",
                      type: "included",
                    },
                    { text: "30-day post-launch support", type: "included" },
                  ]}
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-5">
          <span className="lg:text-[20px] font-[Intersemibold]">Note:</span>
          <p className="lg:text-[20px] font-[Interregular]">
            Our pricing is designed to give you a clear starting point,
            but every project is unique. Final costs may be adjusted to reflect
            any custom features, additional pages, or specific requirements you
            need. We’ll always walk you through your personalized quote before
            anything begins.
          </p>
        </div>
      </div>
    </div>
  );
}
