export function convertProductImageURL(link: unknown): string {
  if (typeof link !== "string") return "";
  const value = link.trim();
  if (!value) return "";
  if (value.includes("photos.app.goo.gl") || value.includes("photos.google.com")) return "";
  if (value.includes("fbcdn.net") || value.includes("facebook.com") || value.includes("instagram.com")) return "";

  const driveFile = value.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveFile) return `https://drive.google.com/thumbnail?id=${encodeURIComponent(driveFile[1])}&sz=w1600`;

  const driveOpen = value.match(/drive\.google\.com\/open\?id=([^&]+)/);
  if (driveOpen) return `https://drive.google.com/thumbnail?id=${encodeURIComponent(driveOpen[1])}&sz=w1600`;

  return value;
}

export function getProductImages(product: ProductLike): string[] {
  const candidates = Array.isArray(product.images)
    ? product.images
    : typeof product.image === "string"
      ? [product.image]
      : [];

  return candidates.map(convertProductImageURL).filter(Boolean);
}

interface ProductLike {
  images?: unknown;
  image?: unknown;
}
