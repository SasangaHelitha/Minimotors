"use client";

import Link from "next/link";
import { useState } from "react";
import { products } from "@/lib/products";
import { addToCart } from "@/lib/cart";

export default function ProductGrid() {
  const [message, setMessage] = useState("");

  function handleAddToCart(product: (typeof products)[number]) {
    addToCart(product);
    setMessage(`${product.name} added to cart`);

    setTimeout(() => {
      setMessage("");
    }, 2500);
  }

  return (
    <section
      id="new-arrivals"
      className="relative bg-gradient-to-b from-[#eaf5ff] via-[#f3f7fb] to-[#f8fafc] px-4 py-16 md:px-6 md:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-[#ff6a00]">
              Fresh Drops
            </p>
            <h2 className="mt-2 text-3xl font-black text-[#11213a] md:text-4xl">
              New Arrivals
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#5f6f89] md:text-base">
              A bold Hot Wheels inspired storefront with collectible energy,
              clean product cards, and a brighter color system that matches your
              new artwork.
            </p>
          </div>
        </div>

        <div id="shop" className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <Link href={`/product/${product.slug}`} key={product.id}>
              <article className="group h-full overflow-hidden rounded-[28px] border border-blue-100/70 bg-white/85 p-4 shadow-lg shadow-blue-100/30 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:bg-white hover:shadow-2xl hover:shadow-orange-200/30">
                <div className="relative mb-4 overflow-hidden rounded-[22px] bg-gradient-to-b from-[#e7f2ff] to-[#d7eaff] p-3">
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-[#ff6a00] px-3 py-1 text-xs font-black uppercase tracking-wide text-white">
                    {product.badge}
                  </span>

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-[260px] w-full object-contain transition duration-300 group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a7cff]/8 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                </div>

                <h3 className="text-lg font-black text-[#11213a]">
                  {product.name}
                </h3>

                <p className="mt-2 text-xl font-black text-[#0a7cff]">
                  LKR {product.price.toLocaleString()}
                </p>

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleAddToCart(product);
                  }}
                  className="mt-4 w-full rounded-full bg-[#ff6a00] py-3 text-sm font-black text-white transition hover:bg-[#f04f00]"
                >
                  Add to Cart
                </button>
              </article>
            </Link>
          ))}
        </div>
      </div>

      {message && (
        <div className="fixed bottom-5 right-5 z-50 max-w-xs rounded-2xl bg-[#11213a] px-5 py-4 text-sm font-bold text-white shadow-2xl">
          {message}
        </div>
      )}
    </section>
  );
}