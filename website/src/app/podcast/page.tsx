import Link from "next/link";

const episodes = [
  {
    id: 1,
    title: "What Is Peto\u2019s Paradox \u2014 and Why Should You Care?",
    description:
      "Dr. Stu introduces the remarkable observation that the largest animals rarely develop cellular problems \u2014 and what that means for human health.",
    duration: "3 min",
    date: "Coming Soon",
  },
  {
    id: 2,
    title: "The Elephant in the Room: 20 Copies of a Guardian Gene",
    description:
      "Elephants have 20 copies of a gene that humans have just one of. Dr. Stu explains what this means for cellular defense.",
    duration: "3 min",
    date: "Coming Soon",
  },
  {
    id: 3,
    title: "Why Naked Mole Rats Almost Never Get Sick",
    description:
      "These unusual rodents live 10x longer than mice with remarkable cellular health. The secret? A compound five times larger than ours.",
    duration: "2 min",
    date: "Coming Soon",
  },
  {
    id: 4,
    title: "The 200-Year-Old Whale: Lessons in Cellular Resilience",
    description:
      "Bowhead whales live for centuries with trillions of cells. Dr. Stu explores their extraordinary DNA repair mechanisms.",
    duration: "3 min",
    date: "Coming Soon",
  },
  {
    id: 5,
    title: "Turkey Tail: The Most-Studied Medicinal Mushroom",
    description:
      "With studies involving over 8,000 patients, Turkey Tail has the strongest clinical evidence of any medicinal mushroom. Here\u2019s what the science shows.",
    duration: "3 min",
    date: "Coming Soon",
  },
  {
    id: 6,
    title: "Why We Chose These 5 Mushrooms",
    description:
      "Dr. Stu breaks down the science behind TENACEA\u2019s core mushroom blend and how each one supports a different aspect of immune function.",
    duration: "3 min",
    date: "Coming Soon",
  },
];

export default function PodcastPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-forest-dark to-forest py-20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-light font-medium text-sm uppercase tracking-widest mb-4">Listen &amp; Learn</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight mb-6">
            Dr. Stu&apos;s{" "}
            <span className="text-gold">Cellular Health Minute</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Short, science-based episodes exploring the fascinating world of cellular 
            health, mushroom science, and what we can learn from nature&apos;s most resilient species.
          </p>
        </div>
      </section>

      {/* Subscribe */}
      <section className="bg-cream py-8 border-b border-forest/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-text-light text-sm mb-4">Subscribe on your favorite platform</p>
          <div className="flex flex-wrap justify-center gap-4">
            {["Apple Podcasts", "Spotify", "YouTube", "Google Podcasts"].map((platform) => (
              <button
                key={platform}
                className="px-5 py-2 bg-white border border-forest/10 rounded-full text-sm font-medium text-forest hover:bg-forest hover:text-white transition-colors"
              >
                {platform}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Episodes */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-bold text-forest-dark mb-8">Upcoming Episodes</h2>
          <div className="space-y-4">
            {episodes.map((ep) => (
              <div
                key={ep.id}
                className="bg-white rounded-xl border border-forest/10 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-forest" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs bg-gold/10 text-gold px-2.5 py-0.5 rounded-full font-medium">
                        Episode {ep.id}
                      </span>
                      <span className="text-xs text-text-light">{ep.duration}</span>
                      <span className="text-xs text-text-light">{ep.date}</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-forest-dark mb-1">{ep.title}</h3>
                    <p className="text-text-light text-sm leading-relaxed">{ep.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notify */}
      <section className="py-16 bg-forest-dark text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4">
            Be the First to Listen
          </h2>
          <p className="text-white/70 mb-8">
            Sign up to get notified when new episodes drop and receive exclusive 
            content from Dr. Stu.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-gold text-sm"
            />
            <button className="bg-gold text-forest-dark px-8 py-3.5 rounded-full font-semibold hover:bg-gold-light transition-colors text-sm whitespace-nowrap">
              Notify Me
            </button>
          </form>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-warm-gray">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-text-light text-xs leading-relaxed">
            The content of this podcast is for educational purposes only and does not 
            constitute medical advice. Consult your healthcare provider for guidance 
            specific to your health situation.
          </p>
        </div>
      </section>
    </>
  );
}
