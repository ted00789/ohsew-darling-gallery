import { describe, expect, it } from "vitest";
import {
  contactSchema,
  contactSearchSchema,
  similarDescription,
  categories,
  galleryGroups,
  galleryItems,
} from "@/lib/sewing";

describe("Custom requests", () => {
  it("offers exactly Girls and Boys as gallery entry groups", () => {
    expect(galleryGroups.map((group) => group.name)).toEqual(["Girls", "Boys"]);
  });
  it("keeps girls clothing in Girls and boys clothing in Boys", () => {
    expect(galleryItems("Girls", "Kids’ Clothing").map((item) => item.name)).toEqual([
      "Pink floral dress",
      "Pink daisy ruffle dress",
      "Red heart-print dress",
      "Green gingham dress",
    ]);
    expect(galleryItems("Boys", "Kids’ Clothing").map((item) => item.name)).toEqual([
      "Pooh shirt & red gingham trousers",
      "Pooh shirt & red gingham shorts",
      "Green angel Christmas overall",
      "Red teddy Christmas vest",
    ]);
  });
  it("keeps each visually different bow set in its own Girls collection", () => {
    expect(galleryItems("Girls", "Hair Accessories").map((item) => item.name)).toEqual([
      "A little bundle of bows",
      "Pastel floral & mint bows",
      "Blue gingham & patterned bows",
    ]);
  });
  it("gives every gallery piece at least one photo without duplicate slides", () => {
    for (const group of galleryGroups) {
      for (const item of galleryItems(group.name)) {
        expect(item.images.length).toBeGreaterThanOrEqual(1);
        expect(new Set(item.images).size).toBe(item.images.length);
      }
    }
  });
  it("separates the pink floral dress from other colors and designs", () => {
    const pinkFloral = galleryItems("Girls").find((item) => item.name === "Pink floral dress");
    const pinkDaisy = galleryItems("Girls").find((item) => item.name === "Pink daisy ruffle dress");
    const redDress = galleryItems("Girls").find((item) => item.name === "Red heart-print dress");
    expect(pinkFloral?.images.map((image) => image.split("/").pop())).toEqual(["girls-floral-dress.jpeg"]);
    expect(pinkDaisy?.images.map((image) => image.split("/").pop())).toEqual(["gallery-pink-daisy-dress.png"]);
    expect(redDress?.images.map((image) => image.split("/").pop())).toEqual([
      "home-kids-red-dress.jpeg",
      "sewing-red-dress.jpeg",
    ]);
  });
  it("keeps matching photo sets together", () => {
    const expectedSlides = {
      "Green gingham dress": ["clothing.webp", "sewing-hero.webp"],
      "Green angel Christmas overall": [
        "gallery-green-angel-overall-flatlay.png",
        "gallery-green-angel-overall.jpeg",
      ],
      "Pooh shirt & red gingham shorts": [
        "gallery-pooh-gingham-flatlay.jpeg",
        "gallery-pooh-gingham-outfit.jpeg",
      ],
      "Blue gingham & patterned bows": [
        "gallery-patterned-bows.jpeg",
        "gallery-blue-gingham-bow.jpeg",
      ],
    };
    for (const [name, filenames] of Object.entries(expectedSlides)) {
      const group = ["Blue gingham & patterned bows", "Green gingham dress"].includes(name) ? "Girls" : "Boys";
      const item = galleryItems(group).find((entry) => entry.name === name);
      expect(item?.images.map((image) => image.split("/").pop())).toEqual(filenames);
    }
  });
  it("prefills the description with the requested item and customization option", () => {
    expect(similarDescription("Mint gingham flutter dress")).toBe(
      "I’d like something similar to Mint gingham flutter dress (or based on this design but with different colors/details).",
    );
  });
  it("requires a name", () => {
    expect(
      contactSchema.safeParse({
        name: "",
        email: "test@example.com",
        phone: "",
        description: "A dress",
      }).success,
    ).toBe(false);
  });
  it("requires a valid email", () => {
    expect(
      contactSchema.safeParse({
        name: "Sarah",
        email: "invalid",
        phone: "",
        description: "A dress",
      }).success,
    ).toBe(false);
  });
  it("requires a description", () => {
    expect(
      contactSchema.safeParse({
        name: "Sarah",
        email: "test@example.com",
        phone: "",
        description: "  ",
      }).success,
    ).toBe(false);
  });
  it("accepts an omitted phone number as an empty field", () => {
    expect(
      contactSchema.safeParse({
        name: "Sarah",
        email: "test@example.com",
        phone: "",
        description: "A dress",
      }).success,
    ).toBe(true);
  });
  it("preserves a valid request description in search", () => {
    expect(contactSearchSchema.parse({ description: "A pink bow" }).description).toBe("A pink bow");
  });
  it("includes all seven requested gallery categories", () => {
    expect(categories).toEqual([
      "Kids’ Clothing",
      "Hair Accessories",
      "Home Decor",
      "Birthday",
      "Quilts & Larger Pieces",
      "Embroidery & Appliqué",
      "Bookmarks & Small Items",
    ]);
  });
});
