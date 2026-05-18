import { z } from 'zod';

export const appointmentSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  serviceId: z.string().min(1),
  serviceName: z.string().min(1),
  date: z.string().min(10),
  time: z.string().min(4),
  message: z.string().optional().default(''),
});

export const appointmentStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'cancelled']),
});
