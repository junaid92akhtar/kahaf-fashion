"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getProduct } from "@/lib/products";
import type { Product } from "@/types/product";
import { getProductImages } from "@/lib/legacy-image";
import { createProductWhatsAppLink } from "@/lib/whatsapp";

export function ProductDetail({ id }: { id: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  useEffect(() => { getProduct(id).then(setProduct).finally(() => setLoading(false)); }, [id]);
  if (loading) return <div className="section"><div className="empty-state">Loading product...</div></div>;
  if (!product) return <div className="section"><div className="empty-state">Product not found.</div></div>;
  const images = getProductImages(product);
  const current = images[index] || images[0];
  return (
    <section className="section" style={{display:"grid",gridTemplateColumns:"minmax(0,1.1fr) minmax(280px,.9fr)",gap:"clamp(24px,5vw,72px)"}}>
      <div>
        <div style={{aspectRatio:"4/5",position:"relative",background:"#f1e9ff",overflow:"hidden"}}>
          {current && <Image src={current} alt={product.name || "Kahaf Fashion product"} fill sizes="55vw" style={{objectFit:"cover"}} />}
        </div>
        {images.length > 1 && <div style={{display:"flex",gap:8,marginTop:10,overflowX:"auto"}}>{images.map((image, itemIndex) => <button key={image} type="button" onClick={() => setIndex(itemIndex)} aria-label={`View image ${itemIndex+1}`} style={{width:78,height:94,padding:0,border:itemIndex===index?"2px solid #8053c7":"2px solid transparent",overflow:"hidden",position:"relative",flex:"0 0 auto"}}><Image src={image} alt="" fill sizes="78px" /></button>)}</div>}
      </div>
      <div style={{alignSelf:"center"}}>
        {product.category && <p className="hero-kicker">{product.category}</p>}
        <h1 style={{fontFamily:"var(--font-space)",fontSize:"clamp(42px,6vw,72px)",lineHeight:.95,letterSpacing:"-.04em",margin:"12px 0"}}>{product.name}</h1>
        <p style={{fontFamily:"var(--font-space)",fontSize:24,fontWeight:800}}>₹{Number(product.price||0).toLocaleString("en-IN")}</p>
        {product.code && <p className="product-category">Code: {product.code}</p>}
        <p style={{lineHeight:1.8,color:"#77717f",marginTop:24}}>{product.description || "No description is available for this product."}</p>
        <p style={{fontWeight:700,color:(product.stock||0)>0?"#8053c7":"#a14f64"}}>{(product.available===false || (product.stock||0)<=0) ? "Currently unavailable" : `${product.stock || "Limited"} in stock`}</p>
        <a className="button-primary" style={{marginTop:20}} href={createProductWhatsAppLink(product)} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
      </div>
    </section>
  );
}
