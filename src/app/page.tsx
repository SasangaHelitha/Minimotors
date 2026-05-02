import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProductGrid from "@/components/ProductGrid";

export default function Home() {
  return (
    <main className="bg-[#f3f7fb]">
      <Navbar />
      <Hero />
      <ProductGrid />
    </main>
  );
}