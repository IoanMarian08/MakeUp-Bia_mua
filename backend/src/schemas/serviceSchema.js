import { z } from 'zod';

export const serviceSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(8),
  duration: z.string().min(2),
  price: z.string().min(1),
  featured: z.boolean().optional().default(false),
});

export const partialServiceSchema = serviceSchema.partial();
