import type { Metadata } from "next";
import { ShopGrid } from "@/components/store/shop-grid";


export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: slug.replaceAll("-"," "), description:"Browse a Kahaf Fashion collection." };
}

export default async function CollectionPage({ params }: { params: Promise<{slug:string}> }) {
  const { slug } = await params;
  const title = slug.replaceAll("-"," ");
  return <section className="section"><div className="section-heading"><div><p>Collection</p><h2 style={{textTransform:"capitalize"}}>{title}</h2></div></div><ShopGrid /></section>;
}
