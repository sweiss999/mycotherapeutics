export default function ResearchPage() {
  const studies = [
    {
      id: 1,
      title: "TP53 Copy Number Variation Across Species",
      journal: "JAMA, 2015",
      finding:
        "Elephants carry 20 copies of the TP53 gene compared to one copy in humans. TP53 encodes p53, a protein that monitors cellular DNA integrity. Elephant cells demonstrate a significantly enhanced apoptotic response to DNA damage.",
      category: "Animal Genomics",
    },
    {
      id: 2,
      title: "LIF6 Gene Reactivation in Elephants",
      journal: "Cell Reports, 2016",
      finding:
        "Elephants re-evolved a functional copy of the LIF6 gene, which triggers mitochondrial apoptosis when activated by p53 in response to DNA damage \u2014 a unique cellular cleanup mechanism not present in humans.",
      category: "Molecular Biology",
    },
    {
      id: 3,
      title: "High-Molecular-Weight Hyaluronan in Naked Mole Rats",
      journal: "Nature, 2013",
      finding:
        "Naked mole rats produce hyaluronan five times larger than human and mouse variants. This HMW-HA mediates \u2018early contact inhibition,\u2019 a mechanism that maintains orderly cell growth. Removing HMW-HA abolished this protective property.",
      category: "Animal Molecular Study",
    },
    {
      id: 4,
      title: "Bowhead Whale Genome \u2014 Longevity and DNA Repair",
      journal: "Cell Reports, 2015",
      finding:
        "Bowhead whale genomes show unique adaptations in DNA repair genes (ERCC1, ERCC3), a duplicated PCNA gene, and enhanced FOXO3 expression \u2014 associated with their exceptional 200+ year lifespan and cellular resilience.",
      category: "Genomic Analysis",
    },
    {
      id: 5,
      title: "PSK (Turkey Tail Polysaccharide) \u2014 Immune Modulation Meta-Analysis",
      journal: "Multiple Randomized Controlled Trials",
      finding:
        "Meta-analysis of 8 randomized controlled trials encompassing 8,009 patients demonstrated statistically significant immune modulation outcomes (HR 0.88, P=0.018) when PSK was used as an adjunct to standard care protocols.",
      category: "8,009 Patients",
    },
    {
      id: 6,
      title: "PSK and Long-Term Immune Outcomes",
      journal: "Japanese Clinical Study",
      finding:
        "In a study of 751 patients, the group receiving PSK alongside standard care showed 73% five-year positive outcomes compared to 60% in the control group, supporting PSK\u2019s role in immune system modulation.",
      category: "751 Patients",
    },
    {
      id: 7,
      title: "PSK and Immune Function in Gastrointestinal Health",
      journal: "Multiple Randomized Controlled Trials",
      finding:
        "Analysis of 1,094 patients demonstrated a 5-year overall odds ratio of 0.71 (P=0.006) for improved outcomes, indicating meaningful immune support benefit as an adjunctive supplement.",
      category: "1,094 Patients",
    },
    {
      id: 8,
      title: "Astragalus \u2014 Immune Support and Bone Marrow Protection",
      journal: "34 Randomized Controlled Trials",
      finding:
        "Meta-analysis of 34 RCTs demonstrated that Astragalus-based preparations supported immune function and provided bone marrow protection, helping maintain healthy blood cell production during physiological stress.",
      category: "34 RCTs",
    },
    {
      id: 9,
      title: "Turkey Tail and Natural Killer Cell Activity \u2014 NIH-Funded",
      journal: "NIH Phase I Clinical Trial",
      finding:
        "NIH-funded Phase I trial demonstrated that Turkey Tail (Trametes versicolor) supplementation was safe and enhanced natural killer cell activity, supporting innate immune function.",
      category: "Phase I Trial",
    },
    {
      id: 10,
      title: "Maitake D-Fraction \u2014 Immune Response Enhancement",
      journal: "Kodama et al.",
      finding:
        "Maitake D-Fraction demonstrated immune-enhancing properties when combined with standard care, with immune response rates improving from 12% to 28% in the combination group.",
      category: "Clinical Study",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-forest-dark to-navy py-20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-light font-medium text-sm uppercase tracking-widest mb-4">Published Research</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight mb-6">
            The Evidence Behind <span className="text-gold">Our Ingredients</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            TENACEA&apos;s formulations are grounded in published, peer-reviewed scientific
            research. Below is a selection of key studies on the ingredients we use.
          </p>
        </div>
      </section>

      {/* Important Notice */}
      <section className="bg-cream py-6">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-text-light text-sm">
            This page presents published research for educational purposes only.
            It is not medical advice and does not constitute product claims.
          </p>
        </div>
      </section>

      {/* Studies */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {studies.map((study) => (
              <div
                key={study.id}
                className="bg-white rounded-xl border border-forest/10 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-forest/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-forest font-serif font-bold text-sm">{study.id}</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-forest-dark mb-1">
                      {study.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 mb-3">
                      <span className="text-xs bg-navy/10 text-navy px-2.5 py-1 rounded-full font-medium">
                        {study.journal}
                      </span>
                      <span className="text-xs bg-gold/10 text-gold px-2.5 py-1 rounded-full font-medium">
                        {study.category}
                      </span>
                    </div>
                    <p className="text-text-light text-sm leading-relaxed">{study.finding}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-warm-gray">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-text-light text-xs leading-relaxed font-bold">
            These statements have not been evaluated by the Food and Drug Administration.
            TENACEA products are dietary supplements and are not intended to diagnose, treat,
            cure, or prevent any disease.
          </p>
          <p className="text-text-light text-xs leading-relaxed mt-2">
            The studies listed above are published, peer-reviewed research presented for
            educational purposes only. Always consult your healthcare provider before
            beginning any supplement regimen.
          </p>
        </div>
      </section>
    </>
  );
}
