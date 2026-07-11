"use client";

import React, { useEffect } from "react";
import { motion, useAnimate, stagger } from "motion/react";
import WhatsAppButton from "./WhatsAppButton";
import Link from "next/link";
import { FaClock, FaPercent, FaShieldAlt } from "react-icons/fa";

export default function Hero() {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    const runAnimation = async () => {
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

      if (isMobile) {
        // 1. Pill rolls in from left to center (same feel as desktop)
        await animate(
          "#mobile-medicine-pill",
          { opacity: [0, 1], x: [-220, 0], rotate: [-360, 0] },
          { duration: 1.0, ease: "easeOut" }
        );

        // 2. Scooter drives in from left and stops where the pill is
        await animate(
          "#mobile-scooter-driver",
          { x: [-280, 0], opacity: [0, 1] },
          { duration: 0.9, ease: "easeInOut" }
        );

        // 3. Pill shrinks into the scooter (pickup effect)
        await animate(
          "#mobile-medicine-pill",
          { scale: [1, 0], opacity: [1, 0], y: [0, -10] },
          { duration: 0.35, ease: "easeIn" }
        );

        // 4. Scooter gently floats in place (stays on screen unlike desktop)
        animate(
          "#mobile-scooter-driver",
          { y: [0, -6, 0] },
          { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
        );

        // 5. Hero text fades in with slide-up
        await animate(
          ".hero-text",
          { opacity: [0, 1], y: [20, 0] },
          { duration: 0.6, delay: stagger(0.1) }
        );

        // 6. Value badges bounce in
        animate(
          ".value-badge",
          { opacity: [0, 1], scale: [0.9, 1.05, 1] },
          { duration: 0.4, delay: stagger(0.08) }
        );
      } else {
        // 1. Medicine pill rolls in from center towards the right
        // It starts slightly to the left, rolls right and stops
        await animate(
          "#medicine-pill",
          { x: [-150, 100], rotate: [-180, 360], opacity: [0, 1] },
          { duration: 1.2, ease: "easeOut" }
        );

        // 2. Scooter drives in from left to the pill position
        await animate(
          "#scooter-driver",
          { x: [-600, 10], opacity: [0, 1] },
          { duration: 1.0, ease: "easeInOut" }
        );

        // 3. Pill shrinks and merges into the scooter cargo box (pickup effect)
        animate(
          "#medicine-pill",
          { scale: 0, opacity: 0, y: [0, -10] },
          { duration: 0.3, ease: "easeIn" }
        );

        // 4. Scooter drives off-screen right
        await animate(
          "#scooter-driver",
          { x: [10, 800] },
          { duration: 0.7, ease: "easeIn" }
        );

        // 5. Hero text content fades in with stagger
        await animate(
          ".hero-text",
          { opacity: [0, 1], y: [40, 0] },
          { duration: 0.6, delay: stagger(0.15) }
        );

        // 6. Badges slide up and bounce
        await animate(
          ".value-badge",
          { opacity: [0, 1], y: [20, 0] },
          { duration: 0.4, delay: stagger(0.1) }
        );
      }
    };

    runAnimation();
  }, [animate]);

  return (
    <section
      ref={scope}
      className="relative min-h-screen md:h-screen lg:h-auto lg:min-h-screen flex flex-col justify-between overflow-hidden bg-gradient-to-b from-brand-bg-alt/70 to-white"
    >
      {/* Header / Navigation Bar */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
        <Link href="/">
          <img src="/logo.svg" alt="Medilife Logo" className="h-12 w-auto cursor-pointer" />
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-semibold text-brand-charcoal/80">
          <a href="#how-it-works" className="hover:text-brand-primary transition-colors">How It Works</a>
          <a href="#why-choose" className="hover:text-brand-primary transition-colors">Why Choose Us</a>
          <a href="#testimonials" className="hover:text-brand-primary transition-colors">Testimonials</a>
        </nav>

        <div>
          <WhatsAppButton size="sm" pulse={false} />
        </div>
      </header>

      {/* Main Hero Container */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center relative z-10 -mt-10">
        
        {/* Entrance Animation Elements (Hidden on mobile) */}
        <div className="absolute inset-0 pointer-events-none hidden md:flex items-center justify-center overflow-hidden">
          {/* Medicine Pill */}
          <motion.div
            id="medicine-pill"
            className="absolute z-10"
            initial={{ opacity: 0, x: -150, rotate: -180 }}
          >
            <img src="/medicine-pill.svg" alt="Medicine Capsule" className="w-[80px] h-[32px]" />
          </motion.div>

          {/* Scooter Delivery Driver */}
          <motion.div
            id="scooter-driver"
            className="absolute"
            initial={{ opacity: 0, x: -600 }}
          >
            <img src="/scooter-driver.svg" alt="Scooter Delivery" className="w-[120px] h-[96px]" />
          </motion.div>
        </div>

        {/* Hero Content */}
        <div className="max-w-4xl mx-auto space-y-6 md:space-y-8 py-4">
          {/* Mobile Animation (Visible on mobile, hidden on desktop) */}
          <div className="md:hidden relative w-full h-24 mb-2">
            {/* Medicine Pill — starts off-screen left, rolls to center */}
            <motion.div
              id="mobile-medicine-pill"
              className="absolute"
              style={{ top: "50%", left: "50%", marginTop: "-16px", marginLeft: "-40px" }}
              initial={{ opacity: 0, x: -220, rotate: -360 }}
            >
              <img src="/medicine-pill.svg" alt="Medicine Capsule" className="w-[80px] h-[32px] drop-shadow-md" />
            </motion.div>

            {/* Scooter — drives in, stops where pill was, stays visible */}
            <motion.div
              id="mobile-scooter-driver"
              className="absolute"
              style={{ top: "50%", left: "50%", marginTop: "-36px", marginLeft: "-45px" }}
              initial={{ opacity: 0, x: -280 }}
            >
              <img src="/scooter-driver.svg" alt="Scooter Delivery" className="w-[90px] h-[72px]" />
            </motion.div>
          </div>

          {/* Badges / Values */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 md:gap-4 px-2">
            <span className="value-badge opacity-0 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary font-bold text-xs md:text-sm tracking-wide uppercase border border-brand-primary/20">
              <FaClock className="animate-spin-slow" /> 10-Min Delivery
            </span>
            <span className="value-badge opacity-0 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent font-bold text-xs md:text-sm tracking-wide uppercase border border-brand-accent/20">
              <FaPercent /> Up to 20% Off
            </span>
            <span className="value-badge opacity-0 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 font-bold text-xs md:text-sm tracking-wide uppercase border border-emerald-500/20">
              <FaShieldAlt /> 100% Genuine Meds
            </span>
          </div>

          {/* Headline */}
          <motion.h1
            className="hero-text text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1] font-sans"
            initial={{ opacity: 0, y: 30 }}
          >
            Your Medicines, Delivered in <span className="text-brand-primary relative inline-block">10 Minutes</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="hero-text text-lg sm:text-xl md:text-2xl text-brand-muted max-w-2xl mx-auto font-medium"
            initial={{ opacity: 0, y: 30 }}
          >
            From trusted local pharmacies straight to your doorstep. No waiting, no hassle.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            className="hero-text flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            initial={{ opacity: 0, y: 30 }}
          >
            <WhatsAppButton size="lg" pulse={true} />
          </motion.div>

          {/* Sub-CTA text */}
          <motion.p
            className="hero-text text-xs sm:text-sm text-brand-muted font-semibold"
            initial={{ opacity: 0, y: 20 }}
          >
            ⚡ No app download needed. Order via WhatsApp in seconds.
          </motion.p>
        </div>
      </div>

      {/* Decorative Wave/Bottom border */}
      <div className="w-full pointer-events-none relative z-10">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto text-white fill-current"
        >
          <path d="M0,32L120,42.7C240,53,480,75,720,74.7C960,75,1200,53,1320,42.7L1440,32L1440,80L1320,80C1200,80,960,80,720,80C480,80,240,80,120,80L0,80Z" />
        </svg>
      </div>
    </section>
  );
}
