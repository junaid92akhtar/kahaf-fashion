import { describe, expect, it } from "vitest";
import { convertProductImageURL, getProductImages } from "./legacy-image";

describe("legacy product images", () => {
  it("supports the legacy image field", () => {
    expect(getProductImages({ image:"https://example.com/product.jpg" })).toEqual(["https://example.com/product.jpg"]);
  });

  it("prefers the images array", () => {
    expect(getProductImages({ images:["https://example.com/a.jpg","https://example.com/b.jpg"], image:"https://example.com/old.jpg" })).toHaveLength(2);
  });

  it("converts Google Drive file links", () => {
    expect(convertProductImageURL("https://drive.google.com/file/d/abc123/view")).toContain("thumbnail?id=abc123");
  });

  it("rejects unsupported photo share pages", () => {
    expect(convertProductImageURL("https://photos.google.com/share/abc")).toBe("");
  });
});
