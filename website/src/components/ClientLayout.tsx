"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";
import { CartProvider } from "@/components/CartProvider";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>
      <Navbar onCartOpen={() => setCartOpen(true)} />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </CartProvider>
  );
}
