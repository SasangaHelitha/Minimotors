export function getCart() {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

export function addToCart(product: any) {
  const cart = getCart();
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  // notify UI
  window.dispatchEvent(new Event("cartUpdated"));
}

export function getCartCount() {
  return getCart().length;
}