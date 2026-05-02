export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  badge: string;
  slug: string;
  description: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "TV Series Batmobile",
    price: 6950,
    image: "/images/tv_series_batmobile.webp",
    badge: "New",
    slug: "tv-series-batmobile",
    description:
      "Premium Hot Wheels collectible. Perfect for collectors and Batman fans.",
  },
  {
    id: 2,
    name: "Modern Batmobile",
    price: 6750,
    image: "/images/modern_batmobile.webp",
    badge: "New",
    slug: "modern-batmobile",
    description:
      "A sleek Batmobile collectible with a modern aggressive design.",
  },
  {
    id: 3,
    name: "Chevy Blazer Custom",
    price: 7250,
    image: "/images/chevy_blazer_custom.webp",
    badge: "New",
    slug: "chevy-blazer-custom",
    description:
      "A bold Chevy Blazer custom model for diecast collectors.",
  },
  {
    id: 4,
    name: "BMW 2002",
    price: 6900,
    image: "/images/bmw_2002.webp",
    badge: "New",
    slug: "bmw-2002",
    description:
      "Classic BMW 2002 Hot Wheels model with clean collector appeal.",
  },
];