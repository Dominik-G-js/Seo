import { z } from "zod";

export const bulkOptionsSchema = z.object({
  tone: z.string().max(50).optional(),
  language: z.string().max(50).optional(),
});

export type BulkOptionsDto = z.infer<typeof bulkOptionsSchema>;
