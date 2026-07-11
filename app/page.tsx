"use client";

import React from "react";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import WhyChoose from "@/components/WhyChoose";
import TrustSection from "@/components/TrustSection";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="relative flex flex-col min-h-screen">
      <Hero />
      <HowItWorks />
      <WhyChoose />
      <TrustSection />
      <CTABanner />
      <Footer />

      {/* Sticky WhatsApp button on mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <WhatsAppButton size="md" variant="accent" pulse={true} />
      </div>
    </main>
  );
}
