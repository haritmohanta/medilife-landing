"use client";

import React from "react";
import { motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppLink } from "@/lib/constants";

interface WhatsAppButtonProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "primary" | "secondary" | "accent";
  pulse?: boolean;
}

export default function WhatsAppButton({
  className = "",
  size = "md",
  variant = "primary",
  pulse = true,
}: WhatsAppButtonProps) {
  const link = getWhatsAppLink();

  // Size configurations
  const sizeClasses = {
    sm: "px-4 py-2 text-sm gap-1.5 rounded-full",
    md: "px-6 py-3 text-base gap-2 rounded-full",
    lg: "px-8 py-4 text-lg gap-2.5 rounded-full",
    xl: "px-10 py-5 text-xl gap-3 rounded-full",
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
    xl: 28,
  };

  // Color variant configurations
  const variantClasses = {
    primary: "bg-brand-whatsapp text-white hover:bg-[#20ba5a] shadow-md shadow-brand-whatsapp/20",
    secondary: "bg-brand-primary text-white hover:bg-brand-primary-dark shadow-md shadow-brand-primary/20",
    accent: "bg-brand-accent text-white hover:bg-brand-accent-dark shadow-md shadow-brand-accent/20",
  };

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center font-bold tracking-wide transition-colors cursor-pointer outline-none select-none ${
        variantClasses[variant]
      } ${sizeClasses[size]} ${pulse ? "animate-pulse-glow" : ""} ${className}`}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.98 }}
      aria-label="Order medicines on WhatsApp"
    >
      <FaWhatsapp size={iconSizes[size]} className="shrink-0" />
      <span>Order on WhatsApp</span>
    </motion.a>
  );
}
