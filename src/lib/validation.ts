import { z } from "zod";

export const productSchema = z.object({
  name: z.string().trim().min(2).max(120),
  price: z.number().finite().nonnegative(),
  category: z.string().trim().max(80).optional(),
  code: z.string().trim().max(80).optional(),
  stock: z.number().int().nonnegative().default(0),
  description: z.string().trim().max(5000).optional(),
  images: z.array(z.string().url()).min(1).max(12),
  featured: z.boolean().default(false),
  available: z.boolean().default(true),
});

export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(20),
  description: z.string().trim().min(10).max(3000),
  referenceUrl: z.string().url().optional().or(z.literal("")),
});
