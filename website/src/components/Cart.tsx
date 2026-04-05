"use client";

import { useCart, type CartItem } from "./CartProvider";

export default function Cart({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { items, removeItem, updateQuantity, total } = useCart();

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" onClick={onClose} />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
            <h2 className="text-lg font-serif font-bold text-forest-dark">Your Cart</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <svg className="w-16 h-16 text-gray-200 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                <p className="text-text-light text-sm">Your cart is empty</p>
                <button onClick={onClose} className="mt-4 text-forest font-medium text-sm hover:underline">
                  Continue Shopping
                </button>
              </div>
            ) : (
              <ul className="space-y-4">
                {items.map((item: CartItem) => (
                  <li key={item.id} className="flex gap-4 bg-cream rounded-xl p-4">
                    <div className="w-16 h-16 bg-forest/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-forest font-serif font-bold text-xs">{item.name.split(" ").pop()}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm text-text truncate">{item.name}</h3>
                      <p className="text-gold font-semibold text-sm mt-0.5">${item.price}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center text-sm hover:border-forest transition-colors"
                        >
                          -
                        </button>
                        <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center text-sm hover:border-forest transition-colors"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto text-red-400 hover:text-red-600 text-xs transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-gray-100 px-6 py-5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-text-light text-sm">Subtotal</span>
                <span className="text-lg font-serif font-bold text-forest-dark">${total.toFixed(2)}</span>
              </div>
              <button className="w-full bg-forest text-white py-3.5 rounded-full font-semibold hover:bg-forest-light transition-colors text-sm">
                Proceed to Checkout
              </button>
              <p className="text-xs text-text-light text-center">
                Secure checkout powered by Stripe
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
