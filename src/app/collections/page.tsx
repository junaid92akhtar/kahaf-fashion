import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title:"Collections", description:"Explore Kahaf Fashion collections." };

const collections = ["Zari Work","Hand Work","Neckline Design","Sleeve Work","Bridal","Party Wear"];

export default function CollectionsPage() {
  return <section className="section"><div className="section-heading"><div><p>Discover</p><h2>Collections</h2></div></div><div className="collection-grid">{collections.map((name) => <Link href={`/collections/${name.toLowerCase().replaceAll(" ","-")}`} className="collection-card" key={name}><h2>{name}</h2></Link>)}</div></section>;
}
