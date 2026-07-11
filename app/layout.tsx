import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Medilife — 10-Minute Medicine Delivery | Order via WhatsApp",
  description: "Get medicines delivered in 10 minutes from trusted local pharmacies. No app needed — order directly on WhatsApp. Up to 20% off on all medicines.",
  metadataBase: new URL("https://medilife.in"),
  openGraph: {
    title: "Medilife — 10-Minute Medicine Delivery",
    description: "Your neighborhood pharmacy, but in 10 minutes at your door. Order via WhatsApp in seconds.",
    url: "https://medilife.in",
    siteName: "Medilife",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Medilife Medicine Delivery",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-brand-charcoal">
        {children}
      </body>
    </html>
  );
}
