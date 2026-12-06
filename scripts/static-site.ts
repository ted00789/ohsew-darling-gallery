import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { shopRoutePaths } from "../src/lib/shop-structure";

// Build tooling only: these files serve the same client-rendered shell, not SSR pages.
export const staticRoutes = ["/", "/contact", ...shopRoutePaths()];

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Every product needs its own entry file so a shared product link opens without a rewrite server.
export async function productRoutes(root: string) {
  const raw = await readFile(resolve(root, "src/data/products.json"), "utf8").catch(() => "[]");
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];

  const slugs = new Set<string>();
  for (const entry of data) {
    if (!entry || typeof entry !== "object") continue;
    const { slug, status } = entry as { slug?: unknown; status?: unknown };
    if (status === "hidden") continue;
    if (typeof slug === "string" && SLUG.test(slug)) slugs.add(slug);
  }
  return [...slugs].map((slug) => `/product/${slug}`);
}

export async function prepareStaticSite(root: string, html: string, sitemap?: string) {
  const output = resolve(root, "dist/client");
  const routes = [...staticRoutes, ...(await productRoutes(root))];
  await mkdir(output, { recursive: true });
  await Promise.all(
    routes.map(async (route) => {
      const entry = resolve(output, `.${route}`, "index.html");
      await mkdir(dirname(entry), { recursive: true });
      await writeFile(entry, html);
    }),
  );
  await Promise.all([
    writeFile(resolve(output, "404.html"), html),
    writeFile(resolve(output, ".nojekyll"), ""),
    readFile(resolve(root, "CNAME")).then((domain) => writeFile(resolve(output, "CNAME"), domain)),
    ...(sitemap ? [writeFile(resolve(output, "sitemap.xml"), sitemap)] : []),
  ]);

  // Keep the existing image URLs unchanged, but include their bytes for non-Lovable hosting.
  const assetsDirectory = resolve(root, "src/assets");
  const pointers = (await readdir(assetsDirectory)).filter((name) => name.endsWith(".asset.json"));
  await Promise.all(
    pointers.map(async (name) => {
      const pointer: { url: string; content_type: string; size: number } = JSON.parse(
        await readFile(resolve(assetsDirectory, name), "utf8"),
      );
      if (!/^\/__l5e\/assets-v1\/[^/]+\/[^/]+$/.test(pointer.url) || pointer.url.includes("..")) {
        throw new Error(`Unsupported static asset URL in ${name}`);
      }
      const response = await fetch(new URL(pointer.url, "https://ohsew-darling-gallery.lovable.app"), {
        signal: AbortSignal.timeout(60_000),
      });
      if (!response.ok || !response.headers.get("content-type")?.includes(pointer.content_type)) {
        throw new Error(`Could not package ${name}: HTTP ${response.status}`);
      }
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (bytes.byteLength !== pointer.size) throw new Error(`Incomplete static asset: ${name}`);
      const destination = resolve(output, `.${pointer.url}`);
      await mkdir(dirname(destination), { recursive: true });
      await writeFile(destination, bytes);
    }),
  );
}
