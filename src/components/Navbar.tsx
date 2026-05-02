"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getCartCount } from "@/lib/cart";

export default function Navbar() {
  const [count, setCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setCount(getCartCount());

    const updateCart = () => {
      setCount(getCartCount());
    };

    window.addEventListener("cartUpdated", updateCart);

    return () => {
      window.removeEventListener("cartUpdated", updateCart);
    };
  }, []);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-blue-100 bg-white/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <Link href="/" className="flex flex-col" onClick={() => setMenuOpen(false)}>
          <h1 className="text-xl font-black leading-none md:text-2xl">
            <span className="text-[#0a7cff]">MINI</span>
            <span className="text-[#ff6a00]">MOTORS</span>
          </h1>
          <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.28em] text-[#5f6f89] md:text-xs">
            Collect. Play. Chill.
          </span>
        </Link>

        {/* Desktop menu */}
        <div className="hidden items-center gap-8 text-sm font-semibold text-[#23406b] md:flex">
          <Link href="/" className="transition hover:text-[#0a7cff]">
            Home
          </Link>
          <a href="#shop" className="transition hover:text-[#0a7cff]">
            Shop
          </a>
          <a href="#new-arrivals" className="transition hover:text-[#0a7cff]">
            New Arrivals
          </a>
        </div>

        <div className="hidden md:block">
          <Link
            href="/cart"
            className="rounded-full bg-[#ff6a00] px-5 py-2 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-[#f04f00]"
          >
            Cart ({count})
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-black text-[#0a7cff] shadow-sm md:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="border-t border-blue-100 bg-white px-4 py-4 shadow-xl md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl bg-[#eef7ff] px-4 py-3 text-sm font-black text-[#11213a]"
            >
              Home
            </Link>

            <a
              href="#shop"
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl bg-[#eef7ff] px-4 py-3 text-sm font-black text-[#11213a]"
            >
              Shop
            </a>

            <a
              href="#new-arrivals"
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl bg-[#eef7ff] px-4 py-3 text-sm font-black text-[#11213a]"
            >
              New Arrivals
            </a>

            <Link
              href="/cart"
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl bg-[#ff6a00] px-4 py-3 text-sm font-black text-white"
            >
              Cart ({count})
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}