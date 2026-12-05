import { z } from "zod";
import productsData from "@/data/products.json";
import { resolveImage } from "@/lib/images";
import { findSubcategory } from "@/lib/shop-structure";

// The product catalog. With the site hosted on GitHub Pages there is no server to talk
// to, so this file IS the inventory: edit it, commit, and the site rebuilds.
//
// One entry per finished piece. Copy this shape:
// {
//   "slug": "pink-floral-dress",              // used in the product URL, lowercase with hyphens
//   "name": "Pink Floral Dress",
//   "section": "girls",                       // girls | boys | accessories | misc
//   "subcategory": "dresses",                 // must belong to that section
//   "price": 48,                              // number, no currency symbol
//   "currency": "USD",                        // optional, defaults to USD
//   "images": ["girls-floral-dress"],         // photo keys listed in src/lib/images.ts
//   "description": "What makes this piece special.",
//   "details": ["Handmade by Sarah", "100% cotton"],
//   "quantity": 1,                            // reaching 0 marks the piece Sold Out
//   "status": "available",                    // available | sold-out | hidden
//   "stripeLinks": [{ "label": "Pay with card", "url": "https://buy.stripe.com/..." }]
// }
const productSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens."),
  name: z.string().min(1, "A product needs a name."),
  section: z.string().min(1, "A product needs a section."),
  subcategory: z.string().min(1, "A product needs a subcategory."),
  price: z.number().finite().positive("A product needs a price."),
  currency: z.string().length(3).default("USD"),
  images: z.array(z.string()).min(1, "A product needs at least one photo."),
  description: z.string().default(""),
  details: z.array(z.string()).default([]),
  quantity: z.number().int().min(0).default(0),
  status: z.enum(["available", "sold-out", "hidden"]).default("available"),
  stripeLinks: z
    .array(z.object({ label: z.string().min(1), url: z.url() }))
    .default([]),
});

export type Product = z.infer<typeof productSchema>;

const rawCatalog = Array.isArray(productsData) ? productsData : [];

export const products: Product[] = rawCatalog.flatMap((entry, index) => {
  const parsed = productSchema.safeParse(entry);
  if (!parsed.success) {
    console.warn(
      `[shop] Product #${index + 1} in src/data/products.json is incomplete and was skipped:`,
      parsed.error.issues[0]?.message ?? "unknown problem",
    );
    return [];
  }
  return [parsed.data];
});

// Zero stock always means Sold Out, even if the status still says available.
export function isSoldOut(product: Product) {
  return product.status === "sold-out" || product.quantity <= 0;
}

// A piece can only be bought while it is in stock and has a real Stripe link.
export function canPurchase(product: Product) {
  return !isSoldOut(product) && product.stripeLinks.length > 0;
}

// Incomplete or hidden pieces never reach the storefront.
export function isListable(product: Product) {
  if (product.status === "hidden") return false;
  if (!findSubcategory(product.section, product.subcategory)) return false;
  if (!product.images.every((key) => resolveImage(key) !== undefined)) return false;
  return isSoldOut(product) || product.stripeLinks.length > 0;
}

export const listedProducts: Product[] = products.filter(isListable);

export function productsIn(
  sectionSlug: string,
  subcategorySlug?: string,
  source: Product[] = listedProducts,
) {
  return source.filter(
    (product) =>
      product.section === sectionSlug &&
      (subcategorySlug === undefined || product.subcategory === subcategorySlug),
  );
}

export function findProduct(slug: string, source: Product[] = listedProducts) {
  return source.find((product) => product.slug === slug);
}

export function productPhotos(product: Product) {
  return product.images
    .map((key) => resolveImage(key))
    .filter((url): url is string => Boolean(url));
}

export function formatPrice(price: number, currency = "USD") {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(price);
  } catch {
    return `${currency} ${price.toFixed(2)}`;
  }
}
