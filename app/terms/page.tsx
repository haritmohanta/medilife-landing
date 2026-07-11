import React from "react";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

export default function TermsAndConditions() {
  return (
    <div className="bg-brand-bg-alt/30 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-brand-primary-light/20 p-8 sm:p-12">
        {/* Navigation & Logo Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-gray-100 pb-8 mb-8 gap-4">
          <Link href="/">
            <img src="/logo.svg" alt="Medilife Logo" className="h-12 w-auto cursor-pointer" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-brand-primary font-semibold hover:text-brand-primary-dark transition-colors text-sm"
          >
            <FaArrowLeft size={14} />
            Back to Home
          </Link>
        </div>

        {/* Page Title */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-charcoal tracking-tight">
            Terms & Conditions
          </h1>
          <p className="text-sm text-brand-muted mt-2">Last updated: June 28, 2026</p>
        </div>

        {/* Terms Content */}
        <div className="prose prose-teal max-w-none text-brand-charcoal/80 space-y-8 text-base leading-relaxed">
          <p>
            Welcome to <strong>Medilife</strong> ("we," "our," "us"). By accessing our landing page at{" "}
            <a href="https://medilife.in" className="text-brand-primary font-semibold underline">
              medilife.in
            </a>{" "}
            or using our services via WhatsApp, you agree to comply with and be bound by the following Terms &
            Conditions. Please read them carefully.
          </p>

          <hr className="border-gray-100" />

          {/* 1. Service Description */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-charcoal">1. Service Description</h2>
            <p>
              Medilife is a hyperlocal medicine delivery facilitation platform. We partner with licensed, verified local
              pharmacies to deliver prescription and over-the-counter (OTC) medicines to your doorstep in approximately
              10 minutes. Medilife does not own dark stores, warehouses, or pharmacy stores; we act purely as a delivery
              partner facilitating the purchase and delivery between you and licensed pharmacies.
            </p>
          </section>

          {/* 2. Eligibility */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-charcoal">2. User Eligibility</h2>
            <p>
              You must be at least 18 years of age or accessing our services under the supervision of a parent or legal
              guardian. By ordering medicines, you warrant that you are legally capable of entering into binding
              contracts.
            </p>
          </section>

          {/* 3. Prescription Requirements */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-charcoal">3. Prescription Requirements</h2>
            <p>
              Under applicable laws, certain medicines (such as Schedule H, H1, or X drugs) require a valid medical
              prescription.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>You must upload or share a clear, legible photograph or PDF of a valid prescription signed by a registered medical practitioner.</li>
              <li>Our partner pharmacies reserve the right to verify prescriptions and deny delivery if the prescription is expired, invalid, or suspicious.</li>
              <li>No prescription medicines will be dispensed without a valid prescription.</li>
            </ul>
          </section>

          {/* 4. Delivery Policy */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-charcoal">4. Delivery Policy & Speed</h2>
            <p>
              Our ~10-minute delivery target is an estimate based on local conditions, pharmacy operating hours, and rider
              availability. While we strive to meet this target consistently, unforeseen circumstances such as severe
              weather, heavy traffic, or supply constraints at partner pharmacies may result in delays. We will keep you updated
              via WhatsApp in case of any delays.
            </p>
          </section>

          {/* 5. Payment Terms */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-charcoal">5. Payment Terms</h2>
            <p>
              Payments can be made via UPI, credit/debit cards, net banking, or Cash on Delivery (COD). The delivery rider or the
              support agent will share a payment link once the invoice is generated by our partner pharmacy. You agree to pay the
              amount printed on the pharmacy bill along with any applicable delivery/convenience fees.
            </p>
          </section>

          {/* 6. Refund, Return & Cancellation */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-charcoal">6. Refund, Return & Cancellation</h2>
            <p>
              Orders can be cancelled free of charge before they are picked up from the partner pharmacy. Once picked up, cancellations
              may incur a cancellation fee. Returns are accepted only for damaged, incorrect, or expired medicines reported within
              24 hours of delivery, subject to verification of the seals and original packaging.
            </p>
          </section>

          {/* 7. Limitation of Liability */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-charcoal">7. Limitation of Liability</h2>
            <p>
              Medilife is not a healthcare provider or a pharmacy. We make no representations or warranties regarding the efficacy,
              accuracy, or safety of the medicines delivered. All medicines are sourced directly from licensed retailers. In no event
              shall Medilife be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability
              to use the medicines or services.
            </p>
          </section>

          {/* 8. Privacy Policy Summary */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-charcoal">8. Privacy</h2>
            <p>
              We value your privacy. We collect personal information (name, address, telephone number, and prescription details)
              solely to process and deliver your order. Your prescription and personal details are shared only with the partner pharmacy
              fulfilling your order and the delivery personnel.
            </p>
          </section>

          {/* 9. Contact Information */}
          <section className="space-y-3 border-t border-gray-100 pt-6">
            <h2 className="text-xl font-bold text-brand-charcoal">9. Contact Information</h2>
            <p>
              If you have any questions or concerns regarding these Terms & Conditions, please contact us at:
            </p>
            <div className="bg-brand-bg-alt/40 p-4 rounded-2xl border border-brand-primary-light/10 mt-2 space-y-1">
              <p className="font-semibold text-brand-primary-dark">Medilife Support Team</p>
              <p>Email: <a href="mailto:support@medilife.in" className="text-brand-primary font-semibold hover:underline">support@medilife.in</a></p>
              <p>WhatsApp Helpdesk: +91 75019 17215</p>
            </div>
          </section>
        </div>

        {/* Footer info inside Card */}
        <div className="mt-12 pt-8 border-t border-gray-100 text-center text-sm text-brand-muted">
          <p>&copy; 2026 Medilife. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
