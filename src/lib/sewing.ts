import { z } from "zod";
import girls from "@/assets/girls-floral-dress.jpeg.asset.json";
import boys from "@/assets/boys-gingham-outfit.jpeg.asset.json";
import hairAccessories from "@/assets/hair-accessories-bows.jpeg.asset.json";
import redDress from "@/assets/home-kids-red-dress.jpeg.asset.json";
import hairBows from "@/assets/home-hair-three-bows.jpeg.asset.json";
import pinkBow from "@/assets/home-pink-gingham-bow.jpeg.asset.json";
import sewingRedDress from "@/assets/sewing-red-dress.jpeg.asset.json";
import clothing from "@/assets/clothing.webp.asset.json";
import bows from "@/assets/bows.webp.asset.json";
import home from "@/assets/home.webp.asset.json";
export const categories = [
  "Kids’ Clothing",
  "Hair Accessories",
  "Home Decor",
  "Birthday",
  "Quilts & Larger Pieces",
  "Embroidery & Appliqué",
  "Bookmarks & Small Items",
] as const;
export const galleryGroups = [
  { name: "Girls", image: girls.url, alt: "Pink floral dress with a pastel collar" },
  { name: "Boys", image: boys.url, alt: "Embroidered white shirt with red gingham trousers" },
] as const;
export type GalleryGroup = (typeof galleryGroups)[number]["name"];
type PortfolioItem = {
  name: string;
  category: (typeof categories)[number];
  images: readonly string[];
  groups: readonly GalleryGroup[];
};
export const portfolio: PortfolioItem[] = [
  {
    name: "Pink floral dress",
    category: categories[0],
    images: [girls.url, redDress.url, sewingRedDress.url, clothing.url],
    groups: ["Girls"],
  },
  {
    name: "Embroidered shirt & gingham trousers",
    category: categories[0],
    images: [boys.url, clothing.url],
    groups: ["Boys"],
  },
  {
    name: "A little bundle of bows",
    category: categories[1],
    images: [hairAccessories.url, hairBows.url, pinkBow.url, bows.url],
    groups: ["Girls"],
  },
  {
    name: "Floral embroidery hoop",
    category: categories[2],
    images: [home.url, pinkBow.url],
    groups: ["Girls", "Boys"],
  },
  {
    name: "Pastel birthday bunting",
    category: categories[3],
    images: [home.url, hairBows.url, pinkBow.url],
    groups: ["Girls", "Boys"],
  },
  {
    name: "Keepsake patchwork quilt",
    category: categories[4],
    images: [home.url, pinkBow.url],
    groups: ["Girls", "Boys"],
  },
  {
    name: "Sweet floral embroidery",
    category: categories[5],
    images: [home.url, girls.url, pinkBow.url],
    groups: ["Girls", "Boys"],
  },
  {
    name: "Little fabric keepsakes",
    category: categories[6],
    images: [bows.url, hairAccessories.url, hairBows.url],
    groups: ["Girls", "Boys"],
  },
];
export function galleryItems(group: GalleryGroup, category = "All") {
  return portfolio.filter((item) => item.groups.includes(group) && (category === "All" || item.category === category));
}
export const similarDescription = (name: string) =>
  `I’d like something similar to ${name} (or based on this design but with different colors/details).`;
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  phone: z.string().trim().max(40),
  description: z.string().trim().min(1, "Please describe what you’d like made.").max(5000),
});
export const contactSearchSchema = z.object({
  description: z.string().max(5000).optional().catch(""),
});
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | OhSEWDear` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | OhSEWDear` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
