import { z } from 'zod';

export const PROJECT_TYPES = [
  'inspection',
  'panel',
  'lighting',
  'evCharging',
  'cabling',
  'domotics',
  'other'
];

/**
 * Quote request validation, shared by the form and the server action.
 * Messages are keys of `quote.errors` in the translation files.
 */
export const quoteRequestSchema = z.object({
  name: z.string().trim().min(2, 'name').max(100, 'name'),
  phone: z
    .string()
    .trim()
    .max(30, 'phone')
    .regex(/^\+?[\d\s().\/-]+$/, 'phone')
    .refine((value) => value.replace(/\D/g, '').length >= 8, 'phone'),
  email: z.string().trim().max(200, 'email').email('email'),
  projectType: z.string().refine((value) => PROJECT_TYPES.includes(value), 'projectType'),
  message: z.string().trim().min(10, 'message').max(3000, 'message'),
  // Honeypot: hidden from people, filled in by bots.
  website: z.string().optional()
});

/** @typedef {z.infer<typeof quoteRequestSchema>} QuoteRequest */
