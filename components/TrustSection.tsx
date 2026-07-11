"use client";

import React from "react";
import { motion, Variants } from "motion/react";
import AnimatedCounter from "./AnimatedCounter";
import { FaUserShield, FaStar, FaQuoteLeft } from "react-icons/fa";

interface Testimonial {
  id: number;
  name: string;
  location: string;
  story: string;
  scenario: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Aarav Mehta",
    location: "Mumbai",
    scenario: "Emergency Fever at 6:00 AM",
    story: "My 2-year-old had a sudden high fever at 6 AM on a Sunday. We had run out of paracetamol syrup. I didn't want to leave my crying child alone. Texted Medilife on WhatsApp, and they delivered it from our trusted neighborhood pharmacy in exactly 9 minutes. Truly a lifesaver!",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya Sharma",
    location: "Delhi NCR",
    scenario: "Elderly Parents' Meds Refill",
    story: "My elderly mother forgot to tell me her daily blood pressure pills were finished. Most online pharmacies take 24-48 hours. I uploaded her prescription to Medilife's WhatsApp and the medicines were at her door in 10 minutes! Extremely convenient and reliable.",
    rating: 5,
  },
  {
    id: 3,
    name: "Rahul Nair",
    location: "Bengaluru",
    scenario: "Office Migraine Attack",
    story: "I had a splitting migraine at work just before an important presentation. I didn't have time to go out or install a new app. Sighed and WhatsApped Medilife. The delivery guy arrived at my office reception in 8 minutes. Simply incredible speed!",
    rating: 5,
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut" as const,
    },
  }),
};

export default function TrustSection() {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-20 border-b border-gray-100">
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-extrabold text-brand-primary tracking-tight mb-2">
              <AnimatedCounter target={5000} duration={2.5} />
            </div>
            <p className="text-lg text-brand-charcoal font-bold">Orders Delivered</p>
            <p className="text-sm text-brand-muted mt-1">Sourced hyperlocally</p>
          </div>
          
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-extrabold text-brand-accent tracking-tight mb-2">
              <AnimatedCounter target={150} duration={2.5} />
            </div>
            <p className="text-lg text-brand-charcoal font-bold">Partner Pharmacies</p>
            <p className="text-sm text-brand-muted mt-1">Licensed & local</p>
          </div>

          <div className="text-center">
            <div className="text-5xl md:text-6xl font-extrabold text-brand-primary-dark tracking-tight mb-2">
              <AnimatedCounter target={10000} duration={2.5} prefix="" />
            </div>
            <p className="text-lg text-brand-charcoal font-bold">Happy Customers</p>
            <p className="text-sm text-brand-muted mt-1">5-star rating average</p>
          </div>
        </div>

        {/* Testimonials Header */}
        <div className="text-center max-w-3xl mx-auto mt-20 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary font-bold text-xs uppercase tracking-wide">
            Real Stories
          </span>
          <h2 className="text-3xl font-extrabold text-brand-charcoal tracking-tight sm:text-4xl mt-3">
            Loved by Thousands in Emergencies
          </h2>
          <p className="mt-4 text-lg text-brand-muted font-medium">
            Hear from our customers who got their health needs resolved when every minute mattered.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.id}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="bg-brand-bg-alt/30 p-8 rounded-3xl border border-brand-primary-light/10 shadow-sm flex flex-col justify-between relative"
            >
              <div className="absolute top-6 right-8 text-brand-primary/10">
                <FaQuoteLeft size={40} />
              </div>

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(test.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Scenario / Urgency Banner */}
                <span className="inline-block text-xs font-extrabold text-brand-accent bg-brand-accent/10 px-3 py-1 rounded-full mb-4">
                  {test.scenario}
                </span>

                {/* Testimonial Story */}
                <p className="text-base text-brand-charcoal/80 font-medium leading-relaxed italic mb-6">
                  "{test.story}"
                </p>
              </div>

              {/* User Profile Info */}
              <div className="border-t border-brand-primary-light/10 pt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-brand-charcoal">{test.name}</h4>
                  <p className="text-xs text-brand-muted font-semibold">{test.location}</p>
                </div>
                <div className="flex items-center gap-1.5 text-brand-primary text-xs font-bold bg-white px-3 py-1 rounded-full shadow-sm border border-brand-primary-light/10">
                  <FaUserShield /> Verified Buyer
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Genuine Medicines trust card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 bg-gradient-to-r from-brand-primary to-brand-primary-dark rounded-3xl p-8 md:p-10 shadow-lg text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10"
        >
          <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
            <div className="p-4 rounded-2xl bg-white/10 text-white shrink-0">
              <FaUserShield size={36} />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold">100% Genuine Medicines Sourced Locally</h3>
              <p className="text-white/80 text-sm md:text-base font-medium mt-1">
                We collect your orders only from licensed, registered retail pharmacies in your neighborhood. Never from unverified warehouses.
              </p>
            </div>
          </div>
          <div className="shrink-0 bg-white/15 px-6 py-2.5 rounded-full border border-white/20 text-sm font-bold tracking-wide uppercase">
            Guaranteed Authenticity
          </div>
        </motion.div>
      </div>
    </section>
  );
}
