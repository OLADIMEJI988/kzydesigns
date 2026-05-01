"use client";

import WebsiteComp from "./WebsiteComp";

export default function WebDevelopment() {
  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 flex flex-col items-center gap-12 sm:gap-18 bg-[var(--background)] text-[var(--text)]">
      <div className="flex flex-col gap-4 sm:gap-5 items-center text-center">
        <p className="text-[40px] sm:text-[60px] md:text-[80px] font-[Serifregular] tracking-wider leading-tight">
          Website Development
        </p>
        <p className="font-[Interregular] w-full sm:w-[80%] md:w-123.5 text-[14px] sm:text-[16px]">
          Custom, high-performance websites built to elevate your brand and
          drive real results, with seamless user experience.
        </p>
      </div>

      <div className="flex flex-col gap-16 sm:gap-24 md:gap-30">
        <WebsiteComp
          image="/websiteimg1.svg"
          title="Sabon Salo"
          description="Sabon Salo is a growing fashion styling platform dedicated to showcasing luxury fashion through the lens of modesty."
        />

        <WebsiteComp
          image="/websiteimg2.svg"
          title="Chacha Kaftans"
          description="Chacha Kaftans&Co is a luxury fashion brand offering elegant, high-quality kaftans with timeless, stylish, and sophisticated designs."
          reverse
        />

        <WebsiteComp
          image="/websiteimg3.svg"
          title="Toke Makinwa Beauty"
          description="At Toke Makinwa Beauty, they curate a collection that redefines beauty standards. Each product is a masterpiece, meticulously designed to enhance your natural allure."
        />

        <WebsiteComp
          image="/websiteimg4.svg"
          title="Minmundo Interiors"
          description="At Mimundo Interiors, based in Ghana, we are passionate about crafting spaces that reflect your distinctive style and personality. "
          reverse
        />

        <WebsiteComp
          image="/websiteimg5.svg"
          title="Grandad NG"
          description="A Nigerian brand of men’s underwear, redefining comfort with quality craftsmanship, everyday ease, and modern style."
        />

        <WebsiteComp
          image="/websiteimg6.svg"
          title="Toke Makinwa Beauty"
          description="At Toke Makinwa Beauty, they curate a collection that redefines beauty standards. Each product is a masterpiece, meticulously designed to enhance your natural allure. "
          reverse
        />

        <WebsiteComp
          image="/websiteimg7.svg"
          title="Crismyla World"
          description="A brand passionate about empowering businesses and individuals with luxury, premium-quality beauty equipment, beauty supplies, skincare products, fragrances and business solution."
        />

        <WebsiteComp
          image="/websiteimg8.svg"
          title="Summer like no other"
          description="A community of vibrant African youths, empowering them with opportunities, knowledge, and connections to drive innovation and positive change across the continent."
          reverse
        />

        <WebsiteComp
          image="/websiteimg9.svg"
          title="Push'N'Deliver"
          description="A visionary startup that has come to redefine the landscape of modern logistics, leveraging cutting-edge technology to deliver faster, smarter, and more reliable solutions across the supply chain."
        />

        <WebsiteComp
          image="/websiteimg10.svg"
          title="H&M Foundation"
          description="At the Honey and Manny Foundation, we empower individuals to reach their potential by providing the support and guidance needed to overcome barriers and advance their careers."
          reverse
        />

        <WebsiteComp
          image="/websiteimg11.svg"
          title="Professional Agency"
          description="Experience premium cleaning and care solutions with unparalleled expertise and integrity across Liberia. Elevate your environment today."
        />

        <WebsiteComp
          image="/websiteimg12.svg"
          title="Proyecto Tech Ltd"
          description="Proyecto Technologies Limited ( PTL) is a leading player in the Construction, Project Management and Engineering Sector within West Africa."
          reverse
        />
      </div>
    </div>
  );
}
