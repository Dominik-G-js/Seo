import { z } from "zod";

export const productInputSchema = z.object({
  name: z.string().min(1).max(200),
  category: z.string().min(1).max(100),
  features: z.array(z.string().min(1)).min(1).max(20),
  tone: z.string().max(50).optional(),
  language: z.string().max(50).optional(),
  model: z.string().max(100).optional(),
});

export type ProductInputDto = z.infer<typeof productInputSchema>;
