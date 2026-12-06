// Shopping structure shared by the storefront, the navigation, and the static build.
// This module must stay free of imports so the build tooling can load it directly.

export type Subcategory = { name: string; slug: string };
export type ShopSection = {
  name: string;
  slug: string;
  blurb: string;
  subcategories: readonly Subcategory[];
};

export const shopSections = [
  {
    name: "Girls",
    slug: "girls",
    blurb: "Dresses, sets, and pretty little layers for girls.",
    subcategories: [
      { name: "Dresses", slug: "dresses" },
      { name: "One Piece", slug: "one-piece" },
      { name: "Bottoms", slug: "bottoms" },
      { name: "Sets", slug: "sets" },
      { name: "Outerwear", slug: "outerwear" },
    ],
  },
  {
    name: "Boys",
    slug: "boys",
    blurb: "Playful sets and one pieces for boys.",
    subcategories: [
      { name: "Sets", slug: "sets" },
      { name: "One Piece", slug: "one-piece" },
    ],
  },
  {
    name: "Accessories",
    slug: "accessories",
    blurb: "Bows, headbands, ties, and purses to finish an outfit.",
    subcategories: [
      { name: "Bows", slug: "bows" },
      { name: "Headbands", slug: "headbands" },
      { name: "Ties", slug: "ties" },
      { name: "Purses", slug: "purses" },
    ],
  },
  {
    name: "Misc",
    slug: "misc",
    blurb: "Door bows, quilts, and keepsakes for the home.",
    subcategories: [
      { name: "Door Bows", slug: "door-bows" },
      { name: "Quilts", slug: "quilts" },
    ],
  },
] as const;

export type SectionSlug = (typeof shopSections)[number]["slug"];
export type SubcategorySlug = (typeof shopSections)[number]["subcategories"][number]["slug"];

// Made to Order sits in the Shop Now menu but is not a shopping category:
// it has no product listings, only inspiration and the inquiry form.
export const madeToOrderLinks = [
  { name: "Inspo Gallery", to: "/made-to-order" },
  { name: "Interest/Idea Form", to: "/made-to-order/interest-form" },
] as const;

export function findSection(slug: string) {
  return shopSections.find((section) => section.slug === slug);
}

export function findSubcategory(sectionSlug: string, subcategorySlug: string) {
  const section = findSection(sectionSlug);
  if (!section) return undefined;
  const subcategory = section.subcategories.find((item) => item.slug === subcategorySlug);
  return subcategory ? { section, subcategory } : undefined;
}

// Every path the static build needs a clean deep-link entry file for.
// Product detail pages are added separately from the product data.
export function shopRoutePaths() {
  const paths: string[] = ["/shop", "/made-to-order", "/made-to-order/interest-form", "/policies"];
  for (const section of shopSections) {
    paths.push(`/shop/${section.slug}`);
    for (const subcategory of section.subcategories) {
      paths.push(`/shop/${section.slug}/${subcategory.slug}`);
    }
  }
  return paths;
}
