"use client";

import Link from "next/link";
import Image from "next/image";
import SpeakButton from "@/components/SpeakButton";

export default function SciencePage() {
  return (
    <>
      {/* Hero — full-bleed imagery */}
      <section className="relative min-h-[min(85vh,820px)] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/lab-science.jpg"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/70 to-forest-dark/90"
          aria-hidden
        />
        <div className="absolute inset-0 bg-black/35" aria-hidden />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <p className="text-gold-light font-medium text-sm uppercase tracking-widest mb-4">
            The Science
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight mb-6 text-white">
            Learning from Nature&apos;s Most{" "}
            <span className="text-gold">Resilient Species</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Some of the largest, longest-lived animals on Earth maintain remarkable cellular
            health. Scientists call this Peto&apos;s Paradox — and it&apos;s the foundation
            of TENACEA&apos;s approach.
          </p>
        </div>
      </section>

      {/* Peto&apos;s Paradox */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-forest-dark mb-6">
            What Is Peto&apos;s Paradox?
          </h2>
          <div className="bg-cream rounded-2xl p-8 border border-forest/5 mb-8">
            <p className="text-text text-lg leading-relaxed mb-4">
              In theory, larger animals with more cells and longer lifespans should experience
              significantly higher rates of cellular malfunction. A blue whale has roughly 1,000
              times more cells than a human, and an elephant lives for 60-70 years — yet these
              species maintain extraordinary cellular integrity.
            </p>
            <p className="text-text text-lg leading-relaxed">
              This observation, first noted by Oxford epidemiologist Richard Peto, suggests that
              evolution has independently developed powerful cellular defense mechanisms across
              multiple species. TENACEA&apos;s formulations are inspired by three of the most
              remarkable examples.
            </p>
          </div>
        </div>
      </section>

      {/* Strategy 1: Elephant — image left, text right */}
      <section className="py-0 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 lg:min-h-[560px]">
            <div className="relative min-h-[280px] lg:min-h-full w-full order-1">
              <Image
                src="/images/elephant.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-black/25 to-transparent lg:from-black/20 lg:to-forest-dark/10"
                aria-hidden
              />
            </div>
            <div className="flex flex-col justify-center px-4 sm:px-6 lg:px-12 xl:px-16 py-16 lg:py-20 order-2 bg-cream">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-16 h-16 bg-forest/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">🐘</span>
                </div>
                <div>
                  <p className="text-gold font-medium text-sm uppercase tracking-widest mb-2">
                    Strategy One
                  </p>
                  <h2 className="font-serif text-3xl font-bold text-forest-dark mb-4">
                    The Elephant — Enhanced Cellular Cleanup
                  </h2>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-text leading-relaxed">
                  African elephants are massive — up to 13,000 pounds with trillions of cells — yet
                  they maintain remarkable cellular health. Research published in <em>JAMA</em> (2015)
                  revealed that elephants carry 20 copies of the TP53 gene, compared to a single
                  copy in humans. TP53 encodes the p53 protein, widely known as the &ldquo;guardian of
                  the genome,&rdquo; which monitors cellular DNA integrity.
                </p>
                <p className="text-text leading-relaxed">
                  A landmark study in <em>Cell Reports</em> (2016) discovered that elephants also
                  possess an ancient &ldquo;zombie gene&rdquo; called LIF6, which was evolutionarily
                  reactivated. When p53 detects cellular damage, it activates LIF6, which triggers
                  swift mitochondrial-level cellular cleanup.
                </p>
                <div className="bg-white rounded-xl p-6 border border-forest/5 mt-6">
                  <h4 className="font-semibold text-forest-dark text-sm mb-2">What This Means</h4>
                  <p className="text-text-light text-sm leading-relaxed mb-4">
                    This research demonstrates that nature has evolved powerful cellular maintenance
                    mechanisms. Compounds like betulinic acid (found in Chaga mushroom), EGCG (from
                    green tea), and triterpenes (from Reishi) have been studied for their roles in
                    supporting p53 pathway activity and mitochondrial health.
                  </p>
                  <SpeakButton
                    audioKey="elephant"
                    label="Hear Dr. Stu explain the Elephant Strategy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategy 2: Naked Mole Rat — text left, image right */}
      <section className="py-0 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 lg:min-h-[560px]">
            <div className="flex flex-col justify-center px-4 sm:px-6 lg:px-12 xl:px-16 py-16 lg:py-20">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-16 h-16 bg-forest/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">🐀</span>
                </div>
                <div>
                  <p className="text-gold font-medium text-sm uppercase tracking-widest mb-2">
                    Strategy Two
                  </p>
                  <h2 className="font-serif text-3xl font-bold text-forest-dark mb-4">
                    The Naked Mole Rat — Healthy Growth Signals
                  </h2>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-text leading-relaxed">
                  While mice live just 2-3 years, the naked mole rat — a similarly sized rodent —
                  lives over 30 years with virtually zero incidence of cellular malfunction. Out
                  of thousands of specimens studied, researchers have found essentially no cases
                  of abnormal growth.
                </p>
                <p className="text-text leading-relaxed">
                  Research published in <em>Nature</em> (2013) discovered their secret: naked mole
                  rats produce a form of hyaluronan (HMW-HA) that is five times larger than what
                  humans and mice produce. This high-molecular-weight compound triggers &ldquo;early
                  contact inhibition&rdquo; — a mechanism where cells stop dividing sooner when they
                  sense neighboring cells, maintaining orderly, healthy tissue growth.
                </p>
                <div className="bg-cream rounded-xl p-6 border border-forest/5 mt-6">
                  <h4 className="font-semibold text-forest-dark text-sm mb-2">What This Means</h4>
                  <p className="text-text-light text-sm leading-relaxed mb-4">
                    This research reveals that healthy hyaluronan metabolism is essential for
                    orderly cell growth. Natural compounds like EGCG, Resveratrol, and Baicalein
                    have been studied for their roles in supporting healthy hyaluronan metabolism
                    and the p16 growth-regulation pathway.
                  </p>
                  <SpeakButton
                    audioKey="molerat"
                    label="Hear Dr. Stu explain the Mole Rat Strategy"
                  />
                </div>
              </div>
            </div>
            <div className="relative min-h-[280px] lg:min-h-full w-full">
              <Image
                src="/images/naked-mole-rat.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-l from-black/20 to-transparent lg:from-forest-dark/10 lg:to-transparent"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </section>

      {/* Strategy 3: Bowhead Whale — ocean imagery + text */}
      <section className="py-0 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 lg:min-h-[560px]">
            <div className="relative min-h-[280px] lg:min-h-full w-full order-1">
              <Image
                src="/images/bowhead-whale.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy/50 via-navy/15 to-transparent"
                aria-hidden
              />
            </div>
            <div className="flex flex-col justify-center px-4 sm:px-6 lg:px-12 xl:px-16 py-16 lg:py-20 order-2 bg-cream">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-16 h-16 bg-forest/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">🐋</span>
                </div>
                <div>
                  <p className="text-gold font-medium text-sm uppercase tracking-widest mb-2">
                    Strategy Three
                  </p>
                  <h2 className="font-serif text-3xl font-bold text-forest-dark mb-4">
                    The Bowhead Whale — Cellular Repair &amp; Resilience
                  </h2>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-text leading-relaxed">
                  Bowhead whales are the longest-lived mammals on Earth — with confirmed lifespans
                  exceeding 200 years. They can weigh up to 100 tons with trillions of cells, yet
                  cellular malfunction remains exceptionally rare.
                </p>
                <p className="text-text leading-relaxed">
                  Research published in <em>Cell Reports</em> (2015) revealed unique adaptations
                  in their DNA repair genes (ERCC1, ERCC3) and a duplicated PCNA gene, along with
                  enhanced expression of FOXO3 — a longevity gene also associated with exceptional
                  lifespan in human centenarian studies.
                </p>
                <div className="bg-white rounded-xl p-6 border border-forest/5 mt-6">
                  <h4 className="font-semibold text-forest-dark text-sm mb-2">What This Means</h4>
                  <p className="text-text-light text-sm leading-relaxed mb-4">
                    This research highlights the central role of DNA repair and stress-resistance
                    pathways in long-lived species. Sulforaphane (from broccoli seed extract) is
                    the most potent known natural Nrf2 activator. Resveratrol has been studied for
                    SIRT1/FOXO3 support, and Chaga for antioxidant protection.
                  </p>
                  <SpeakButton
                    audioKey="whale"
                    label="Hear Dr. Stu explain the Whale Strategy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Ingredient Synergy */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-forest-dark mb-4">
            The Power of Multi-Ingredient Synergy
          </h2>
          <p className="text-text leading-relaxed mb-6">
            Research has consistently demonstrated that combinations of natural compounds
            produce effects greater than individual ingredients alone. This principle of
            synergy is central to TENACEA&apos;s formulation philosophy.
          </p>
          <div className="bg-forest-dark text-white rounded-2xl p-8">
            <p className="text-gold font-medium text-sm uppercase tracking-widest mb-4">
              Key Insight
            </p>
            <p className="text-white/80 leading-relaxed">
              Among natural compounds studied for cellular support, EGCG (from green tea
              extract) and Resveratrol show the broadest coverage across all three
              nature-inspired strategies — supporting p53 activity, healthy hyaluronan
              metabolism, and SIRT1/FOXO3 DNA repair pathways simultaneously.
            </p>
          </div>
        </div>
      </section>

      {/* Disclaimer & CTA */}
      <section className="py-16 bg-warm-gray">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-text-light text-xs leading-relaxed font-bold mb-4">
            These statements have not been evaluated by the Food and Drug Administration.
            This product is not intended to diagnose, treat, cure, or prevent any disease.
          </p>
          <p className="text-text-light text-xs leading-relaxed mb-8">
            The information on this page is for educational purposes only and is based on
            published scientific research. It is not intended as medical advice. Consult
            your healthcare provider before starting any supplement regimen.
          </p>
          <Link
            href="/research"
            className="inline-flex items-center gap-2 text-forest font-semibold text-sm hover:text-forest-light transition-colors"
          >
            View Published Research &amp; Citations
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
