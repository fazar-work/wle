import { z } from 'zod';

export const LocalAuthSchema = z.object({
  mode: z.enum(['login', 'register', 'quick_demo']),
  email: z.string().trim().email('Format email tidak valid.').optional(),
  password: z.string().min(6, 'Kata sandi minimal 6 karakter.').optional(),
  full_name: z.string().trim().min(2, 'Nama minimal 2 karakter.').max(80).optional(),
});

export const UpdateProfileSchema = z.object({
  full_name: z.string().trim().min(2).max(80).optional(),
  daily_study_minutes: z.number().int().min(10).max(360).optional(),
});
