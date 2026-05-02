import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden pt-24 md:pt-28">
      {/* Mobile hero image */}
      <img
        src="/images/hero-mobile.png"
        alt="Hot Wheels Sri Lanka mobile hero"
        className="absolute inset-0 h-full w-full object-cover md:hidden"
      />

      {/* Desktop hero image */}
      <img
        src="/images/hero-desktop.png"
        alt="Hot Wheels Sri Lanka desktop hero"
        className="absolute inset-0 hidden h-full w-full object-cover md:block"
      />

      {/* Soft overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-white/10 md:bg-gradient-to-r md:from-white/14 md:via-white/6 md:to-transparent" />

      <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl items-center px-4 pb-12 pt-8 md:px-6">
        <div className="w-full max-w-3xl">
          <div className="relative overflow-hidden rounded-[34px] border border-white/45 bg-white/22 p-5 shadow-2xl shadow-black/10 backdrop-blur-[10px] md:p-8">
            {/* top glow */}
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-r from-[#ff6a00]/18 via-white/10 to-[#0a7cff]/10" />

            {/* small brand tag */}
            <div className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[#ff6a00]/95 px-4 py-2 shadow-lg shadow-orange-500/25">
              <span className="h-2.5 w-2.5 rounded-full bg-white" />
              <p className="text-[11px] font-black uppercase tracking-[0.24em] text-white md:text-xs">
                MINIMOTORS.LK
              </p>
            </div>

            {/* headline */}
            <div className="relative z-10 mt-5 rounded-[26px] border border-white/35 bg-white/30 p-4 shadow-lg shadow-black/5 backdrop-blur-sm md:p-5">
              <h1 className="text-3xl font-black leading-[1] text-[#0f2342] md:text-5xl">
                <span className="block">Cheapest Hot Wheels</span>
                <span className="mt-1 block text-[#0a7cff]">in Sri Lanka</span>
              </h1>

              <div className="mt-4 inline-flex rounded-2xl bg-[#ff6a00] px-4 py-3 shadow-lg shadow-orange-500/25">
                <p className="text-2xl font-black leading-none text-white md:text-4xl">
                  Starting from Rs. 799
                </p>
              </div>
            </div>

            {/* description */}
            <div className="relative z-10 mt-4 rounded-[22px] bg-white/24 p-4 backdrop-blur-sm">
              <p className="text-base leading-7 text-[#243653] md:text-lg">
                Collectible cars, fresh drops, and fan-favorite Hot Wheels
                models delivered across Sri Lanka.
              </p>
            </div>

            {/* buttons */}
            <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#new-arrivals"
                className="rounded-full bg-[#ff6a00] px-8 py-4 text-center text-base font-black text-white shadow-xl shadow-orange-500/25 transition hover:scale-[1.02] hover:bg-[#f04f00]"
              >
                Shop Hot Wheels
              </a>

              <Link
                href="/cart"
                className="rounded-full border border-white/60 bg-white/75 px-8 py-4 text-center text-base font-black text-[#11213a] shadow-lg shadow-black/5 transition hover:scale-[1.02] hover:bg-white"
              >
                View Cart
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}