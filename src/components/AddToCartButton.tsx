"use client";

import { useState } from "react";
import { addToCart } from "@/lib/cart";
import type { Product } from "@/lib/products";

type AddToCartButtonProps = {
  product: Product;
};

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const [message, setMessage] = useState("");

  function handleAddToCart() {
    addToCart(product);
    setMessage(`${product.name} added to cart`);

    setTimeout(() => {
      setMessage("");
    }, 2500);
  }

  return (
    <>
      <button
        onClick={handleAddToCart}
        className="rounded-full bg-[#ff6a00] px-6 py-3 text-sm font-black text-white transition hover:bg-[#f04f00]"
      >
        Add to Cart
      </button>

      {message && (
        <div className="fixed bottom-5 right-5 z-50 max-w-xs rounded-2xl bg-[#11213a] px-5 py-4 text-sm font-bold text-white shadow-2xl">
          {message}
        </div>
      )}
    </>
  );
}