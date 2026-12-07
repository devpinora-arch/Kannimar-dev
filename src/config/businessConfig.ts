/**
 * Centralized Business Configuration
 * Defines confirmed commercial identity, branding, and contact parameters
 * for KANNIMAR Agro Processing.
 *
 * Reusable across Header, Footer, Contact Page, Sample Requests, and WhatsApp integrations.
 */

export const BUSINESS_CONTACT = {
  name: 'Kannimar Agro Processing',
  email: 'kannimaragro@gmail.com',
  mobileDisplay: '7708882917',
  mobileInternational: '+917708882917',
  whatsappDigits: '917708882917',
  address: 'Kannimar Agro Processing, Koduvilarpatti, Theni - 625534.',
  emailUrl: 'mailto:kannimaragro@gmail.com',
  phoneUrl: 'tel:+917708882917',
  whatsappUrl: 'https://wa.me/917708882917',
} as const;

export interface BusinessConfig {
  businessName: string;
  legalEntity: string;
  tagline: string;
  logoPath: string;
  contactEmail: string;
  emailUrl: string;
  mobile: string;
  phoneNumber: string;
  phoneDisplay: string;
  phoneUrl: string;
  whatsapp: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  address: {
    formatted: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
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
  businessName: BUSINESS_CONTACT.name,
  legalEntity: 'Kannimar Agro Processing Private Limited',
  tagline: 'Rooted in Nature. Crafted for Quality.',
  logoPath: '/logo.jpg',
  contactEmail: BUSINESS_CONTACT.email,
  emailUrl: 'mailto:kannimaragro@gmail.com',
  mobile: '7708882917',
  phoneNumber: '7708882917',
  phoneDisplay: '7708882917',
  phoneUrl: 'tel:+917708882917',
  whatsapp: '7708882917',
  whatsappNumber: '917708882917',
  whatsappDisplay: '7708882917',
  whatsappUrl: 'https://wa.me/917708882917',
  address: {
    formatted: 'Kannimar Agro Processing, Koduvilarpatti, Theni - 625534.',
    street: 'Koduvilarpatti',
    city: 'Theni',
    state: 'Tamil Nadu',
    pincode: '625534',
    country: 'India',
    isVerified: true,
  },
  businessHours: 'Monday – Saturday: 9:00 AM – 6:00 PM IST',
  websiteUrl: 'https://kannimaragro.com',
  verificationFlags: {
    isAddressVerified: true,
    isPhoneVerified: true,
    isEmailVerified: true,
    isSmtpConfigured: false,
  },
};

/**
 * Generates official click-to-chat WhatsApp enquiry link with URL-encoded message.
 */
export function generateWhatsAppUrl(productOrSubject?: string): string {
  const base = BUSINESS_CONTACT.whatsappUrl;
  if (!productOrSubject) {
    return base;
  }
  const text = `Hello ${BUSINESS_CONTACT.name}, I would like to enquire about ${productOrSubject}.`;
  return `${base}?text=${encodeURIComponent(text)}`;
}
