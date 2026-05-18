import { z } from 'zod';

export const portfolioSchema = z.object({
  title: z.string().min(2),
  category: z.enum(['Bridal', 'Evening', 'Glam', 'Natural', 'Editorial']),
  description: z.string().min(5),
  imageUrl: z.string().url(),
});

export const partialPortfolioSchema = portfolioSchema.partial();
