"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/lib/products";
import type { Product } from "@/types/product";
import { ProductCard } from "@/components/store/product-card";

export function LiveProducts({ limit }: { limit?: number }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then((items) => setProducts(limit ? items.slice(0, limit) : items)).catch(() => setProducts([])).finally(() => setLoading(false));
  }, [limit]);

  if (loading) return <div className="product-grid" aria-live="polite">{[0,1,2,3].map((item) => <div key={item} className="product-card-image" />)}</div>;
  if (!products.length) return <div className="empty-state">No products are available yet.</div>;
  return <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}
