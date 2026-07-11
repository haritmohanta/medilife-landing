"use client";

import React from "react";
import WhatsAppButton from "./WhatsAppButton";
import { FaBolt } from "react-icons/fa";

export default function CTABanner() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-brand-primary-dark via-brand-primary to-teal-800 text-white overflow-hidden animate-gradient-shift">
      
      {/* Light glow highlights */}
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-white/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-brand-accent/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
        
        {/* Urgency Icon */}
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/10 border border-white/20 mb-2">
          <FaBolt className="text-brand-accent w-6 h-6 animate-pulse" />
        </div>

        {/* Title */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
          Ready to get your medicines in 10 minutes?
        </h2>
        
        {/* Description */}
        <p className="text-lg sm:text-xl text-white/80 max-w-xl mx-auto font-medium">
          No shopping carts, no tedious registrations, no delays. Just WhatsApp us your prescription.
        </p>

        {/* Large WhatsApp CTA */}
        <div className="flex justify-center pt-2">
          <WhatsAppButton size="xl" variant="accent" pulse={true} />
        </div>

        {/* Cities Availability */}
        <p className="text-xs sm:text-sm text-white/60 font-semibold tracking-wider uppercase">
          📍 Available in Delhi NCR, Mumbai, and Bengaluru. More cities coming soon.
        </p>
      </div>
    </section>
  );
}
