"use client";

import React from "react";
import Link from "next/link";
import { FaInstagram, FaTwitter, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-white pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-white/5">
          
          {/* Brand Info Column */}
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="inline-block bg-white p-2 rounded-2xl">
              <img src="/logo.png" alt="Medilife Logo" className="h-10 w-auto" />
            </Link>
            <p className="text-gray-400 text-sm max-w-sm font-medium leading-relaxed">
              Partnering with neighborhood retail pharmacies to deliver authentic medicines to your doorstep in 10 minutes. Reimagining healthcare accessibility.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold tracking-wider uppercase text-brand-primary-light">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-gray-400 font-semibold">
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
              </li>
              <li>
                <a href="#why-choose" className="hover:text-white transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
              </li>
            </ul>
          </div>

          {/* Contact & Social Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold tracking-wider uppercase text-brand-primary-light">
              Contact & Social
            </h4>
            <ul className="space-y-2 text-sm text-gray-400 font-semibold">
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-brand-accent shrink-0" />
                <a href="mailto:support@medilife.in" className="hover:text-white transition-colors">
                  support@medilife.in
                </a>
              </li>
            </ul>
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-brand-accent transition-colors" aria-label="Twitter">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-brand-accent transition-colors" aria-label="Instagram">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-brand-accent transition-colors" aria-label="LinkedIn">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-semibold gap-4">
          <div className="flex items-center gap-1.5 order-2 sm:order-1 text-center sm:text-left">
            <span>&copy; {new Date().getFullYear()} Medilife. All rights reserved.</span>
            <span className="hidden sm:inline">&bull;</span>
            <span>Made with care in India 🇮🇳</span>
          </div>

          {/* Legal Links */}
          <div className="flex gap-6 order-1 sm:order-2">
            <Link href="/terms" className="hover:text-white transition-colors underline decoration-brand-primary/40 underline-offset-4">
              Terms & Conditions
            </Link>
            <Link href="/terms#8" className="hover:text-white transition-colors underline decoration-brand-primary/40 underline-offset-4">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
