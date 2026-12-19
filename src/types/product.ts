export type LegacyTimestamp = {
  toDate?: () => Date;
};

export interface Product {
  id: string;
  name: string;
  price: number;
  category?: string;
  code?: string;
  stock?: number;
  description?: string;
  images?: string[];
  image?: string;
  featured?: boolean;
  available?: boolean;
  createdAt?: LegacyTimestamp | Date | string | null;
  updatedAt?: LegacyTimestamp | Date | string | null;
}
