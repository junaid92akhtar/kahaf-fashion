import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { getProductImages } from "@/lib/legacy-image";
import { createProductWhatsAppLink } from "@/lib/whatsapp";

export function ProductCard({ product }: { product: Product }) {
  const image = getProductImages(product)[0];
  return (
    <article className="product-card">
      <Link href={`/product/${product.id}`} className="product-card-image">
        {product.featured && <span className="product-card-badge">Featured</span>}
        {image ? (
          <Image src={image} alt={product.name || "Kahaf Fashion product"} fill sizes="(max-width:540px) 50vw, (max-width:900px) 33vw, 25vw" />
        ) : (
          <span className="empty-state">Image not available</span>
        )}
      </Link>
      <div className="product-card-info">
        <div>
          <Link href={`/product/${product.id}`}><h3>{product.name || "Unnamed product"}</h3></Link>
          {product.category && <p className="product-category">{product.category}</p>}
          <a href={createProductWhatsAppLink(product)} target="_blank" rel="noopener noreferrer" className="product-category">Order on WhatsApp</a>
        </div>
        <span className="product-price">₹{Number(product.price || 0).toLocaleString("en-IN")}</span>
      </div>
    </article>
  );
}
