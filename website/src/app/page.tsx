"use client";

import Link from "next/link";
import Image from "next/image";
import {
  PATENT_BASE_INGREDIENTS,
  PATENT_FOUNDATION_LABEL,
} from "@/lib/sunSoupPatent";

export default function HomePage() {
  return (
    <>
      {/* Hero — Full-bleed cinematic */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <Image
          src="/images/mushroom-hero.jpg"
          alt="Nature-inspired wellness"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/90 via-forest-dark/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/60 via-transparent to-forest-dark/30" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold font-medium text-sm uppercase tracking-[0.25em] mb-6">
              Your Body Already Knows How to Defend Itself
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] mb-8 text-white">
              Your Immune System Is{" "}
              <span className="text-gold italic">Extraordinary.</span>
            </h1>
            <p className="text-white/80 text-xl leading-relaxed mb-10 max-w-xl">
              Your body possesses powerful built-in cellular defense systems. TENACEA provides 
              physician-formulated, nature-inspired nutraceuticals designed to reinforce 
              your immune function — because your body deserves every advantage.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="bg-gold text-forest-dark px-10 py-4 rounded-full font-bold hover:bg-gold-light transition-all text-sm tracking-wide uppercase shadow-lg shadow-gold/20 hover:shadow-gold/40"
              >
                Explore Products
              </Link>
              <Link
                href="/science"
                className="border-2 border-white/40 text-white px-10 py-4 rounded-full font-bold hover:bg-white/10 hover:border-white/60 transition-all text-sm tracking-wide uppercase"
              >
                The Science
              </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <Image
                src="/images/forest-dark.jpg"
                alt="A message from Dr. Stu"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-forest-dark/40 flex items-center justify-center group cursor-pointer hover:bg-forest-dark/30 transition-colors">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-forest-dark ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-white font-semibold text-sm">A Message from Dr. Stu</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Trust Bar */}
      <section className="bg-white py-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Physician-Formulated", sub: "By Dr. Stuart Weiss, MD" },
              { icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z", label: "Science-Backed", sub: "Peer-reviewed research" },
              { icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064", label: "GMP-Certified", sub: "FDA-registered facilities" },
              { icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z", label: "Made in the USA", sub: "Premium quality" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <div className="w-12 h-12 bg-forest/5 rounded-xl flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                  </svg>
                </div>
                <p className="font-semibold text-forest-dark text-sm">{item.label}</p>
                <p className="text-text-light text-xs mt-0.5">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Origin Story Block */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/mushroom-glow.jpg"
                  alt="Mushrooms in nature"
                  width={640}
                  height={480}
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-xl overflow-hidden shadow-xl border-4 border-white hidden md:block">
                <Image
                  src="/images/mushroom-macro.jpg"
                  alt="Mushroom detail"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <p className="text-gold font-semibold text-sm uppercase tracking-[0.2em] mb-4">Our Belief</p>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-forest-dark leading-tight mb-6">
                Your Body Has Built-In Defenses. We Help Reinforce Them.
              </h2>
              <p className="text-text text-lg leading-relaxed mb-6">
                Your immune system is one of the most sophisticated defense networks in nature. 
                But sometimes, even extraordinary systems need support.
              </p>
              <p className="text-text-light leading-relaxed mb-8">
                We studied the animals with the most remarkable cellular resilience on 
                Earth — and found natural compounds that support the same pathways in your body. 
                Not as a replacement for conventional care, but as a complement to it.
              </p>
              <Link
                href="/science"
                className="inline-flex items-center gap-3 text-forest font-bold text-sm uppercase tracking-wider hover:text-forest-light transition-colors group"
              >
                Discover the Science
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Three Strategies — Image Cards */}
      <section className="py-24 bg-forest-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-gold font-semibold text-sm uppercase tracking-[0.2em] mb-4">
              Nature-Inspired Science
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Three Species. Three Strategies. One Formula.
            </h2>
            <p className="text-white/60 text-lg leading-relaxed">
              Evolution has perfected cellular defense over millions of years. 
              We bring that wisdom to you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                image: "/images/elephant.jpg",
                emoji: "01",
                title: "The Elephant Strategy",
                subtitle: "Enhanced Cellular Cleanup",
                description: "Elephants carry 20 copies of a key guardian gene where humans have one. Their cells clean up damage with extraordinary efficiency.",
              },
              {
                image: "/images/naked-mole-rat.jpg",
                emoji: "02",
                title: "The Mole Rat Strategy",
                subtitle: "Healthy Growth Signals",
                description: "Naked mole rats live 10x longer than similar species. Their secret compound keeps cell growth orderly and controlled.",
              },
              {
                image: "/images/bowhead-whale.jpg",
                emoji: "03",
                title: "The Whale Strategy",
                subtitle: "Cellular Repair & Resilience",
                description: "Bowhead whales live 200+ years with trillions of cells. Their enhanced DNA repair mechanisms are extraordinary.",
              },
            ].map((card) => (
              <div key={card.title} className="group relative rounded-2xl overflow-hidden h-[480px]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="text-gold font-serif text-4xl font-bold opacity-40">{card.emoji}</span>
                  <h3 className="font-serif text-xl font-bold mt-2">{card.title}</h3>
                  <p className="text-gold text-sm font-medium mt-1 mb-3">{card.subtitle}</p>
                  <p className="text-white/70 text-sm leading-relaxed">{card.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/science"
              className="inline-flex items-center gap-3 text-gold font-bold text-sm uppercase tracking-wider hover:text-gold-light transition-colors group"
            >
              Explore the Full Science
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Product — Forte */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-cream" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-forest/10 to-forest/5 p-12 flex flex-col items-center justify-center aspect-square max-h-[540px]">
                <Image src="/images/capsules.jpg" alt="TENACEA Forte capsules" width={500} height={400} className="rounded-xl shadow-lg object-cover w-full h-64 mb-8" />
                <Image src="/images/tenacea-logo.png" alt="TENACEA" width={180} height={60} className="opacity-70" />
              </div>
              <div className="absolute -top-4 -left-4 bg-gold text-forest-dark px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                Hero Product
              </div>
            </div>
            <div>
              <p className="text-gold font-semibold text-sm uppercase tracking-[0.2em] mb-4">Our Flagship Formula</p>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-forest-dark leading-tight mb-6">
                TENACEA Forte
              </h2>
              <p className="text-text text-lg leading-relaxed mb-8">
                Your body already has extraordinary defenses — Forte is designed to support them.
                A concentrated, physician-formulated blend — including the Sun&apos;s Soup herbal
                foundation plus targeted actives — working together to reinforce your immune
                function and complement your overall wellness plan.
              </p>
              <p className="text-sm font-semibold text-forest-dark uppercase tracking-wide mb-3">
                {PATENT_FOUNDATION_LABEL}
              </p>
              <ul className="space-y-4 mb-8">
                {PATENT_BASE_INGREDIENTS.map((item) => (
                  <li key={item} className="flex items-start gap-4 text-text">
                    <div className="w-6 h-6 bg-gold/15 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm font-semibold text-forest-dark uppercase tracking-wide mb-3">
                Additional actives
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Turkey Tail — concentrated extract rich in beta-glucans",
                  "Reishi — dual water + alcohol extraction",
                  "Astragalus — standardized to astragalosides",
                  "EGCG — decaffeinated green tea extract",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-4 text-text">
                    <div className="w-6 h-6 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-end gap-6 mb-8">
                <div>
                  <span className="font-serif text-5xl font-bold text-forest-dark">$55</span>
                  <span className="text-text-light text-sm ml-3 align-baseline">per bottle</span>
                </div>
                <span className="text-text-light text-xs mb-2 border-l border-gray-200 pl-6">60 capsules<br/>30-day supply</span>
              </div>
              <Link
                href="/products"
                className="inline-block bg-forest text-white px-10 py-4 rounded-full font-bold hover:bg-forest-light transition-all text-sm tracking-wide uppercase shadow-lg"
              >
                View All Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Dr. Stu — Cinematic Split */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <Image
          src="/images/nature-wellness.jpg"
          alt="Natural wellness"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/95 via-forest-dark/80 to-forest-dark/40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3">
              <p className="text-gold font-semibold text-sm uppercase tracking-[0.2em] mb-4">Meet the Founder</p>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                Dr. Stuart Weiss, MD
              </h2>
              <p className="text-white/60 text-sm uppercase tracking-wider mb-6">
                FACEP &bull; FAAP &bull; 41+ Years in Medicine &bull; NYC Marathon Medical Director
              </p>
              <p className="text-white/80 text-lg leading-relaxed mb-4">
                &ldquo;I&apos;ve spent my career protecting lives — from emergency rooms to the finish line 
                of the world&apos;s largest marathon. TENACEA was born from a deeply personal belief: 
                your body already has extraordinary defenses. Sometimes, it just needs 
                reinforcement.&rdquo;
              </p>
              <p className="text-white/60 leading-relaxed mb-8">
                Founder of iCrowd and MedPrep Consulting Group. USAID PREPARE Project consultant. 
                Board-certified in Emergency Medicine and Pediatrics.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 text-gold font-bold text-sm uppercase tracking-wider hover:text-gold-light transition-colors group"
              >
                Read Dr. Stu&apos;s Full Story
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            <div className="lg:col-span-2 flex justify-center">
              <div className="relative w-64 h-80 rounded-2xl overflow-hidden border border-white/20 shadow-2xl shadow-black/50">
                <Image
                  src="/images/dr-weiss.png"
                  alt="Dr. Stuart Weiss, MD"
                  fill
                  className="object-cover object-top"
                  sizes="256px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Placeholder */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold font-semibold text-sm uppercase tracking-[0.2em] mb-4">What People Are Saying</p>
            <h2 className="font-serif text-4xl font-bold text-forest-dark">
              Trusted by Those Who Need It Most
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "As a physician, I look for products backed by real science. TENACEA delivers exactly that — quality ingredients with meaningful research behind them.",
                name: "Healthcare Professional",
                role: "Integrative Medicine",
              },
              {
                quote: "I wanted something to complement my care plan. My doctor reviewed the ingredients and we both felt TENACEA was exactly the kind of support I was looking for.",
                name: "Verified Customer",
                role: "TENACEA Forte",
              },
              {
                quote: "The quality is immediately apparent. The amber glass, the detailed labeling, the transparent ingredient sourcing — this is a brand that takes wellness seriously.",
                name: "Wellness Advocate",
                role: "Nutrition Specialist",
              },
            ].map((t) => (
              <div key={t.name} className="bg-cream rounded-2xl p-8 border border-forest/5 relative">
                <svg className="w-10 h-10 text-gold/20 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-text leading-relaxed mb-6 italic">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="font-semibold text-forest-dark text-sm">{t.name}</p>
                  <p className="text-text-light text-xs">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA — Full-bleed */}
      <section className="relative py-24 overflow-hidden">
        <Image
          src="/images/mushroom-forest.jpg"
          alt="Forest mushrooms"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-forest-dark/85" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <p className="text-gold font-semibold text-sm uppercase tracking-[0.2em] mb-4">Join the Community</p>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold mb-6">
            Stay Informed with Dr. Stu
          </h2>
          <p className="text-white/70 text-lg mb-10 leading-relaxed">
            Join Dr. Stu&apos;s Weekly Dispatch for insights on cellular health, 
            new research, and exclusive early access. Pre-launch subscribers 
            receive 20% off their first order.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-gold text-sm backdrop-blur-sm"
            />
            <button
              type="submit"
              className="bg-gold text-forest-dark px-10 py-4 rounded-full font-bold hover:bg-gold-light transition-all text-sm tracking-wide uppercase shadow-lg"
            >
              Get Early Access
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
