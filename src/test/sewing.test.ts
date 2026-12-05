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
    ]);
    expect(galleryItems("Boys", "Kids’ Clothing").map((item) => item.name)).toEqual([
      "Embroidered shirt & gingham trousers",
      "Pooh shirt & red gingham shorts",
      "Green angel Christmas overall",
      "Red teddy Christmas vest",
    ]);
  });
  it("includes both hair-accessories collections under Girls", () => {
    expect(galleryItems("Girls", "Hair Accessories").map((item) => item.name)).toEqual([
      "A little bundle of bows",
      "Blue gingham & patterned bows",
    ]);
  });
  it("gives every gallery piece at least one photo", () => {
    for (const group of galleryGroups) {
      expect(galleryItems(group.name).every((item) => item.images.length >= 1)).toBe(true);
    }
  });
  it("keeps each newly uploaded matching set together", () => {
    const expectedSlides = {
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
      const item = galleryItems(name === "Blue gingham & patterned bows" ? "Girls" : "Boys").find(
        (entry) => entry.name === name,
      );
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
