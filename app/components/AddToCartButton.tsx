'use client';

import { useCart, CartItem } from "@/app/context/CartContext";
import { useState } from "react";

interface AddToCartButtonProps {
  card: Omit<CartItem, 'quantity'>;
  isInStock: boolean;
}

export default function AddToCartButton({ card, isInStock }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(card);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={!isInStock}
      className={`py-4 px-8 rounded-xl font-bold text-lg transition-all duration-300 mb-8 tracking-wide uppercase ${
        !isInStock
          ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
          : added
          ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:shadow-2xl hover:shadow-green-500/40 scale-100'
          : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white hover:shadow-2xl hover:shadow-blue-500/40 hover:scale-105'
      }`}
    >
      {isInStock ? (added ? '✅ Added to Cart!' : '🛒 Add to Cart') : 'Out of Stock'}
    </button>
  );
}

