import { z } from 'zod';

export const CreateContactEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name cannot exceed 100 characters'),
  companyName: z
    .string()
    .trim()
    .max(120, 'Company name cannot exceed 120 characters')
    .optional()
    .or(z.literal('')),
  email: z
    .string()
    .trim()
    .email('Please enter a valid business email address')
    .max(150, 'Email address cannot exceed 150 characters'),
  phone: z
    .string()
    .trim()
    .min(7, 'Mobile number must be at least 7 digits')
    .max(25, 'Mobile number cannot exceed 25 characters')
    .regex(/^[+0-9\s\-()]+$/, 'Please enter a valid telephone or mobile number'),
  subject: z
    .string()
    .trim()
    .min(3, 'Subject must be at least 3 characters')
    .max(150, 'Subject cannot exceed 150 characters'),
  categoryId: z.string().optional().or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters long')
    .max(3000, 'Message cannot exceed 3,000 characters'),
  privacyConsent: z
    .boolean()
    .refine((val) => val === true, 'You must agree to the privacy policy before submitting'),
  // Honeypot spam protection field (must remain empty)
  website_hp: z.string().max(0, 'Spam detected').optional().or(z.literal('')),
});

export type CreateContactEnquiryDto = z.infer<typeof CreateContactEnquirySchema>;
