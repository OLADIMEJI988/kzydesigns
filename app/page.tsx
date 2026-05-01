"use client";

import About from "@/components/About";
import ClientReviews from "@/components/ClientReviews";
import Feed from "@/components/Feed";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import Service from "@/components/Service";
import TrustedBusinesses from "@/components/TrustedBusinesses";

export default function Home() {
  return (
    <div>
      <main className="">
        <Navbar />
        <Hero />
        <TrustedBusinesses />

        <Reveal>
          <About />
        </Reveal>

        <Reveal>
          <Service />
        </Reveal>

        <Reveal>
          <ClientReviews />
        </Reveal>

        <Reveal>
          <Feed />
        </Reveal>

        <Footer />
      </main>
    </div>
  );
}
