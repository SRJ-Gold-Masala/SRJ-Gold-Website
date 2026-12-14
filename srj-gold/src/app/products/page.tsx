import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { ProductsClient } from "./ProductsClient";
import { getProducts } from "@/lib/products";

export const revalidate = 60;
export const metadata   = { title: "Products" };

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <>
      <Nav />
      <ProductsClient products={products} />
      <Footer />
    </>
  );
}
