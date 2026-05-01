import { z } from 'zod';

export const referralSchema = z.object({
  email: z.string().email('Enter a valid email address'),
});

export type ReferralFormData = z.infer<typeof referralSchema>;
