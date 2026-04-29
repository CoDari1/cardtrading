'use client';

import { useCart } from "@/app/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import Header from "@/app/components/Header";
import { useState, useEffect } from "react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, total } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white">
        <Header />
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <div className="text-8xl mb-6">🛒</div>
          <h1 className="text-5xl font-black mb-4">Your Cart is Empty</h1>
          <p className="text-gray-400 text-xl mb-8">Start adding some premium cards to get started!</p>
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl font-bold text-lg transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/40"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-black mb-12">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item._id}
                  className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 flex gap-6 hover:border-blue-500/50 transition-colors"
                >
                  {/* Image */}
                  <div className="w-24 h-32 bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                    {item.image ? (
                      <Image
                        src={urlFor(item.image).url()}
                        alt={item.title}
                        width={96}
                        height={128}
                        sizes="96px"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-500">🎴</div>
                    )}
                  </div>

                  {/* Item Details */}
                  <div className="flex-grow">
                    <Link
                      href={`/card/${item.slug}`}
                      className="text-xl font-bold text-white hover:text-blue-400 transition-colors"
                    >
                      {item.title}
                    </Link>
                    <p className="text-2xl font-black text-blue-400 mt-2">${item.price.toFixed(2)}</p>
                  </div>

                  {/* Quantity & Remove */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeItem(item._id)}
                      className="text-sm px-3 py-1 bg-red-600/20 text-red-400 hover:bg-red-600/40 rounded border border-red-600/50 transition-all"
                    >
                      Remove
                    </button>
                    <div className="flex items-center gap-3 bg-gray-900 rounded-lg p-2">
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        className="px-3 py-1 hover:bg-gray-800 rounded transition-colors font-bold"
                      >
                        −
                      </button>
                      <span className="px-4 font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-gray-800 rounded transition-colors font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={clearCart}
              className="mt-8 px-6 py-2 text-red-400 hover:text-red-300 border border-red-600/50 hover:border-red-600 rounded-lg transition-all"
            >
              Clear Cart
            </button>
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 rounded-xl p-8 sticky top-32">
              <h2 className="text-2xl font-black mb-6">Order Summary</h2>

              <div className="space-y-4 mb-8 pb-8 border-b border-gray-700/50">
                <div className="flex justify-between">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="font-bold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Shipping</span>
                  <span className="font-bold">$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Tax</span>
                  <span className="font-bold">$0.00</span>
                </div>
              </div>

              <div className="flex justify-between mb-8 text-xl">
                <span className="font-black">Total</span>
                <span className="font-black text-blue-400">${total.toFixed(2)}</span>
              </div>

              <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl font-bold text-lg transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/40 mb-4">
                Proceed to Checkout
              </button>

              <Link
                href="/"
                className="w-full block text-center py-3 border border-gray-700 hover:border-blue-500 rounded-xl font-semibold transition-all hover:bg-gray-800"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800/50 bg-gray-900/50 backdrop-blur-md mt-24">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <p className="text-gray-500 text-sm text-center">© 2026 Cardsies. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

