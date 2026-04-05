import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-forest-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <h3 className="font-serif text-2xl font-bold text-gold mb-4">TENACEA</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Premium nutraceuticals rooted in nature and backed by science. Supporting your body&apos;s
              innate cellular health.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gold-light text-sm uppercase tracking-wider mb-4">Navigate</h4>
            <ul className="space-y-2.5">
              {[
                { href: "/about", label: "About Dr. Stu" },
                { href: "/science", label: "The Science" },
                { href: "/products", label: "Products" },
                { href: "/podcast", label: "Podcast" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/60 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gold-light text-sm uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2.5">
              {[
                { href: "/faq", label: "FAQ" },
                { href: "/contact", label: "Contact Us" },
                { href: "/research", label: "Research" },
                { href: "/professional", label: "For Practitioners" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/60 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gold-light text-sm uppercase tracking-wider mb-4">Connect</h4>
            <ul className="space-y-2.5">
              {/* TODO: Add real social media URLs before launch */}
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition-colors">Instagram</a></li>
              {/* TODO: Add real social media URLs before launch */}
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition-colors">YouTube</a></li>
              {/* TODO: Add real social media URLs before launch */}
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition-colors">Facebook</a></li>
              {/* TODO: Verify hello@tenacea.com is live, routed, and monitored before launch */}
              <li><a href="mailto:hello@tenacea.com" className="text-white/60 hover:text-white text-sm transition-colors">hello@tenacea.com</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <p className="text-white/50 text-xs leading-relaxed mb-4 font-bold">
            *These statements have not been evaluated by the Food and Drug Administration. 
            This product is not intended to diagnose, treat, cure, or prevent any disease. 
            Consult your healthcare provider before starting any supplement regimen.
          </p>
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} Mycotherapeutics Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
