// lib/constants.ts
export const BRAND = {
  primary: "#2A9D8F",        // Teal (from logo)
  primaryDark: "#1A7A6E",    // Darker teal (hover states)
  primaryLight: "#3DB8A9",   // Lighter teal (backgrounds)
  accent: "#FF6B35",         // Warm orange (CTAs, urgency)
  background: "#FFFFFF",
  backgroundAlt: "#F0FAFA",  // Very light teal tint
  text: "#1A1A2E",           // Dark charcoal
  textMuted: "#6B7280",      // Grey
  whatsappGreen: "#25D366",  // WhatsApp brand
} as const;

export const WHATSAPP_CONFIG = {
  // Pre-filled message: "Hi, I need to order medicines. Please share the prescription or list of medicines you need."
  number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917501917215",
  message: "Hi, I need to order medicines. Please share the prescription or list of medicines you need.",
} as const;

export const getWhatsAppLink = () => {
  const encodedText = encodeURIComponent(WHATSAPP_CONFIG.message);
  return `https://wa.me/${WHATSAPP_CONFIG.number}?text=${encodedText}`;
};
