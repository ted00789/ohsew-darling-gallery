import { describe, expect, it } from "vitest";
import {
  canPurchase,
  findProduct,
  formatPrice,
  isListable,
  isSoldOut,
  listedProducts,
  productPhotos,
  productsIn,
  type Product,
} from "@/lib/shop";
import { findSubcategory, shopSections } from "@/lib/shop-structure";

const base: Product = {
  slug: "test-dress",
  name: "Test Dress",
  section: "girls",
  subcategory: "dresses",
  price: 48,
  currency: "USD",
  images: ["girls-floral-dress"],
  description: "",
  details: [],
  quantity: 1,
  status: "available",
  stripeLinks: [{ label: "Pay with card", url: "https://buy.stripe.com/test" }],
};

describe("Storefront rules", () => {
  it("offers the requested sections and subcategories", () => {
    expect(shopSections.map((section) => section.name)).toEqual([
      "Girls",
      "Boys",
      "Accessories",
      "Misc",
    ]);
    expect(findSubcategory("girls", "outerwear")?.subcategory.name).toBe("Outerwear");
    expect(findSubcategory("boys", "one-piece")?.subcategory.name).toBe("One Piece");
    expect(findSubcategory("accessories", "purses")?.subcategory.name).toBe("Purses");
    expect(findSubcategory("misc", "quilts")?.subcategory.name).toBe("Quilts");
    expect(findSubcategory("girls", "quilts")).toBeUndefined();
  });

  it("marks a piece sold out when its quantity reaches zero", () => {
    expect(isSoldOut({ ...base, quantity: 0 })).toBe(true);
    expect(isSoldOut({ ...base, status: "sold-out" })).toBe(true);
    expect(isSoldOut({ ...base, quantity: 2 })).toBe(false);
  });

  it("only allows a purchase while the piece is in stock and has a Stripe link", () => {
    expect(canPurchase(base)).toBe(true);
    expect(canPurchase({ ...base, quantity: 0 })).toBe(false);
    expect(canPurchase({ ...base, stripeLinks: [] })).toBe(false);
  });

  it("keeps hidden pieces off the storefront", () => {
    expect(isListable({ ...base, status: "hidden" })).toBe(false);
  });

  it("never shows an incomplete piece", () => {
    expect(isListable({ ...base, section: "girls", subcategory: "quilts" })).toBe(false);
    expect(isListable({ ...base, images: ["not-a-real-photo"] })).toBe(false);
    expect(isListable({ ...base, stripeLinks: [] })).toBe(false);
    // A sold out piece needs no payment link, so it stays visible with its badge.
    expect(isListable({ ...base, stripeLinks: [], quantity: 0 })).toBe(true);
  });

  it("lists only pieces from the requested section and subcategory", () => {
    const catalog: Product[] = [
      base,
      { ...base, slug: "boy-set", section: "boys", subcategory: "sets" },
      { ...base, slug: "girl-bow", section: "accessories", subcategory: "bows" },
    ];
    expect(productsIn("girls", "dresses", catalog).map((p) => p.slug)).toEqual(["test-dress"]);
    expect(productsIn("boys", undefined, catalog).map((p) => p.slug)).toEqual(["boy-set"]);
    expect(productsIn("accessories", undefined, catalog).map((p) => p.slug)).toEqual(["girl-bow"]);
    expect(productsIn("misc", undefined, catalog)).toEqual([]);
  });

  it("shows prices as US currency", () => {
    expect(formatPrice(48)).toBe("$48.00");
    expect(formatPrice(1234.5, "USD")).toBe("$1,234.50");
  });

  it("never lists a product without a price, a photo, and a real category", () => {
    for (const product of listedProducts) {
      expect(product.price).toBeGreaterThan(0);
      expect(productPhotos(product).length).toBeGreaterThan(0);
      expect(findSubcategory(product.section, product.subcategory)).toBeDefined();
    }
  });

  it("lists the supplied 2T Flower Ruffle Dress with its exact price and Stripe link", () => {
    const dress = findProduct("2t-flower-ruffle-dress");
    expect(dress).toMatchObject({
      name: "2T Flower Ruffle Dress",
      section: "girls",
      subcategory: "dresses",
      price: 38,
      quantity: 1,
      stripeLinks: [
        { label: "Pay with card", url: "https://buy.stripe.com/cNieVd3DU6BA64c0EicAo00" },
      ],
    });
    expect(dress?.images).toHaveLength(4);
  });

  it("finds a listed product by its slug only", () => {
    expect(findProduct("definitely-not-a-product")).toBeUndefined();
  });

  it("lists the Mistletoe & Angel Dress under Girls Dresses with all four supplied photos", () => {
    const dress = productsIn("girls", "dresses").find((product) => product.slug === "2t-mistletoe-angel-dress");
    expect(dress?.name).toBe("2T Mistletoe & Angel Dress");
    expect(dress?.images).toEqual([
      "mistletoe-angel-dress-front",
      "mistletoe-angel-dress-back",
      "mistletoe-angel-dress-angel-detail",
      "mistletoe-angel-dress-ruffle-detail",
    ]);
    if (!dress) throw new Error("Mistletoe & Angel Dress must be listed");
    expect(productPhotos(dress)).toHaveLength(4);
  });

  it("prices the Mistletoe & Angel Dress at exactly $45", () => {
    expect(findProduct("2t-mistletoe-angel-dress")?.price).toBe(45);
    expect(findProduct("2t-mistletoe-angel-dress")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe checkout for the Mistletoe & Angel Dress", () => {
    expect(findProduct("2t-mistletoe-angel-dress")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/aFa00j5M29NM3W45YCcAo01" },
    ]);
  });

  it("lists the 2T Oxford Blue Topcoat in Girls Outerwear with its six matching photos", () => {
    const topcoat = productsIn("girls", "outerwear").find((product) => product.slug === "2t-oxford-blue-topcoat");
    expect(topcoat?.name).toBe("2T Oxford Blue Topcoat");
    expect(topcoat?.images).toEqual([
      "oxford-blue-topcoat-front",
      "oxford-blue-topcoat-back",
      "oxford-blue-topcoat-front-collar",
      "oxford-blue-topcoat-hem",
      "oxford-blue-topcoat-size-label",
      "oxford-blue-topcoat-back-collar",
    ]);
    if (!topcoat) throw new Error("Oxford Blue Topcoat must be listed");
    expect(productPhotos(topcoat)).toHaveLength(6);
  });

  it("prices the Oxford Blue Topcoat at exactly $52 USD", () => {
    expect(findProduct("2t-oxford-blue-topcoat")?.price).toBe(52);
    expect(findProduct("2t-oxford-blue-topcoat")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the Oxford Blue Topcoat", () => {
    expect(findProduct("2t-oxford-blue-topcoat")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/00w9AT2zQ0dcbow3QucAo02" },
    ]);
  });

  it("lists the Sunny Days Topcoat in Girls Outerwear with its six matching photos", () => {
    const topcoat = productsIn("girls", "outerwear").find((product) => product.slug === "2t-sunny-days-topcoat");
    expect(topcoat?.name).toBe("2T Sunny Days Topcoat");
    expect(topcoat?.images).toEqual([
      "sunny-days-topcoat-front",
      "sunny-days-topcoat-back",
      "sunny-days-topcoat-front-collar",
      "sunny-days-topcoat-hem",
      "sunny-days-topcoat-inside-detail",
      "sunny-days-topcoat-back-collar",
    ]);
    if (!topcoat) throw new Error("Sunny Days Topcoat must be listed");
    expect(productPhotos(topcoat)).toHaveLength(6);
  });

  it("prices the Sunny Days Topcoat at exactly $40 USD", () => {
    expect(findProduct("2t-sunny-days-topcoat")?.price).toBe(40);
    expect(findProduct("2t-sunny-days-topcoat")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the Sunny Days Topcoat", () => {
    expect(findProduct("2t-sunny-days-topcoat")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/bJe28r1vM2lkgIQdr4cAo03" },
    ]);
  });

  it("lists the Valentine's Posh Dress in Girls Dresses with its five matching photos", () => {
    const dress = productsIn("girls", "dresses").find((product) => product.slug === "2t-valentines-posh-dress");
    expect(dress?.name).toBe("2T Valentine's Posh Dress");
    expect(dress?.images).toEqual([
      "valentines-posh-dress-front",
      "valentines-posh-dress-back",
      "valentines-posh-dress-collar-detail",
      "valentines-posh-dress-sleeve-detail",
      "valentines-posh-dress-back-buttons",
    ]);
    if (!dress) throw new Error("Valentine's Posh Dress must be listed");
    expect(productPhotos(dress)).toHaveLength(5);
  });

  it("prices the Valentine's Posh Dress at exactly $48 USD", () => {
    expect(findProduct("2t-valentines-posh-dress")?.price).toBe(48);
    expect(findProduct("2t-valentines-posh-dress")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the Valentine's Posh Dress", () => {
    expect(findProduct("2t-valentines-posh-dress")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/cNi28r1vM1hgaksbiWcAo04" },
    ]);
  });

  it("lists the 3-6M Boys Cars Button Up One-Piece in Boys One Piece with all four photos", () => {
    const piece = productsIn("boys", "one-piece").find((product) => product.slug === "3-6m-boys-cars-button-up-one-piece");
    expect(piece?.name).toBe("3-6M Boys Cars Button Up One-Piece");
    expect(piece?.images).toEqual([
      "boys-cars-one-piece-front",
      "boys-cars-one-piece-back",
      "boys-cars-one-piece-button-detail",
      "boys-cars-one-piece-fabric-detail",
    ]);
    if (!piece) throw new Error("Boys Cars Button Up One-Piece must be listed");
    expect(productPhotos(piece)).toHaveLength(4);
  });

  it("prices the Boys Cars Button Up One-Piece at exactly $35 USD", () => {
    expect(findProduct("3-6m-boys-cars-button-up-one-piece")?.price).toBe(35);
    expect(findProduct("3-6m-boys-cars-button-up-one-piece")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the Boys Cars Button Up One-Piece", () => {
    expect(findProduct("3-6m-boys-cars-button-up-one-piece")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/14A3cv8Ye0dc508biWcAo05" },
    ]);
  });

  it("lists the 3-6M Boys Teddy Vest & Shorts Set in Boys Sets with all seven photos", () => {
    const set = productsIn("boys", "sets").find((product) => product.slug === "3-6m-boys-teddy-vest-shorts-set");
    expect(set?.name).toBe("3-6M Boys Teddy Vest & Shorts Set");
    expect(set?.images).toEqual([
      "boys-teddy-vest-shorts-front",
      "boys-teddy-vest-shorts-back",
      "boys-teddy-vest-shorts-back-strap-detail",
      "boys-teddy-vest-shorts-vest-button-detail",
      "boys-teddy-vest-shorts-shorts",
      "boys-teddy-vest-shorts-waistband-detail",
      "boys-teddy-vest-shorts-hem-detail",
    ]);
    if (!set) throw new Error("Boys Teddy Vest & Shorts Set must be listed");
    expect(productPhotos(set)).toHaveLength(7);
  });

  it("prices the Boys Teddy Vest & Shorts Set at exactly $50 USD", () => {
    expect(findProduct("3-6m-boys-teddy-vest-shorts-set")?.price).toBe(50);
    expect(findProduct("3-6m-boys-teddy-vest-shorts-set")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the Boys Teddy Vest & Shorts Set", () => {
    expect(findProduct("3-6m-boys-teddy-vest-shorts-set")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/14A4gzgqG6BAdwEev8cAo06" },
    ]);
  });

  it("lists the 3M Tie Sleeve Winnie the Pooh Dress in Girls Dresses with all four matching photos", () => {
    const dress = productsIn("girls", "dresses").find((product) => product.slug === "3m-tie-sleeve-winnie-the-pooh-dress");
    expect(dress?.name).toBe("3M Tie Sleeve Winnie the Pooh Dress");
    expect(dress?.images).toEqual([
      "tie-sleeve-pooh-dress-front",
      "tie-sleeve-pooh-dress-back",
      "tie-sleeve-pooh-dress-embroidery-detail",
      "tie-sleeve-pooh-dress-hem-detail",
    ]);
    if (!dress) throw new Error("Tie Sleeve Winnie the Pooh Dress must be listed");
    expect(productPhotos(dress)).toHaveLength(4);
  });

  it("prices the Tie Sleeve Winnie the Pooh Dress at exactly $35 USD", () => {
    expect(findProduct("3m-tie-sleeve-winnie-the-pooh-dress")?.price).toBe(35);
    expect(findProduct("3m-tie-sleeve-winnie-the-pooh-dress")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the Tie Sleeve Winnie the Pooh Dress", () => {
    expect(findProduct("3m-tie-sleeve-winnie-the-pooh-dress")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/6oU7sLa2ibVU3W41ImcAo07" },
    ]);
  });

  it("lists the Winnie the Pooh Ruffles Dress in Girls Dresses with its four matching photos", () => {
    const dress = productsIn("girls", "dresses").find((product) => product.slug === "3m-winnie-the-pooh-ruffles-dress");
    expect(dress?.name).toBe("3M Winnie the Pooh Ruffles Dress");
    expect(dress?.images).toEqual([
      "pooh-ruffles-dress-front",
      "pooh-ruffles-dress-back",
      "pooh-ruffles-dress-embroidery-detail",
      "pooh-ruffles-dress-ruffle-detail",
    ]);
    if (!dress) throw new Error("Winnie the Pooh Ruffles Dress must be listed");
    expect(productPhotos(dress)).toHaveLength(4);
  });

  it("prices the Winnie the Pooh Ruffles Dress at exactly $35 USD", () => {
    expect(findProduct("3m-winnie-the-pooh-ruffles-dress")?.price).toBe(35);
    expect(findProduct("3m-winnie-the-pooh-ruffles-dress")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the Winnie the Pooh Ruffles Dress", () => {
    expect(findProduct("3m-winnie-the-pooh-ruffles-dress")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/00w7sL7Ua7FEaksaeScAo08" },
    ]);
  });

  it("lists the 3T Boys Car Applique Shorts Set in Boys Sets with its six matching photos", () => {
    const set = productsIn("boys", "sets").find((product) => product.slug === "3t-boys-car-applique-shorts-set");
    expect(set?.name).toBe("3T Boys Car Applique Shorts Set");
    expect(set?.images).toEqual([
      "boys-car-applique-set-outfit",
      "boys-car-applique-set-shirt",
      "boys-car-applique-set-applique-detail",
      "boys-car-applique-set-shorts",
      "boys-car-applique-set-waistband-detail",
      "boys-car-applique-set-hem-detail",
    ]);
    if (!set) throw new Error("Boys Car Applique Shorts Set must be listed");
    expect(productPhotos(set)).toHaveLength(6);
  });

  it("prices the Boys Car Applique Shorts Set at exactly $40 USD", () => {
    expect(findProduct("3t-boys-car-applique-shorts-set")?.price).toBe(40);
    expect(findProduct("3t-boys-car-applique-shorts-set")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the Boys Car Applique Shorts Set", () => {
    expect(findProduct("3t-boys-car-applique-shorts-set")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/4gMdR98Ye7FE9godr4cAo09" },
    ]);
  });

  it("lists the 3T Boys Construction Shorts Set in Boys Sets with its six matching photos", () => {
    const set = productsIn("boys", "sets").find((product) => product.slug === "3t-boys-construction-shorts-set");
    expect(set?.name).toBe("3T Boys Construction Shorts Set");
    expect(set?.images).toEqual([
      "boys-construction-set-outfit",
      "boys-construction-set-shirt",
      "boys-construction-set-applique-detail",
      "boys-construction-set-shorts",
      "boys-construction-set-waistband-detail",
      "boys-construction-set-hem-detail",
    ]);
    if (!set) throw new Error("Boys Construction Shorts Set must be listed");
    expect(productPhotos(set)).toHaveLength(6);
  });

  it("prices the Boys Construction Shorts Set at exactly $40 USD", () => {
    expect(findProduct("3t-boys-construction-shorts-set")?.price).toBe(40);
    expect(findProduct("3t-boys-construction-shorts-set")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the Boys Construction Shorts Set", () => {
    expect(findProduct("3t-boys-construction-shorts-set")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/5kQ3cv3DUaRQ1NWgDgcAo0a" },
    ]);
  });

  it("lists the 3T Boys Monster Truck Appliqué Shorts Set in Boys Sets with six matching photos", () => {
    const set = productsIn("boys", "sets").find((product) => product.slug === "3t-boys-monster-truck-applique-shorts-set");
    expect(set?.name).toBe("3T Boys Monster Truck Appliqué Shorts Set");
    expect(set?.images).toEqual([
      "boys-monster-truck-set-outfit",
      "boys-monster-truck-set-shirt",
      "boys-monster-truck-set-applique-detail",
      "boys-monster-truck-set-shorts",
      "boys-monster-truck-set-waistband-detail",
      "boys-monster-truck-set-hem-detail",
    ]);
    if (!set) throw new Error("Boys Monster Truck Appliqué Shorts Set must be listed");
    expect(productPhotos(set)).toHaveLength(6);
  });

  it("prices the Boys Monster Truck Appliqué Shorts Set at exactly $40 USD", () => {
    expect(findProduct("3t-boys-monster-truck-applique-shorts-set")?.price).toBe(40);
    expect(findProduct("3t-boys-monster-truck-applique-shorts-set")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the Boys Monster Truck Appliqué Shorts Set", () => {
    expect(findProduct("3t-boys-monster-truck-applique-shorts-set")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/bJe7sLgqGf86eAI4UycAo0b" },
    ]);
  });

  it("lists the 3T Floral Chick Applique Shorts Set in Girls Sets with six matching photos", () => {
    const set = productsIn("girls", "sets").find((product) => product.slug === "3t-floral-chick-applique-shorts-set");
    expect(set?.name).toBe("3T Floral Chick Applique Shorts Set");
    expect(set?.images).toEqual([
      "girls-floral-chick-set-outfit",
      "girls-floral-chick-set-shirt",
      "girls-floral-chick-set-applique-detail",
      "girls-floral-chick-set-shorts",
      "girls-floral-chick-set-waistband-detail",
      "girls-floral-chick-set-hem-detail",
    ]);
    if (!set) throw new Error("Floral Chick Applique Shorts Set must be listed");
    expect(productPhotos(set)).toHaveLength(6);
  });

  it("prices the Floral Chick Applique Shorts Set at exactly $40 USD", () => {
    expect(findProduct("3t-floral-chick-applique-shorts-set")?.price).toBe(40);
    expect(findProduct("3t-floral-chick-applique-shorts-set")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the Floral Chick Applique Shorts Set", () => {
    expect(findProduct("3t-floral-chick-applique-shorts-set")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/dRm14n4HYf868ck9aOcAo0c" },
    ]);
  });

  it("lists 3T Paisley Pants in Girls Bottoms with four matching photos", () => {
    const pants = productsIn("girls", "bottoms").find((product) => product.slug === "3t-paisley-pants");
    expect(pants?.name).toBe("3T Paisley Pants");
    expect(pants?.images).toEqual([
      "paisley-pants-front",
      "paisley-pants-back",
      "paisley-pants-waistband-detail",
      "paisley-pants-hem-detail",
    ]);
    if (!pants) throw new Error("Paisley Pants must be listed");
    expect(productPhotos(pants)).toHaveLength(4);
  });

  it("prices Paisley Pants at exactly $28 USD", () => {
    expect(findProduct("3t-paisley-pants")?.price).toBe(28);
    expect(findProduct("3t-paisley-pants")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for Paisley Pants", () => {
    expect(findProduct("3t-paisley-pants")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/4gM7sL4HY2lkcsAev8cAo0d" },
    ]);
  });

  it("lists 3T Snowman Pocket Pants in Girls Bottoms with four matching photos", () => {
    const pants = productsIn("girls", "bottoms").find((product) => product.slug === "3t-snowman-pocket-pants");
    expect(pants?.name).toBe("3T Snowman Pocket Pants");
    expect(pants?.images).toEqual([
      "snowman-pocket-pants-front",
      "snowman-pocket-pants-back",
      "snowman-pocket-pants-pocket-detail",
      "snowman-pocket-pants-hem-detail",
    ]);
    if (!pants) throw new Error("Snowman Pocket Pants must be listed");
    expect(productPhotos(pants)).toHaveLength(4);
  });

  it("prices Snowman Pocket Pants at exactly $32 USD", () => {
    expect(findProduct("3t-snowman-pocket-pants")?.price).toBe(32);
    expect(findProduct("3t-snowman-pocket-pants")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for Snowman Pocket Pants", () => {
    expect(findProduct("3t-snowman-pocket-pants")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/7sY4gz5M29NM3W45YCcAo0e" },
    ]);
  });

  it("lists 3T Tigger + Floral Pants Set in Girls Sets with five matching photos", () => {
    const set = productsIn("girls", "sets").find((product) => product.slug === "3t-tigger-floral-pants-set");
    expect(set?.name).toBe("3T Tigger + Floral Pants Set");
    expect(set?.images).toEqual([
      "girls-tigger-floral-set-outfit",
      "girls-tigger-floral-set-shirt",
      "girls-tigger-floral-set-pants",
      "girls-tigger-floral-set-waistband-detail",
      "girls-tigger-floral-set-hem-detail",
    ]);
    if (!set) throw new Error("Tigger + Floral Pants Set must be listed");
    expect(productPhotos(set)).toHaveLength(5);
  });

  it("prices the Tigger + Floral Pants Set at exactly $42 USD", () => {
    expect(findProduct("3t-tigger-floral-pants-set")?.price).toBe(42);
    expect(findProduct("3t-tigger-floral-pants-set")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the Tigger + Floral Pants Set", () => {
    expect(findProduct("3t-tigger-floral-pants-set")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/3cI7sL7Uae423W486KcAo0f" },
    ]);
  });

  it("lists 4T Floral Pants in Girls Bottoms with four matching photos", () => {
    const pants = productsIn("girls", "bottoms").find((product) => product.slug === "4t-floral-pants");
    expect(pants?.name).toBe("4T Floral Pants");
    expect(pants?.images).toEqual([
      "floral-pants-4t-front",
      "floral-pants-4t-back",
      "floral-pants-4t-waistband-detail",
      "floral-pants-4t-hem-detail",
    ]);
    if (!pants) throw new Error("4T Floral Pants must be listed");
    expect(productPhotos(pants)).toHaveLength(4);
  });

  it("prices 4T Floral Pants at exactly $28 USD", () => {
    expect(findProduct("4t-floral-pants")?.price).toBe(28);
    expect(findProduct("4t-floral-pants")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for 4T Floral Pants", () => {
    expect(findProduct("4t-floral-pants")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/5kQcN50rI0dc64cdr4cAo0g" },
    ]);
  });

  it("lists 4T Floral Shorts in Girls Bottoms with four matching photos", () => {
    const shorts = productsIn("girls", "bottoms").find((product) => product.slug === "4t-floral-shorts");
    expect(shorts?.name).toBe("4T Floral Shorts");
    expect(shorts?.images).toEqual([
      "floral-shorts-4t-front",
      "floral-shorts-4t-back",
      "floral-shorts-4t-waistband-detail",
      "floral-shorts-4t-hem-detail",
    ]);
    if (!shorts) throw new Error("4T Floral Shorts must be listed");
    expect(productPhotos(shorts)).toHaveLength(4);
  });

  it("prices 4T Floral Shorts at exactly $25 USD", () => {
    expect(findProduct("4t-floral-shorts")?.price).toBe(25);
    expect(findProduct("4t-floral-shorts")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for 4T Floral Shorts", () => {
    expect(findProduct("4t-floral-shorts")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/dRm6oH3DUe42aks0EicAo0h" },
    ]);
  });

  it("lists 4T Sunflower Pants in Girls Bottoms with four matching photos", () => {
    const pants = productsIn("girls", "bottoms").find((product) => product.slug === "4t-sunflower-pants");
    expect(pants?.name).toBe("4T Sunflower Pants");
    expect(pants?.images).toEqual([
      "sunflower-pants-4t-front",
      "sunflower-pants-4t-back",
      "sunflower-pants-4t-waistband-detail",
      "sunflower-pants-4t-hem-detail",
    ]);
    if (!pants) throw new Error("4T Sunflower Pants must be listed");
    expect(productPhotos(pants)).toHaveLength(4);
  });

  it("prices 4T Sunflower Pants at exactly $28 USD", () => {
    expect(findProduct("4t-sunflower-pants")?.price).toBe(28);
    expect(findProduct("4t-sunflower-pants")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for 4T Sunflower Pants", () => {
    expect(findProduct("4t-sunflower-pants")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/cNicN56Q6e42bowaeScAo0i" },
    ]);
  });

  it("lists the 6M Christmas Tie Sleeve Romper in Girls One Piece with four matching photos", () => {
    expect(findSubcategory("girls", "one-piece")?.subcategory.name).toBe("One Piece");
    const romper = productsIn("girls", "one-piece").find((product) => product.slug === "6m-christmas-tie-sleeve-romper");
    expect(romper?.name).toBe("6M Christmas Tie Sleeve Romper");
    expect(romper?.images).toEqual([
      "christmas-romper-6m-front",
      "christmas-romper-6m-back",
      "christmas-romper-6m-tie-pocket-detail",
      "christmas-romper-6m-snap-detail",
    ]);
    if (!romper) throw new Error("Christmas Tie Sleeve Romper must be listed");
    expect(productPhotos(romper)).toHaveLength(4);
  });

  it("prices the 6M Christmas Tie Sleeve Romper at exactly $40 USD", () => {
    expect(findProduct("6m-christmas-tie-sleeve-romper")?.price).toBe(40);
    expect(findProduct("6m-christmas-tie-sleeve-romper")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the 6M Christmas Tie Sleeve Romper", () => {
    expect(findProduct("6m-christmas-tie-sleeve-romper")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/3cI00j8Ye0dcaks1ImcAo0j" },
    ]);
  });

  it("lists the 12M Boys Winnie the Pooh Set in Boys Sets with seven matching photos", () => {
    const set = productsIn("boys", "sets").find((product) => product.slug === "12m-boys-winnie-the-pooh-set");
    expect(set?.name).toBe("12M Boys Winnie the Pooh Set");
    expect(set?.images).toEqual([
      "boys-pooh-set-12m-outfit",
      "boys-pooh-set-12m-shirt",
      "boys-pooh-set-12m-embroidery-detail",
      "boys-pooh-set-12m-shorts-front",
      "boys-pooh-set-12m-waistband-detail",
      "boys-pooh-set-12m-hem-detail",
      "boys-pooh-set-12m-shorts-back",
    ]);
    if (!set) throw new Error("12M Boys Winnie the Pooh Set must be listed");
    expect(productPhotos(set)).toHaveLength(7);
  });

  it("prices the 12M Boys Winnie the Pooh Set at exactly $35 USD", () => {
    expect(findProduct("12m-boys-winnie-the-pooh-set")?.price).toBe(35);
    expect(findProduct("12m-boys-winnie-the-pooh-set")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the 12M Boys Winnie the Pooh Set", () => {
    expect(findProduct("12m-boys-winnie-the-pooh-set")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/14A5kDdeuf869gocn0cAo0k" },
    ]);
  });

  it("lists the 12M Christmas Angel Appliqué Tie Sleeve Romper in Girls One Piece with four matching photos", () => {
    const romper = productsIn("girls", "one-piece").find((product) => product.slug === "12m-christmas-angel-applique-tie-sleeve-romper");
    expect(romper?.name).toBe("12M Christmas Angel Appliqué Tie Sleeve Romper");
    expect(romper?.images).toEqual([
      "angel-romper-12m-front",
      "angel-romper-12m-back",
      "angel-romper-12m-angel-detail",
      "angel-romper-12m-snap-detail",
    ]);
    if (!romper) throw new Error("Christmas Angel Romper must be listed");
    expect(productPhotos(romper)).toHaveLength(4);
  });

  it("prices the 12M Christmas Angel Appliqué Tie Sleeve Romper at exactly $50 USD", () => {
    expect(findProduct("12m-christmas-angel-applique-tie-sleeve-romper")?.price).toBe(50);
    expect(findProduct("12m-christmas-angel-applique-tie-sleeve-romper")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the 12M Christmas Angel Appliqué Tie Sleeve Romper", () => {
    expect(findProduct("12m-christmas-angel-applique-tie-sleeve-romper")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/dRm9AT2zQgca9go1ImcAo0l" },
    ]);
  });

  it("lists the 12M Winnie the Pooh Floral Shorts Set in Girls Sets with four matching photos", () => {
    const set = productsIn("girls", "sets").find((product) => product.slug === "12m-winnie-the-pooh-floral-shorts-set");
    expect(set?.name).toBe("12M Winnie the Pooh Floral Shorts Set");
    expect(set?.images).toEqual([
      "pooh-floral-shorts-set-12m-front",
      "pooh-floral-shorts-set-12m-back",
      "pooh-floral-shorts-set-12m-shorts",
      "pooh-floral-shorts-set-12m-waistband-detail",
    ]);
    if (!set) throw new Error("12M Winnie the Pooh Floral Shorts Set must be listed");
    expect(productPhotos(set)).toHaveLength(4);
  });

  it("prices the 12M Winnie the Pooh Floral Shorts Set at exactly $40 USD", () => {
    expect(findProduct("12m-winnie-the-pooh-floral-shorts-set")?.price).toBe(40);
    expect(findProduct("12m-winnie-the-pooh-floral-shorts-set")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the 12M Winnie the Pooh Floral Shorts Set", () => {
    expect(findProduct("12m-winnie-the-pooh-floral-shorts-set")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/cNibJ18Ye8JIdwE0EicAo0m" },
    ]);
  });

  it("lists the 18M Boys Winnie the Pooh Pocket Shorts Set in Boys Sets with six matching photos", () => {
    const set = productsIn("boys", "sets").find((product) => product.slug === "18m-boys-winnie-the-pooh-pocket-shorts-set");
    expect(set?.name).toBe("18M Boys Winnie the Pooh Pocket Shorts Set");
    expect(set?.images).toEqual([
      "boys-pooh-pocket-set-18m-outfit",
      "boys-pooh-pocket-set-18m-embroidery-detail",
      "boys-pooh-pocket-set-18m-shorts-front",
      "boys-pooh-pocket-set-18m-shorts-back",
      "boys-pooh-pocket-set-18m-pocket-detail",
      "boys-pooh-pocket-set-18m-pocket-closeup",
    ]);
    if (!set) throw new Error("18M Boys Winnie the Pooh Pocket Shorts Set must be listed");
    expect(productPhotos(set)).toHaveLength(6);
  });

  it("prices the 18M Boys Winnie the Pooh Pocket Shorts Set at exactly $40 USD", () => {
    expect(findProduct("18m-boys-winnie-the-pooh-pocket-shorts-set")?.price).toBe(40);
    expect(findProduct("18m-boys-winnie-the-pooh-pocket-shorts-set")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the 18M Boys Winnie the Pooh Pocket Shorts Set", () => {
    expect(findProduct("18m-boys-winnie-the-pooh-pocket-shorts-set")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/8x29AT0rI7FEcsA5YCcAo0n" },
    ]);
  });

  it("lists the 18M Floral Tie Sleeve Shorts Romper & Hat Set in Girls Sets with five matching photos", () => {
    const set = productsIn("girls", "sets").find((product) => product.slug === "18m-floral-tie-sleeve-shorts-romper-hat-set");
    expect(set?.name).toBe("18M Floral Tie Sleeve Shorts Romper & Hat Set");
    expect(set?.images).toEqual([
      "floral-romper-hat-set-18m-set",
      "floral-romper-hat-set-18m-romper-front",
      "floral-romper-hat-set-18m-romper-back",
      "floral-romper-hat-set-18m-snap-detail",
      "floral-romper-hat-set-18m-hat",
    ]);
    if (!set) throw new Error("18M Floral Tie Sleeve Shorts Romper & Hat Set must be listed");
    expect(productPhotos(set)).toHaveLength(5);
  });

  it("prices the 18M Floral Tie Sleeve Shorts Romper & Hat Set at exactly $48 USD", () => {
    expect(findProduct("18m-floral-tie-sleeve-shorts-romper-hat-set")?.price).toBe(48);
    expect(findProduct("18m-floral-tie-sleeve-shorts-romper-hat-set")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the 18M Floral Tie Sleeve Shorts Romper & Hat Set", () => {
    expect(findProduct("18m-floral-tie-sleeve-shorts-romper-hat-set")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/bJe5kDa2if86gIQ5YCcAo0o" },
    ]);
  });

  it("lists the 18M Piglet Pantaloons & Hat Set in Girls Sets with seven matching photos", () => {
    const set = productsIn("girls", "sets").find((product) => product.slug === "18m-piglet-pantaloons-hat-set");
    expect(set?.name).toBe("18M Piglet Pantaloons & Hat Set");
    expect(set?.images).toEqual([
      "piglet-pantaloons-hat-set-18m-outfit",
      "piglet-pantaloons-hat-set-18m-shirt",
      "piglet-pantaloons-hat-set-18m-pantaloons",
      "piglet-pantaloons-hat-set-18m-waistband-detail",
      "piglet-pantaloons-hat-set-18m-cuff-detail",
      "piglet-pantaloons-hat-set-18m-hat",
      "piglet-pantaloons-hat-set-18m-hat-inside",
    ]);
    if (!set) throw new Error("18M Piglet Pantaloons & Hat Set must be listed");
    expect(productPhotos(set)).toHaveLength(7);
  });

  it("prices the 18M Piglet Pantaloons & Hat Set at exactly $55 USD", () => {
    expect(findProduct("18m-piglet-pantaloons-hat-set")?.price).toBe(55);
    expect(findProduct("18m-piglet-pantaloons-hat-set")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for the 18M Piglet Pantaloons & Hat Set", () => {
    expect(findProduct("18m-piglet-pantaloons-hat-set")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/00w5kD4HYaRQaks86KcAo0p" },
    ]);
  });

  it("lists Christmas Squares Door Decor Bow in Misc Door Bows with four matching photos", () => {
    const bow = productsIn("misc", "door-bows").find((product) => product.slug === "christmas-squares-door-decor-bow");
    expect(bow?.name).toBe("Christmas Squares Door Decor Bow");
    expect(bow?.images).toEqual([
      "christmas-squares-door-bow-front",
      "christmas-squares-door-bow-alternate-view",
      "christmas-squares-door-bow-bow-detail",
      "christmas-squares-door-bow-tail-detail",
    ]);
    if (!bow) throw new Error("Christmas Squares Door Decor Bow must be listed");
    expect(productPhotos(bow)).toHaveLength(4);
  });

  it("prices Christmas Squares Door Decor Bow at exactly $32 USD", () => {
    expect(findProduct("christmas-squares-door-decor-bow")?.price).toBe(32);
    expect(findProduct("christmas-squares-door-decor-bow")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for Christmas Squares Door Decor Bow", () => {
    expect(findProduct("christmas-squares-door-decor-bow")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/14AeVd3DUgcabow2MqcAo0q" },
    ]);
  });

  it("lists Fall Foods Door Decor Bow in Misc Door Bows with four matching photos", () => {
    const bow = productsIn("misc", "door-bows").find((product) => product.slug === "fall-foods-door-decor-bow");
    expect(bow?.name).toBe("Fall Foods Door Decor Bow");
    expect(bow?.images).toEqual([
      "fall-foods-door-bow-front",
      "fall-foods-door-bow-alternate-view",
      "fall-foods-door-bow-bow-detail",
      "fall-foods-door-bow-tail-detail",
    ]);
    if (!bow) throw new Error("Fall Foods Door Decor Bow must be listed");
    expect(productPhotos(bow)).toHaveLength(4);
  });

  it("prices Fall Foods Door Decor Bow at exactly $32 USD", () => {
    expect(findProduct("fall-foods-door-decor-bow")?.price).toBe(32);
    expect(findProduct("fall-foods-door-decor-bow")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for Fall Foods Door Decor Bow", () => {
    expect(findProduct("fall-foods-door-decor-bow")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/aFa6oH1vM1hg9go2MqcAo0r" },
    ]);
  });

  it("lists Petite Decor Bow in Misc Door Bows with four matching photos", () => {
    const bow = productsIn("misc", "door-bows").find((product) => product.slug === "petite-decor-bow");
    expect(bow?.name).toBe("Petite Decor Bow");
    expect(bow?.images).toEqual([
      "petite-decor-bow-front",
      "petite-decor-bow-alternate-view",
      "petite-decor-bow-bow-detail",
      "petite-decor-bow-tail-detail",
    ]);
    if (!bow) throw new Error("Petite Decor Bow must be listed");
    expect(productPhotos(bow)).toHaveLength(4);
  });

  it("prices Petite Decor Bow at exactly $22 USD", () => {
    expect(findProduct("petite-decor-bow")?.price).toBe(22);
    expect(findProduct("petite-decor-bow")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for Petite Decor Bow", () => {
    expect(findProduct("petite-decor-bow")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/4gM4gzfmC4tsbow5YCcAo0s" },
    ]);
  });

  it("lists Pretty and Pink Door Decor Bow in Misc Door Bows with five matching photos", () => {
    const bow = productsIn("misc", "door-bows").find((product) => product.slug === "pretty-and-pink-door-decor-bow");
    expect(bow?.name).toBe("Pretty and Pink Door Decor Bow");
    expect(bow?.images).toEqual([
      "pretty-pink-door-bow-front",
      "pretty-pink-door-bow-alternate-view",
      "pretty-pink-door-bow-back",
      "pretty-pink-door-bow-bow-detail",
      "pretty-pink-door-bow-tail-detail",
    ]);
    if (!bow) throw new Error("Pretty and Pink Door Decor Bow must be listed");
    expect(productPhotos(bow)).toHaveLength(5);
  });

  it("prices Pretty and Pink Door Decor Bow at exactly $32 USD", () => {
    expect(findProduct("pretty-and-pink-door-decor-bow")?.price).toBe(32);
    expect(findProduct("pretty-and-pink-door-decor-bow")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for Pretty and Pink Door Decor Bow", () => {
    expect(findProduct("pretty-and-pink-door-decor-bow")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/eVqdR92zQ6BA508biWcAo0t" },
    ]);
  });

  it("lists Quilted Angel Play Purse in Accessories Purses with five matching photos", () => {
    const purse = productsIn("accessories", "purses").find((product) => product.slug === "quilted-angel-play-purse");
    expect(purse?.name).toBe('Quilted Angel Play "Purse"');
    expect(purse?.images).toEqual([
      "quilted-angel-play-purse-front",
      "quilted-angel-play-purse-back",
      "quilted-angel-play-purse-tie-detail",
      "quilted-angel-play-purse-lining-detail",
      "quilted-angel-play-purse-interior-view",
    ]);
    if (!purse) throw new Error("Quilted Angel Play Purse must be listed");
    expect(productPhotos(purse)).toHaveLength(5);
  });

  it("prices Quilted Angel Play Purse at exactly $18 USD", () => {
    expect(findProduct("quilted-angel-play-purse")?.price).toBe(18);
    expect(findProduct("quilted-angel-play-purse")?.currency).toBe("USD");
  });

  it("uses the supplied Stripe link for Quilted Angel Play Purse", () => {
    expect(findProduct("quilted-angel-play-purse")?.stripeLinks).toEqual([
      { label: "Pay with card", url: "https://buy.stripe.com/eVqaEXb6m9NM64c9aOcAo0u" },
    ]);
  });
});
