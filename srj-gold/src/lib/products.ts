import { db } from "@/lib/db";
import type { Product } from "@/types";

// Built-in catalogue. Used whenever the database can't be reached (or has
// no products yet), so the site — and its build — keep working without it.
// When the database is available, its products always win.
const STAMP = "2026-12-14T00:00:00.000Z";

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: "fallback-chilli", slug: "byadgi-chilli-powder", name: "Byadgi Chilli Powder",
    category: "GROUND_MASALA", weight: "100g", badge: "Premium",
    description: "Deep ruby colour, mild heat. Sourced from Byadgi, Karnataka — India's finest chilli variety. Ideal for gravies, biryanis and tandoori marinades.",
    imageUrl: "/images/products/chilli.jpeg", accentColor: "#8B0000",
    inStock: true, sortOrder: 1, createdAt: STAMP, updatedAt: STAMP,
  },
  {
    id: "fallback-turmeric", slug: "turmeric-powder", name: "Turmeric Powder",
    category: "GROUND_MASALA", weight: "100g", badge: "100% Pure",
    description: "Vibrant golden hue, earthy aroma. Sun-dried and stone-ground to preserve natural curcumin content and authentic flavour.",
    imageUrl: "/images/products/turmeric.jpeg", accentColor: "#B8860B",
    inStock: true, sortOrder: 2, createdAt: STAMP, updatedAt: STAMP,
  },
  {
    id: "fallback-coriander", slug: "coriander-powder", name: "Coriander Powder",
    category: "GROUND_MASALA", weight: "100g", badge: null,
    description: "Freshly ground, citrus-warm aroma. Essential base for curries, dals and spice blends. Stone-ground for maximum oil retention.",
    imageUrl: "/images/products/coriander.jpeg", accentColor: "#4A7C2F",
    inStock: true, sortOrder: 3, createdAt: STAMP, updatedAt: STAMP,
  },
  {
    id: "fallback-garam-masala", slug: "garam-masala", name: "Garam Masala",
    category: "BLENDED_MIX", weight: "100g", badge: "Rich Aroma",
    description: "A warm, aromatic blend of whole spices, roasted and stone-ground. Adds depth to curries, biryanis and everyday cooking.",
    imageUrl: "/images/products/garam-masala.jpeg", accentColor: "#5C3317",
    inStock: true, sortOrder: 4, createdAt: STAMP, updatedAt: STAMP,
  },
];

type Row = Omit<Product, "category" | "createdAt" | "updatedAt"> & {
  category: string; createdAt: Date; updatedAt: Date;
};

const toProduct = (p: Row): Product => ({
  ...p,
  category:  p.category as Product["category"],
  createdAt: p.createdAt.toISOString(),
  updatedAt: p.updatedAt.toISOString(),
});

// Don't let a hanging database connection stall a page or the build.
function withTimeout<T>(promise: Promise<T>, ms = 5000): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error("Database timed out")), ms)),
  ]);
}

export async function getProducts(): Promise<Product[]> {
  try {
    const rows = await withTimeout(db.product.findMany({ where: { inStock: true }, orderBy: { sortOrder: "asc" } }));
    if (rows.length) return rows.map(toProduct);
  } catch (err) {
    console.warn("[products] database unavailable, using built-in catalogue:", (err as Error).message);
  }
  return FALLBACK_PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const row = await withTimeout(db.product.findUnique({ where: { slug } }));
    if (row) return toProduct(row);
  } catch (err) {
    console.warn("[products] database unavailable, using built-in catalogue:", (err as Error).message);
  }
  return FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null;
}
