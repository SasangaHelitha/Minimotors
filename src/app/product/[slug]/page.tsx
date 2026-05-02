import Link from "next/link";
import { products } from "@/lib/products";
import AddToCartButton from "@/components/AddToCartButton";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7fbff] px-6 text-[#11213a]">
        Product not found
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f7fbff] to-[#eef7ff] px-4 py-24 md:px-6">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-6 inline-block rounded-full bg-white px-4 py-2 text-sm font-bold text-[#0a7cff] shadow hover:bg-[#eaf5ff]"
        >
          ← Back to shop
        </Link>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-[30px] border border-blue-100 bg-white p-6 shadow-xl shadow-blue-100/40">
            <div className="rounded-[24px] bg-gradient-to-b from-[#eef7ff] to-[#dceeff] p-6">
              <img
                src={product.image}
                alt={product.name}
                className="mx-auto max-h-[480px] w-full object-contain"
              />
            </div>
          </div>

          <div className="rounded-[30px] border border-blue-100 bg-white p-6 shadow-xl shadow-blue-100/40 md:p-8">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-[#ff6a00]">
              Hot Wheels collectible
            </p>

            <h1 className="mt-3 text-3xl font-black text-[#11213a] md:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-3xl font-black text-[#0a7cff]">
              LKR {product.price.toLocaleString()}
            </p>

            <p className="mt-6 text-base leading-7 text-[#5f6f89]">
              {product.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <AddToCartButton product={product} />

              <Link
                href="/cart"
                className="rounded-full border border-[#0a7cff]/20 bg-[#eef7ff] px-6 py-3 text-center text-sm font-black text-[#0a7cff] transition hover:bg-[#dceeff]"
              >
                Go to Cart
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}