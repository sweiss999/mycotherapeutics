import {
  PATENT_BASE_INGREDIENTS,
  PATENT_FOUNDATION_LABEL,
} from "@/lib/sunSoupPatent";

export default function ProfessionalPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-navy via-navy-light to-forest-dark py-20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-light font-medium text-sm uppercase tracking-widest mb-4">
            For Licensed Healthcare Practitioners
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight mb-6">
            TENACEA <span className="text-gold">Professional</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Our maximum-potency formulation, designed exclusively for use under 
            professional medical supervision.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-3xl font-bold text-forest-dark mb-6">
                Why a Practitioner-Only Formula?
              </h2>
              <p className="text-text leading-relaxed mb-4">
                TENACEA Professional includes ingredients with powerful benefits that also 
                carry potential for drug interactions. Curcumin with Piperine, for example, 
                can significantly affect CYP450 enzyme activity, potentially altering the 
                metabolism of certain medications.
              </p>
              <p className="text-text leading-relaxed mb-4">
                By making this formula available only through licensed healthcare practitioners, 
                we ensure that each patient receives personalized guidance on whether this 
                supplement is appropriate for their specific situation and current medications.
              </p>
              <p className="text-text leading-relaxed mb-8">
                This approach reflects Dr. Weiss&apos;s commitment to both efficacy and safety &mdash; 
                providing the most comprehensive support possible while maintaining the highest 
                standard of care.
              </p>

              <div className="bg-cream rounded-xl p-6 border border-forest/5">
                <h3 className="font-serif text-lg font-bold text-forest-dark mb-4">
                  Practitioner Benefits
                </h3>
                <ul className="space-y-3">
                  {[
                    "Wholesale pricing with attractive margins",
                    "Clinical support materials and dosing guidelines",
                    "Direct line to Dr. Weiss for clinical questions",
                    "Co-branded patient education materials",
                    "Priority access to new formulations",
                    "No minimum order quantities",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-text">
                      <svg className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className="bg-navy text-white rounded-2xl p-8 mb-8">
                <h3 className="font-serif text-xl font-bold text-gold mb-4">
                  Professional Formula Highlights
                </h3>
                <p className="text-white/60 text-sm uppercase tracking-wider mb-4">$75 / 90 capsules / 30-day supply</p>
                <p className="text-gold/90 text-xs font-semibold uppercase tracking-wide mb-2">
                  {PATENT_FOUNDATION_LABEL}
                </p>
                <ul className="space-y-2 mb-4 pb-4 border-b border-white/15">
                  {PATENT_BASE_INGREDIENTS.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-white/85">
                      <svg className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <ul className="space-y-3 mb-6">
                  {[
                    "Full 5-mushroom blend at maximum potency",
                    "Curcumin with Piperine complex — enhanced absorption",
                    "EGCG — decaffeinated green tea extract",
                    "Resveratrol — enhanced bioavailability",
                    "Sulforaphane — broccoli seed extract",
                    "Astragalus — standardized to astragalosides",
                    "3 capsules daily serving",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-white/80">
                      <svg className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Application Form */}
              <div className="bg-white rounded-2xl border border-forest/10 p-8">
                <h3 className="font-serif text-xl font-bold text-forest-dark mb-2">
                  Apply for Practitioner Access
                </h3>
                <p className="text-text-light text-sm mb-6">
                  Please provide your credentials and we&apos;ll set up your practitioner account 
                  within 48 hours.
                </p>
                <form className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text mb-1.5">Full Name</label>
                      <input type="text" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest/30 text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text mb-1.5">Credentials</label>
                      <input type="text" placeholder="MD, DO, ND, etc." className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest/30 text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-1.5">Practice Name</label>
                    <input type="text" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest/30 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-1.5">Email</label>
                    <input type="email" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest/30 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-1.5">NPI Number</label>
                    <input type="text" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest/30 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-1.5">
                      How do you plan to use TENACEA Professional?
                    </label>
                    <textarea rows={3} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest/30 text-sm resize-none" />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-navy text-white py-3 rounded-full font-semibold hover:bg-navy-light transition-colors text-sm"
                  >
                    Submit Application
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 bg-warm-gray">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-text-light text-xs leading-relaxed">
            TENACEA Professional is available exclusively to licensed healthcare practitioners. 
            Verification of credentials is required. These statements have not been evaluated 
            by the FDA. This product is not intended to diagnose, treat, cure, or prevent any disease.
          </p>
        </div>
      </section>
    </>
  );
}
