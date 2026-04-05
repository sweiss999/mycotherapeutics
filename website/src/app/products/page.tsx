"use client";

import { useCart } from "@/components/CartProvider";
import Image from "next/image";
import Link from "next/link";
import {
  PATENT_BASE_INGREDIENTS,
  PATENT_FOUNDATION_LABEL,
} from "@/lib/sunSoupPatent";

const products = [
  {
    id: "tenacea-daily",
    name: "TENACEA Daily",
    tagline: "Foundational Immune Support",
    claim: "Supports healthy immune function",
    price: 45,
    description:
      "Our foundational formula delivers five premium mushroom extracts to support your body\u2019s everyday immune function. A perfect starting point for those new to mushroom nutraceuticals.",
    ingredients: [
      "Turkey Tail — concentrated extract",
      "Reishi — concentrated extract",
      "Maitake — concentrated extract",
      "Cordyceps — concentrated extract",
    ],
    serving: "2 capsules daily",
    supply: "60 capsules / 30-day supply",
    badge: null,
    tier: "consumer",
  },
  {
    id: "tenacea-forte",
    name: "TENACEA Forte",
    tagline: "Enhanced Immune Support",
    claim: "Supports robust immune response",
    price: 55,
    description:
      "Our hero product. An enhanced formula combining concentrated mushroom extracts with targeted botanical compounds for comprehensive immune and cellular support.",
    ingredients: [
      "Turkey Tail — concentrated extract rich in beta-glucans",
      "Reishi — dual water + alcohol extraction",
      "Astragalus — standardized to astragalosides",
      "EGCG — decaffeinated green tea extract",
    ],
    serving: "2 capsules daily",
    supply: "60 capsules / 30-day supply",
    badge: "Most Popular",
    tier: "consumer",
  },
  {
    id: "tenacea-complete",
    name: "TENACEA Complete",
    tagline: "Comprehensive Cellular Support",
    claim: "Comprehensive mushroom nutrition",
    price: 65,
    description:
      "Our full-spectrum formula. Everything in Forte plus additional compounds to support all three nature-inspired cellular defense strategies.",
    ingredients: [
      "Full 5-mushroom blend",
      "EGCG — decaffeinated green tea extract",
      "Resveratrol — enhanced bioavailability",
      "Sulforaphane — broccoli seed extract",
      "Astragalus — standardized to astragalosides",
    ],
    serving: "2 capsules daily",
    supply: "60 capsules / 30-day supply",
    badge: "Full Spectrum",
    tier: "consumer",
  },
  {
    id: "tenacea-energy",
    name: "TENACEA Energy",
    tagline: "Vitality & Natural Energy",
    claim: "Supports natural energy and vitality",
    price: 50,
    description:
      "A vitality-focused formula built around Cordyceps militaris for natural energy support, combined with complementary mushroom extracts for balanced wellness.",
    ingredients: [
      "Cordyceps militaris — primary, high-potency",
      "Turkey Tail — concentrated extract",
      "Reishi — concentrated extract",
      "Maitake — concentrated extract",
    ],
    serving: "2 capsules daily",
    supply: "60 capsules / 30-day supply",
    badge: null,
    tier: "consumer",
  },
];

export default function ProductsPage() {
  const { addItem } = useCart();

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[380px] sm:min-h-[440px] w-full overflow-hidden bg-forest-dark">
        <Image
          src="/images/supplements.jpg"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-forest-dark/75" aria-hidden />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="text-gold-light font-medium text-sm uppercase tracking-widest mb-4">Our Products</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight mb-6 text-white">
            Premium Nutraceuticals for{" "}
            <span className="text-gold">Cellular Wellness</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Every TENACEA product is physician-formulated, third-party tested, and manufactured 
            in GMP-certified facilities. Choose the level of support that&apos;s right for you.
          </p>
        </div>
      </section>

      {/* Consumer Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className={`group relative flex flex-col overflow-hidden rounded-2xl bg-white border transition-all duration-300 hover:-translate-y-1 ${
                  product.badge === "Most Popular"
                    ? "border-gold/40 shadow-[0_8px_32px_-8px_rgba(197,148,58,0.35)] hover:shadow-[0_16px_48px_-12px_rgba(197,148,58,0.45)] hover:border-gold/55"
                    : "border-forest/12 shadow-[0_4px_24px_-4px_rgba(15,46,37,0.1)] hover:shadow-[0_14px_40px_-10px_rgba(15,46,37,0.16)] hover:border-forest/22"
                }`}
              >
                {product.badge && (
                  <span className="absolute top-4 left-6 z-20 bg-gold text-forest-dark px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
                    {product.badge}
                  </span>
                )}

                <div className="relative h-44 w-full shrink-0 overflow-hidden border-b border-forest/8">
                  <Image
                    src="/images/capsules.jpg"
                    alt=""
                    width={800}
                    height={352}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                <div className="p-8 flex flex-col flex-1">
                  <div className="mb-6">
                    <h3 className="font-serif text-2xl font-bold text-forest-dark">{product.name}</h3>
                    <p className="text-gold font-medium text-sm mt-1">{product.tagline}</p>
                  </div>

                  <p className="text-text-light text-sm leading-relaxed mb-6">{product.description}</p>

                  <div className="bg-cream rounded-xl p-5 mb-6 border border-forest/6">
                    <p className="text-xs font-semibold text-forest-dark uppercase tracking-wider mb-3">
                      Key Ingredients
                    </p>
                    <p className="text-[11px] font-semibold text-gold/90 uppercase tracking-wide mb-2">
                      {PATENT_FOUNDATION_LABEL}
                    </p>
                    <ul className="space-y-1.5 mb-4 pb-4 border-b border-forest/10">
                      {PATENT_BASE_INGREDIENTS.map((ing) => (
                        <li key={ing} className="flex items-start gap-2 text-sm text-text">
                          <svg className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {ing}
                        </li>
                      ))}
                    </ul>
                    <ul className="space-y-1.5">
                      {product.ingredients.map((ing) => (
                        <li key={ing} className="flex items-start gap-2 text-sm text-text">
                          <svg className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto">
                    <p className="text-xs text-text-light italic mb-4">&ldquo;{product.claim}&rdquo;*</p>
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <span className="font-serif text-3xl font-bold text-forest-dark">${product.price}</span>
                        <span className="text-text-light text-xs ml-2">{product.supply}</span>
                      </div>
                      <button
                        onClick={() => addItem({ id: product.id, name: product.name, price: product.price })}
                        className="shrink-0 bg-forest text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-forest-light transition-colors shadow-sm"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Section */}
      <section className="relative py-20 text-white overflow-hidden">
        <Image
          src="/images/lab-science.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy/82" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/50 via-transparent to-forest-dark/40" aria-hidden />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold-light font-medium text-sm uppercase tracking-widest mb-4">
              For Healthcare Practitioners
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
              TENACEA Professional
            </h2>
            <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
              Our maximum-potency formulation, available exclusively through licensed healthcare 
              practitioners. Designed for supervised use in clinical settings.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/25 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.35)]">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-serif text-xl font-bold text-gold mb-4">
                  Why Practitioner-Only?
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                  The Professional formula includes additional compounds — such as Curcumin 
                  with Piperine — that may interact with certain medications. These ingredients 
                  offer significant benefits but require professional oversight to ensure they 
                  complement an individual&apos;s existing care plan.
                </p>
                <p className="text-white/70 text-sm leading-relaxed">
                  By restricting this formula to the practitioner channel, we ensure it reaches 
                  people in the context of proper medical supervision.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-gold mb-4">
                  For Practitioners
                </h3>
                <ul className="space-y-3 mb-6">
                  {[
                    "Sun's Soup Herbal Foundation — Shiitake (Lentinus edodes), Mung Bean (Phaseolus radiatus), Hedyotis diffusa, Scutellaria barbata",
                    "Maximum potency formulation",
                    "Includes Curcumin + Piperine complex",
                    "3-capsule daily serving",
                    "Wholesale pricing available",
                    "Clinical support materials provided",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-white/80">
                      <svg className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/professional"
                  className="inline-block bg-gold text-forest-dark px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-gold-light transition-colors shadow-md"
                >
                  Apply for Practitioner Access
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscribe & Save */}
      <section className="py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-forest-dark mb-4">
            Subscribe &amp; Save 15%
          </h2>
          <p className="text-text-light text-lg mb-8 leading-relaxed">
            Never run out. Set up a monthly subscription and enjoy 15% off every order, 
            free shipping, and the flexibility to pause or cancel anytime.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-forest text-white px-8 py-3.5 rounded-full font-semibold hover:bg-forest-light transition-colors text-sm shadow-sm"
          >
            Coming Soon — Get Notified
          </Link>
        </div>
      </section>

      {/* FDA Disclaimer */}
      <section className="py-8 bg-warm-gray">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-text-light text-xs leading-relaxed font-bold">
            *These statements have not been evaluated by the Food and Drug Administration. 
            These products are not intended to diagnose, treat, cure, or prevent any disease. 
            Consult your healthcare provider before starting any supplement regimen.
          </p>
        </div>
      </section>
    </>
  );
}
