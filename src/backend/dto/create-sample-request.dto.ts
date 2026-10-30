import { z } from 'zod';

export const CreateSampleRequestSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Contact person name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters'),
  companyName: z
    .string()
    .trim()
    .max(120, 'Company name cannot exceed 120 characters')
    .optional()
    .or(z.literal('')),
  email: z
    .string()
    .trim()
    .email('Please enter a valid corporate email address')
    .max(150, 'Email cannot exceed 150 characters'),
  phone: z
    .string()
    .trim()
    .min(7, 'Mobile or WhatsApp number must be at least 7 digits')
    .max(25, 'Phone number cannot exceed 25 characters')
    .regex(/^[+0-9\s\-()]+$/, 'Please enter a valid phone number'),
  country: z
    .string()
    .trim()
    .min(2, 'Country is required')
    .max(80, 'Country cannot exceed 80 characters'),
  state: z
    .string()
    .trim()
    .max(80, 'State/Region cannot exceed 80 characters')
    .optional()
    .or(z.literal('')),
  city: z
    .string()
    .trim()
    .max(80, 'City cannot exceed 80 characters')
    .optional()
    .or(z.literal('')),
  productCategory: z.string().optional().or(z.literal('')),
  product: z
    .string()
    .trim()
    .min(2, 'Please select a product from our catalogue'),
  quantity: z.string().optional().or(z.literal('')),
  quantityUnit: z.string().optional().or(z.literal('')),
  intendedApplication: z
    .string()
    .trim()
    .min(3, 'Please specify your intended application or formulation use')
    .max(300, 'Intended application cannot exceed 300 characters'),
  additionalRequirements: z
    .string()
    .trim()
    .max(2000, 'Additional requirements cannot exceed 2,000 characters')
    .optional()
    .or(z.literal('')),
  privacyConsent: z
    .boolean()
    .refine((val) => val === true, 'You must agree to the privacy policy to submit a sample request'),
  // Honeypot spam protection field
  company_website_hp: z.string().max(0, 'Spam detected').optional().or(z.literal('')),
});

export type CreateSampleRequestDto = z.infer<typeof CreateSampleRequestSchema>;
