"use client";

import { useEffect, useMemo, useState } from "react";
import { getProducts } from "@/lib/products";
import type { Product } from "@/types/product";
import { ProductCard } from "@/components/store/product-card";

export function ShopGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    getProducts().then(setProducts).finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => Array.from(new Set(products.map((product) => product.category).filter((value): value is string => Boolean(value)))), [products]);
  const filtered = useMemo(() => {
    const items = products.filter((product) =>
      (!category || product.category === category) &&
      (!search || `${product.name} ${product.code || ""}`.toLowerCase().includes(search.toLowerCase()))
    );
    if (sort === "price-low") return [...items].sort((a,b) => Number(a.price) - Number(b.price));
    if (sort === "price-high") return [...items].sort((a,b) => Number(b.price) - Number(a.price));
    return items;
  }, [products, category, search, sort]);

  return (
    <>
      <div className="shop-toolbar">
        <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products or codes" aria-label="Search products" />
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
          <option value="">All categories</option>
          {categories.map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
        <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
          <option value="newest">Newest</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
        </select>
      </div>
      {loading ? <div className="empty-state">Loading products...</div> : filtered.length ? <div className="product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state">No products match these filters.</div>}
    </>
  );
}
