"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  slug: string;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(savedCart);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  function removeItem(indexToRemove: number) {
    const updatedCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f7fbff] to-[#eef7ff] px-4 py-24 md:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-[#ff6a00]">
              Your collection
            </p>
            <h1 className="mt-2 text-4xl font-black text-[#11213a]">
              Your Cart
            </h1>
          </div>

          <Link
            href="/"
            className="rounded-full bg-white px-5 py-3 text-sm font-black text-[#0a7cff] shadow hover:bg-[#eaf5ff]"
          >
            Continue shopping
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-[28px] border border-blue-100 bg-white p-8 text-center shadow-lg shadow-blue-100/30">
            <p className="text-lg font-semibold text-[#5f6f89]">
              Your cart is empty.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {cart.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="flex flex-col gap-4 rounded-[28px] border border-blue-100 bg-white p-4 shadow-lg shadow-blue-100/30 sm:flex-row sm:items-center"
              >
                <div className="rounded-[20px] bg-gradient-to-b from-[#eef7ff] to-[#dceeff] p-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-24 object-contain"
                  />
                </div>

                <div className="flex-1">
                  <h2 className="text-lg font-black text-[#11213a]">
                    {item.name}
                  </h2>
                  <p className="mt-1 text-[#0a7cff] font-black">
                    LKR {item.price.toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={() => removeItem(index)}
                  className="rounded-full bg-[#ff6a00] px-5 py-3 text-sm font-black text-white transition hover:bg-[#f04f00]"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="rounded-[28px] border border-blue-100 bg-white p-6 shadow-xl shadow-blue-100/30">
              <div className="flex items-center justify-between">
                <p className="text-lg font-black text-[#11213a]">Total</p>
                <p className="text-3xl font-black text-[#0a7cff]">
                  LKR {total.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}