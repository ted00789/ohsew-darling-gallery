import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { createSitemap, sitemapOrigin } from "../../scripts/sitemap";
import { isListable, listedProducts, products } from "@/lib/shop";
import { shopRoutePaths } from "@/lib/shop-structure";

describe("Static sitemap", () => {
  it("includes every public page and storefront product on the published origin", () => {
    const xml = createSitemap();
    const document = new DOMParser().parseFromString(xml, "application/xml");
    expect(document.querySelector("parsererror")).toBeNull();
    const urls = [...document.querySelectorAll("loc")].map((node) => node.textContent);
    expect(urls).toEqual(
      [...new Set(["/", "/contact", ...shopRoutePaths(), ...listedProducts.map((p) => `/product/${p.slug}`)])]
        .sort().map((path) => `${sitemapOrigin}${path}`),
    );
    expect(urls).toContain(`${sitemapOrigin}/product/2t-flower-ruffle-dress`);
    expect(xml).not.toContain("<lastmod>");
    expect(xml).not.toContain("id-preview");
  });

  it("uses storefront visibility including sold-out pieces, not hidden or incomplete ones", () => {
    const product = listedProducts[0];
    if (!product) throw new Error("A real product is needed for visibility checks");
    const source = [
      { ...product, slug: "sold-out-test", quantity: 0 },
      { ...product, slug: "hidden-test", status: "hidden" as const },
      { ...product, slug: "missing-photo-test", images: ["unregistered-photo"] },
      { ...product, slug: "missing-payment-test", quantity: 1, stripeLinks: [] },
    ];
    const xml = createSitemap(source.filter(isListable));
    expect(xml).toContain("/product/sold-out-test</loc>");
    expect(xml).not.toContain("/product/hidden-test");
    expect(xml).not.toContain("/product/missing-photo-test");
    expect(xml).not.toContain("/product/missing-payment-test");
    for (const excluded of products.filter((p) => !isListable(p))) {
      expect(createSitemap()).not.toContain(`/product/${excluded.slug}</loc>`);
    }
  });

  it("keeps the preview sitemap current and advertises it to crawlers", async () => {
    expect(await readFile("public/sitemap.xml", "utf8")).toBe(createSitemap());
    expect(await readFile("public/robots.txt", "utf8")).toContain(`Sitemap: ${sitemapOrigin}/sitemap.xml`);
  });
});