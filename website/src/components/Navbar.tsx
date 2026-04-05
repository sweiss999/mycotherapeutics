"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import TranslateDropdown from "./TranslateDropdown";

export default function Navbar({ onCartOpen }: { onCartOpen: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Dr. Stu" },
    { href: "/science", label: "The Science" },
    { href: "/products", label: "Products" },
    { href: "/research", label: "Research" },
    { href: "/podcast", label: "Podcast" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-md border-b border-forest/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/tenacea-logo.png"
              alt="TENACEA"
              width={160}
              height={48}
              className="h-12 w-auto"
              priority
            />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-text-light hover:text-forest transition-colors rounded-lg hover:bg-forest/5"
              >
                {link.label}
              </Link>
            ))}
            <TranslateDropdown />
            <button
              onClick={onCartOpen}
              className="ml-4 bg-forest text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-forest-light transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              Cart
            </button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-forest/5"
          >
            <svg className="w-6 h-6 text-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-forest/10 px-4 py-4 space-y-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 text-sm font-medium text-text-light hover:text-forest hover:bg-forest/5 rounded-lg transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-3 px-4 py-3">
            <TranslateDropdown />
            <span className="text-sm text-text-light">Translate</span>
          </div>
          <button
            onClick={() => { onCartOpen(); setMobileOpen(false); }}
            className="w-full mt-2 bg-forest text-white px-5 py-3 rounded-full text-sm font-semibold hover:bg-forest-light transition-colors"
          >
            View Cart
          </button>
        </div>
      )}
    </nav>
  );
}
