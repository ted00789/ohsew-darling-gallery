import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
const cases: [string, string][] = [
  ["/", "/"],
  ["/shop", "/shop/"],
  ["/shop/girls", "/shop/$section/"],
  ["/shop/girls/dresses", "/shop/$section/$subcategory"],
  ["/shop/boys/one-piece", "/shop/$section/$subcategory"],
  ["/shop/accessories/purses", "/shop/$section/$subcategory"],
  ["/shop/misc/quilts", "/shop/$section/$subcategory"],
  ["/made-to-order", "/made-to-order/"],
  ["/made-to-order/interest-form", "/made-to-order/interest-form"],
  ["/contact", "/contact"],
  ["/policies", "/policies"],
  ["/product/pink-floral-dress", "/product/$slug"],
];

describe("App routing", () => {
  it.each(cases)("resolves %s to the %s route", (path, routeId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(matches.at(-1)?.routeId).toBe(routeId);
  });
});
