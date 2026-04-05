"use client";

import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    q: "What is TENACEA?",
    a: "TENACEA is a line of premium, physician-formulated mushroom-based nutraceuticals designed to support your body\u2019s natural immune function and cellular health. Our formulations are inspired by the cellular defense mechanisms found in some of nature\u2019s most resilient species.",
  },
  {
    q: "Who formulated TENACEA?",
    a: "TENACEA was formulated by Dr. Stuart Weiss, MD, FACEP, FAAP \u2014 a board-certified emergency physician and pediatrician with over 41 years of clinical experience. Dr. Weiss served as Medical Director for the TCS New York City Marathon and has extensive expertise in healthcare preparedness.",
  },
  {
    q: "What makes TENACEA different from other mushroom supplements?",
    a: "TENACEA is uniquely built on the science of Peto\u2019s Paradox \u2014 insights from nature\u2019s most resilient animal species. Our multi-ingredient formulations are designed to support multiple cellular health pathways simultaneously, using concentrated extracts standardized for active compounds like beta-glucans, triterpenes, and polysaccharides.",
  },
  {
    q: "Are TENACEA products safe?",
    a: "Our consumer products (Daily, Forte, Complete, Energy) use ingredients with strong safety profiles supported by extensive research. All products are manufactured in GMP-certified facilities and undergo third-party testing. That said, we always recommend consulting your healthcare provider before starting any supplement \u2014 especially if you are pregnant, nursing, taking medications, or have a medical condition.",
  },
  {
    q: "Can I take TENACEA with my current medications?",
    a: "While our consumer formulations are designed with safety in mind, certain supplements may interact with medications. Please consult your healthcare provider or pharmacist before combining any supplement with prescription medications. Our Professional formula is available only through licensed practitioners specifically for this reason.",
  },
  {
    q: "Why is the Professional formula only available through practitioners?",
    a: "The TENACEA Professional formula includes additional ingredients \u2014 such as Curcumin with Piperine \u2014 that may interact with certain medications. By offering this formula exclusively through healthcare practitioners, we ensure it is used with proper medical supervision and tailored to each individual\u2019s care plan.",
  },
  {
    q: "How should I take TENACEA?",
    a: "For our Daily, Forte, Complete, and Energy products, the recommended serving is 2 capsules daily. For best results, take with food. The Professional formula involves 3 capsules daily, as directed by your healthcare practitioner.",
  },
  {
    q: "Do you offer subscriptions?",
    a: "Yes! We offer a Subscribe & Save option with 15% off every recurring order, free shipping, and the flexibility to pause or cancel at any time. Subscription options will be available at launch.",
  },
  {
    q: "Where are TENACEA products manufactured?",
    a: "All TENACEA products are manufactured in the United States in GMP-certified, FDA-registered facilities. We use NSF-certified and third-party tested ingredients to ensure the highest quality and purity standards.",
  },
  {
    q: "What is your return policy?",
    a: "We stand behind our products. If you\u2019re not satisfied within 30 days of purchase, contact us for a full refund. See our full return policy for details.",
  },
  {
    q: "Is TENACEA FDA-approved?",
    a: "Dietary supplements do not require FDA approval before they are marketed. However, our products are manufactured in FDA-registered, GMP-certified facilities and comply with all FDA regulations for dietary supplements. Our labels include all required FDA disclaimers.",
  },
  {
    q: "Can TENACEA products treat or cure any disease?",
    a: "No. TENACEA products are dietary supplements intended to support healthy immune function and cellular health. They are not intended to diagnose, treat, cure, or prevent any disease. If you have a medical condition, please work with your healthcare provider.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-forest/10">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
      >
        <span className="font-medium text-forest-dark">{q}</span>
        <svg
          className={`w-5 h-5 text-forest flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="pb-5 pr-12">
          <p className="text-text-light text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FaqPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-forest-dark to-forest py-20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-light font-medium text-sm uppercase tracking-widest mb-4">
            Frequently Asked Questions
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight mb-6">
            We&apos;re Here to <span className="text-gold">Help</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Find answers to common questions about TENACEA products, safety, and ordering.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.map((faq) => (
            <FaqItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl font-bold text-forest-dark mb-4">
            Still Have Questions?
          </h2>
          <p className="text-text-light mb-6">
            Our team is happy to help. Reach out and we&apos;ll get back to you within 24 hours.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-forest text-white px-8 py-3.5 rounded-full font-semibold hover:bg-forest-light transition-colors text-sm"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
