"use client";

import React from "react";
import { motion, Variants } from "motion/react";
import { FaFileMedical, FaStore, FaRunning } from "react-icons/fa";

interface Step {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const steps: Step[] = [
  {
    id: 1,
    title: "1. Share Prescription / List",
    description:
      "Send a photo of your prescription or simply type your medicine list on WhatsApp. Our team is online and ready.",
    icon: <FaFileMedical className="text-brand-primary w-8 h-8 md:w-10 md:h-10" />,
  },
  {
    id: 2,
    title: "2. We Match & Verify",
    description:
      "We instantly match your order and check availability with our network of trusted, licensed local pharmacies near you.",
    icon: <FaStore className="text-brand-accent w-8 h-8 md:w-10 md:h-10" />,
  },
  {
    id: 3,
    title: "3. Delivery in 10 Mins",
    description:
      "A professional delivery partner picks up your medicines and delivers them straight to your door in minutes.",
    icon: <FaRunning className="text-emerald-500 w-8 h-8 md:w-10 md:h-10" />,
  },
];

// Desktop/tablet: parent container fires, stagger pulls children in L→R
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.22,
    },
  },
};

const desktopCardVariants: Variants = {
  hidden: { opacity: 0, x: -90, y: 20 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 85,
      damping: 14,
    },
  },
};

// Mobile: each card has its own scroll trigger
const mobileCardVariants: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 85,
      damping: 14,
    },
  },
};

const CARD_CLASS =
  "relative flex flex-col items-center md:items-start text-center md:text-left bg-gradient-to-br from-white to-brand-bg-alt/20 p-8 rounded-3xl border border-brand-primary-light/10 shadow-lg";

function StepCardContent({ step, index, total }: { step: Step; index: number; total: number }) {
  return (
    <>
      {/* Connector line between cards — desktop only, fixed to match grid gap */}
      {index < total - 1 && (
        <div className="hidden md:block absolute top-1/2 left-full w-12 lg:w-16 h-[2px] border-t-2 border-dashed border-brand-primary-light/40 z-0 -translate-y-1/2" />
      )}

      {/* Icon */}
      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-md border border-gray-50 mb-6 z-10">
        {step.icon}
      </div>

      {/* Text */}
      <h3 className="text-xl md:text-2xl font-bold text-brand-charcoal mb-4 z-10">
        {step.title}
      </h3>
      <p className="text-base text-brand-muted font-medium leading-relaxed z-10">
        {step.description}
      </p>
    </>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-1/4 left-[10%] w-96 h-96 bg-brand-primary-light/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-[10%] w-96 h-96 bg-brand-accent/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold text-brand-charcoal tracking-tight sm:text-5xl"
          >
            How It Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-4 text-xl text-brand-muted font-medium"
          >
            Three simple steps to get your medicines in under 10 minutes, without any app download.
          </motion.p>
        </div>

        {/*
          DESKTOP / TABLET (md+):
          Container whileInView fires once → staggerChildren cascades cards L→R
        */}
        <motion.div
          className="hidden md:grid md:grid-cols-3 md:gap-12 lg:gap-16 mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              variants={desktopCardVariants}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(42,157,143,0.12)", transition: { duration: 0.25 } }}
              className={CARD_CLASS}
            >
              <StepCardContent step={step} index={index} total={steps.length} />
            </motion.div>
          ))}
        </motion.div>

        {/*
          MOBILE (<md):
          Each card has its own whileInView — appears individually as you scroll down
        */}
        <div className="md:hidden space-y-8 mt-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              variants={mobileCardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={CARD_CLASS}
            >
              <StepCardContent step={step} index={index} total={steps.length} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
