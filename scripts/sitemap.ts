import { listedProducts, type Product } from "../src/lib/shop";
import { shopRoutePaths } from "../src/lib/shop-structure";

export const sitemapOrigin = "https://ohsew-darling-gallery.lovable.app";

// Build-time only: use the same public catalog as the product pages, including
// sold-out pieces but excluding hidden or incomplete records. No server needed.
export function createSitemap(source: readonly Product[] = listedProducts) {
  const paths = new Set([
    "/",
    "/contact",
    ...shopRoutePaths(),
    ...source.map((product) => `/product/${product.slug}`),
  ]);
  const urls = [...paths].sort().map((path) => {
    const url = new URL(path, sitemapOrigin).href;
    return `  <url><loc>${url}</loc></url>`;
  });
  // No page-specific modification dates are stored, so omit lastmod.
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}