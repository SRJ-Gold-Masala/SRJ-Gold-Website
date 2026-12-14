import { HomeClient } from "@/components/sections/HomeClient";
import { getProducts } from "@/lib/products";

// Revalidate every 60 s (ISR) — fast page, data always fresh
export const revalidate = 60;

export default async function HomePage() {
  const products = await getProducts();
  return <HomeClient products={products} />;
}
