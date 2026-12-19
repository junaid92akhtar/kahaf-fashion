export const WHATSAPP_NUMBER = "919867495547";

export function createProductWhatsAppLink(product: {
  name?: string;
  price?: number;
  category?: string;
  code?: string;
  id?: string;
}) {
  const message = [
    "Hello Kahaf Fashion,",
    "",
    "I am interested in this product:",
    "",
    `Product: ${product.name || ""}`,
    `Price: ₹${product.price || 0}`,
    `Category: ${product.category || "N/A"}`,
    `Code: ${product.code || "N/A"}`,
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
