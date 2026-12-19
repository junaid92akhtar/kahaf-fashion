import { collection, getDoc, getDocs, doc } from "firebase/firestore";
import { firebaseDb } from "@/lib/firebase/client";
import type { Product } from "@/types/product";

export async function getProducts(): Promise<Product[]> {
  const snapshot = await getDocs(collection(firebaseDb, "products"));
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() } as Product));
}

export async function getProduct(id: string): Promise<Product | null> {
  const snapshot = await getDoc(doc(firebaseDb, "products", id));
  return snapshot.exists() ? ({ id: snapshot.id, ...snapshot.data() } as Product) : null;
}
