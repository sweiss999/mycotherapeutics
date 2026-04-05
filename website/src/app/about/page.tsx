import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* Hero — full-bleed image */}
      <section className="relative min-h-[min(85vh,720px)] flex items-center text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/nature-wellness.jpg"
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-br from-black/80 via-forest-dark/85 to-navy/90"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-transparent to-black/30"
            aria-hidden
          />
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-gold-light font-medium text-sm uppercase tracking-widest mb-4">
                Meet the Founder
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight mb-6">
                Dr. Stuart Weiss, <span className="text-gold">MD</span>
              </h1>
              <p className="text-white/60 text-sm uppercase tracking-wider">
                FACEP &bull; FAAP &bull; CBCP &bull; Board-Certified Emergency Medicine &amp; Pediatrics
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm">
                <div className="relative rounded-[2rem] overflow-hidden border border-white/25 shadow-2xl shadow-black/40 p-1 bg-gradient-to-br from-navy via-forest-dark to-forest-light/90">
                  <div className="rounded-[1.75rem] overflow-hidden relative min-h-[320px] sm:min-h-[360px]">
                    <Image
                      src="/images/dr-weiss.png"
                      alt="Dr. Stuart Weiss, MD"
                      fill
                      className="object-cover object-top"
                      sizes="(min-width: 1024px) 384px, 320px"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-serif text-3xl font-bold text-forest-dark mb-6">
              41+ Years Protecting Lives
            </h2>

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-6 not-prose">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-text leading-relaxed text-base sm:text-lg">
                  Dr. Stuart Weiss has dedicated over four decades of his career to emergency medicine
                  and pediatrics. As a board-certified physician with dual fellowship status — Fellow
                  of the American College of Emergency Physicians (FACEP) and Fellow of the American
                  Academy of Pediatrics (FAAP) — Dr. Weiss has spent his life at the intersection
                  of acute care, prevention, and innovation.
                </p>
                <p className="text-text leading-relaxed text-base sm:text-lg">
                  Perhaps most notably, Dr. Weiss served as Medical Director for the TCS New York City
                  Marathon — the largest marathon in the world — where he was responsible for the medical
                  safety of over 50,000 runners and millions of spectators. His expertise extends across
                  major athletic events including the NYC Triathlon, NYC Half Marathon, Brooklyn Half
                  Marathon, Tough Mudder, and the Ironman National Championships.
                </p>
              </div>
              <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[280px] rounded-2xl overflow-hidden shadow-xl border border-forest/10 ring-1 ring-gold/10">
                <Image
                  src="/images/green-tea.jpg"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 360px, 100vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark/25 to-transparent pointer-events-none"
                  aria-hidden
                />
              </div>
            </div>

            <div className="bg-cream rounded-2xl p-8 my-10 border border-forest/5">
              <h3 className="font-serif text-xl font-bold text-forest-dark mb-4">
                Global Health Leadership
              </h3>
              <p className="text-text leading-relaxed mb-4">
                Beyond the finish line, Dr. Weiss founded two organizations at the forefront
                of healthcare preparedness: <strong>iCrowd</strong> (Intelligent Crowd Solutions),
                specializing in mass-gathering medicine and business continuity planning,
                and <strong>MedPrep Consulting Group</strong>, providing disaster and pandemic
                preparedness consulting worldwide, including work as a USAID subcontractor
                on the PREPARE Project.
              </p>
              <p className="text-text leading-relaxed">
                His career has equipped him with a systems-level understanding of human health —
                from the cellular to the population level — and a relentless drive to explore
                how nature&apos;s own mechanisms can support our well-being.
              </p>
            </div>

            <h2 className="font-serif text-3xl font-bold text-forest-dark mb-6 mt-12">
              The Belief Behind TENACEA
            </h2>
            <p className="text-text leading-relaxed mb-6">
              Dr. Weiss&apos;s journey to founding TENACEA begins with a fundamental belief:
              <strong> your body already possesses extraordinary cellular defense systems.</strong> After
              41 years in medicine, he has seen firsthand how powerful the human immune system
              truly is — and how, in our most challenging moments, it sometimes needs support.
            </p>
            <p className="text-text leading-relaxed mb-6">
              Having watched family members and close friends face serious health challenges,
              Dr. Weiss became driven by a question: <em>what if we could give the body&apos;s
              own defense systems every possible advantage?</em> Not as a replacement for
              conventional care, but as a complement to it — providing the immune system
              with the natural support it needs to function at its very best.
            </p>
            <p className="text-text leading-relaxed mb-6">
              That question led him to a remarkable discovery: some of the largest, longest-lived
              animals on Earth maintain extraordinary cellular integrity despite having trillions
              more cells than humans. Elephants, naked mole rats, bowhead whales — evolution has
              given these species enhanced versions of the same defense pathways that exist in
              your body. The science of Peto&apos;s Paradox pointed to natural compounds that
              support these very pathways.
            </p>
            <p className="text-text leading-relaxed mb-6">
              TENACEA was born from this insight: <strong>we don&apos;t need to invent new defenses
              — we need to support the ones we already have.</strong> Every product is formulated
              to work alongside your healthcare provider&apos;s guidance, giving your body&apos;s
              innate immune intelligence the reinforcement it deserves.
            </p>
          </div>

          {/* Credentials Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-16 not-prose">
            {[
              { stat: "41+", label: "Years of Clinical Practice" },
              { stat: "50,000+", label: "Athletes Protected as Marathon Medical Director" },
              { stat: "FACEP", label: "Fellow, American College of Emergency Physicians" },
              { stat: "FAAP", label: "Fellow, American Academy of Pediatrics" },
              { stat: "CBCP", label: "Certified Business Continuity Professional" },
              { stat: "Global", label: "USAID PREPARE Project Consultant" },
            ].map((item) => (
              <div
                key={item.label}
                className="group relative bg-white rounded-xl p-7 text-left border border-forest/10 shadow-md shadow-forest/5 hover:shadow-lg hover:border-gold/30 transition-all duration-300 overflow-hidden"
              >
                <div
                  className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gold via-gold-light to-gold/60"
                  aria-hidden
                />
                <div className="pl-4">
                  <p className="font-serif text-3xl sm:text-4xl font-bold text-navy tracking-tight group-hover:text-forest transition-colors">
                    {item.stat}
                  </p>
                  <p className="text-text-light text-sm mt-2 leading-snug border-t border-warm-gray pt-3">
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="relative py-24 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/mushroom-forest.jpg"
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-br from-forest-dark/92 via-navy/88 to-forest-dark/90"
            aria-hidden
          />
          <div className="absolute inset-0 bg-navy/25 mix-blend-multiply" aria-hidden />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-14">
            <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 shadow-xl">
              <p className="text-gold font-medium text-sm uppercase tracking-widest mb-3">Our Mission</p>
              <h3 className="font-serif text-2xl font-bold mb-4">
                Reinforce the Defenses You Already Have
              </h3>
              <p className="text-white/70 leading-relaxed">
                Your body&apos;s immune system is extraordinary — but it doesn&apos;t have to work alone.
                TENACEA exists to provide physician-formulated, nature-inspired support for
                your built-in cellular defenses. We believe in working alongside conventional
                care, not apart from it — giving your body every advantage.
              </p>
            </div>
            <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 shadow-xl">
              <p className="text-gold font-medium text-sm uppercase tracking-widest mb-3">Our Vision</p>
              <h3 className="font-serif text-2xl font-bold mb-4">
                A World Where Every Body Has Its Best Defense
              </h3>
              <p className="text-white/70 leading-relaxed">
                We envision a future where no one faces their health challenges without every
                tool available. Through rigorous science, compassionate care, and unwavering quality,
                TENACEA aims to become the most trusted name in immune and cellular support —
                a partner in your wellness journey, alongside your healthcare team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold text-forest-dark mb-4">
            Explore What Nature Has to Offer
          </h2>
          <p className="text-text-light text-lg mb-8">
            Discover the published research behind TENACEA&apos;s nature-inspired approach
            to cellular health and immune support.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/science"
              className="bg-forest text-white px-8 py-3.5 rounded-full font-semibold hover:bg-forest-light transition-colors text-sm"
            >
              The Science
            </Link>
            <Link
              href="/products"
              className="border border-forest text-forest px-8 py-3.5 rounded-full font-semibold hover:bg-forest/5 transition-colors text-sm"
            >
              View Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
