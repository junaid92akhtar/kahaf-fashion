import type { Metadata } from "next";
import { ShopGrid } from "@/components/store/shop-grid";

export const metadata: Metadata = { title: "Shop", description: "Explore the Kahaf Fashion collection." };

export default function ShopPage() {
  return <section className="section"><div className="section-heading"><div><p>Kahaf Fashion</p><h2>Collection</h2></div></div><ShopGrid /></section>;
}
