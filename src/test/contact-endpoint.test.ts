import { describe, expect, it } from "vitest";
import { FORM_ENDPOINT } from "@/routes/contact";

describe("Static contact submission", () => {
  it("sends requests to the owner's active Formspree form", () => {
    expect(FORM_ENDPOINT).toBe("https://formspree.io/f/xjywzpbz");
  });
});