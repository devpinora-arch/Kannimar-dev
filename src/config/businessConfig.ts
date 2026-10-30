/**
 * Centralized Business Configuration
 * Defines confirmed commercial identity, contact parameters, and plant coordinates
 * for KANNIMAR Agro Processing.
 *
 * Reusable across Header, Footer, Contact Page, Sample Requests, and WhatsApp integrations.
 * Note: External endpoints and phone numbers use environment variables with fallback
 * defaults. Unverified items are strictly flagged.
 */

export interface BusinessConfig {
  businessName: string;
  legalEntity: string;
  tagline: string;
  contactEmail: string;
  phoneNumber: string;
  whatsappNumber: string;
  address: {
    corridor: string;
    state: string;
    country: string;
    formatted: string;
    isVerified: boolean;
  };
  businessHours: string;
  websiteUrl: string;
  verificationFlags: {
    isAddressVerified: boolean;
    isPhoneVerified: boolean;
    isEmailVerified: boolean;
    isSmtpConfigured: boolean;
  };
}

export const BUSINESS_CONFIG: BusinessConfig = {
  businessName: 'KANNIMAR Agro Processing',
  legalEntity: 'Kannimar Agro Processing Private Limited',
  tagline: 'Rooted in Nature. Crafted for Quality.',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'enquiries@kannimaragro.com',
  phoneNumber: import.meta.env.VITE_CONTACT_PHONE || '+91 99999 99999',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_PHONE || '919999999999',
  address: {
    corridor: 'Agricultural Processing Corridor',
    state: 'Tamil Nadu',
    country: 'India',
    formatted: 'Agricultural Processing Corridor, Tamil Nadu, India',
    isVerified: false, // Flagged pending exact survey / plot registration documentation
  },
  businessHours: 'Monday – Saturday: 9:00 AM – 6:00 PM IST',
  websiteUrl: 'https://kannimaragro.com',
  verificationFlags: {
    isAddressVerified: false,
    isPhoneVerified: false,
    isEmailVerified: false,
    isSmtpConfigured: Boolean(import.meta.env.VITE_SMTP_HOST),
  },
};

/**
 * Generates official click-to-chat WhatsApp enquiry link with URL-encoded message.
 */
export function generateWhatsAppUrl(productOrSubject?: string): string {
  const base = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}`;
  if (!productOrSubject) {
    const text = `Hello ${BUSINESS_CONFIG.businessName}, I would like to enquire about your agricultural processing ingredients.`;
    return `${base}?text=${encodeURIComponent(text)}`;
  }
  const text = `Hello ${BUSINESS_CONFIG.businessName}, I would like to enquire about ${productOrSubject}. Please share product specifications, packaging options, and pricing.`;
  return `${base}?text=${encodeURIComponent(text)}`;
}

