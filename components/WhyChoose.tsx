"use client";

import React from "react";
import { motion, Variants } from "motion/react";
import { FaClock, FaHeartbeat, FaTags, FaPhoneAlt } from "react-icons/fa";

interface Card {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconAnimation: any;
}

const cards: Card[] = [
  {
    id: 1,
    title: "10-Minute Delivery",
    description: "Not hours, not days. We source from nearby pharmacies to deliver standard and emergency meds in 10 minutes flat.",
    icon: <FaClock className="text-brand-primary w-8 h-8" />,
    iconAnimation: {
      rotate: [0, 360],
      transition: { duration: 12, repeat: Infinity, ease: "linear" },
    },
  },
  {
    id: 2,
    title: "Trusted Pharmacies",
    description: "We only partner with established, licensed, and verified neighborhood retail pharmacies to guarantee 100% genuine products.",
    icon: <FaHeartbeat className="text-brand-accent w-8 h-8" />,
    iconAnimation: {
      scale: [1, 1.15, 1],
      transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
    },
  },
  {
    id: 3,
    title: "Up to 20% Off",
    description: "Enjoy substantial discounts on prescription drugs and everyday wellness items compared to the Maximum Retail Price (MRP).",
    icon: <FaTags className="text-emerald-500 w-8 h-8" />,
    iconAnimation: {
      y: [0, -6, 0],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
    },
  },
  {
    id: 4,
    title: "No App Needed",
    description: "No storage-heavy apps, complicated forms, or cart checkouts. Just WhatsApp us your list. It is literally that simple.",
    icon: <FaPhoneAlt className="text-indigo-500 w-8 h-8" />,
    iconAnimation: {
      rotate: [0, -10, 10, -10, 0],
      transition: { duration: 2, repeat: Infinity, delay: 0.5, ease: "easeInOut" },
    },
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.85,
    y: 30,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 80,
      damping: 12,
    },
  },
};

export default function WhyChoose() {
  return (
    <section id="why-choose" className="py-24 bg-brand-bg-alt/40 relative overflow-hidden">
      {/* Dynamic graphic backgrounds */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-primary-light/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-accent/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold text-brand-charcoal tracking-tight sm:text-5xl"
          >
            Why Choose Medilife
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-4 text-xl text-brand-muted font-medium"
          >
            We combine local retail trust with instant delivery to rewrite how you buy healthcare.
          </motion.p>
        </div>

        {/* Feature Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {cards.map((card) => (
            <motion.div
              key={card.id}
              variants={cardVariants}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(42, 157, 143, 0.12)" }}
              transition={{ duration: 0.25 }}
              className="bg-white p-8 rounded-3xl border border-brand-primary-light/10 shadow-md flex flex-col justify-between"
            >
              <div>
                {/* Icon Container */}
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-bg-alt border border-brand-primary-light/10 mb-6">
                  <motion.div animate={card.iconAnimation}>
                    {card.icon}
                  </motion.div>
                </div>
                
                {/* Title and Description */}
                <h3 className="text-xl font-bold text-brand-charcoal mb-3">
                  {card.title}
                </h3>
                <p className="text-base text-brand-muted font-medium leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
