export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-forest-dark to-forest py-20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-light font-medium text-sm uppercase tracking-widest mb-4">Get in Touch</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight mb-6">
            We&apos;d Love to <span className="text-gold">Hear From You</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Whether you have a question about our products, want to learn more about 
            practitioner partnerships, or just want to say hello.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h3 className="font-serif text-xl font-bold text-forest-dark mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-forest mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-text">Email</p>
                      <a href="mailto:hello@tenacea.com" className="text-sm text-forest hover:text-forest-light transition-colors">
                        hello@tenacea.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-forest mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-text">Location</p>
                      <p className="text-sm text-text-light">New York, NY</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-cream rounded-xl p-6 border border-forest/5">
                <h4 className="font-serif text-lg font-bold text-forest-dark mb-2">
                  For Healthcare Practitioners
                </h4>
                <p className="text-text-light text-sm leading-relaxed mb-3">
                  Interested in offering TENACEA Professional to your patients? 
                  Contact us about our practitioner partnership program.
                </p>
                <a
                  href="mailto:practitioners@tenacea.com"
                  className="text-forest font-semibold text-sm hover:text-forest-light transition-colors"
                >
                  practitioners@tenacea.com
                </a>
              </div>

              <div className="bg-cream rounded-xl p-6 border border-forest/5">
                <h4 className="font-serif text-lg font-bold text-forest-dark mb-2">
                  Media &amp; Press
                </h4>
                <p className="text-text-light text-sm leading-relaxed mb-3">
                  For media inquiries, interviews, or press materials.
                </p>
                <a
                  href="mailto:press@tenacea.com"
                  className="text-forest font-semibold text-sm hover:text-forest-light transition-colors"
                >
                  press@tenacea.com
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <form className="bg-white rounded-2xl border border-forest/10 p-8">
                <h3 className="font-serif text-xl font-bold text-forest-dark mb-6">Send Us a Message</h3>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-1.5">First Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest text-sm"
                      placeholder="Stuart"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-1.5">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest text-sm"
                      placeholder="Weiss"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-text mb-1.5">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest text-sm"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-text mb-1.5">Subject</label>
                  <select className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest text-sm text-text-light">
                    <option>General Inquiry</option>
                    <option>Product Question</option>
                    <option>Practitioner Partnership</option>
                    <option>Press / Media</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-text mb-1.5">Message</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest text-sm resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-forest text-white py-3 rounded-full font-semibold hover:bg-forest-light transition-colors text-sm"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
