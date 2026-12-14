import { versioned } from "@/components/ui/ProductPhoto";
import { getProducts, getProductBySlug } from "@/lib/products";
import { notFound } from "next/navigation";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { ProductDetail } from "./ProductDetail";

export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const p = await getProductBySlug(params.slug);

  if (!p) {
    return {
      title: "Product",
    };
  }

  const imageUrl = `https://srjgoldmasala.in${versioned(p.imageUrl)}`;

  return {
    title: p.name,
    description:
      p.description ||
      `Buy premium ${p.name} from SRJ Gold Masala. Stone-ground Indian spices with authentic flavour.`,

    alternates: {
      canonical: `https://srjgoldmasala.in/products/${p.slug}`,
    },

    openGraph: {
      title: `${p.name} | SRJ Gold Masala`,
      description:
        p.description ||
        `Premium ${p.name} by SRJ Gold Masala`,
      url: `https://srjgoldmasala.in/products/${p.slug}`,
      images: [
        {
          url: imageUrl,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: `${p.name} | SRJ Gold Masala`,
      description:
        p.description ||
        `Premium ${p.name}`,
      images: [imageUrl],
    },
  };
}

export default async function ProductPage({ params }: { params: { slug:string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();
  return (
    <>
      <Nav />
      <ProductDetail product={product} />
      <Footer />
    </>
  );
}
