import type { Metadata } from "next";
import { ProductDetail } from "@/components/store/product-detail";


export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return { title: "Product", description: `View product ${id} from Kahaf Fashion.` };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductDetail id={id} />;
}
