import React from 'react';
import { Mail, Phone, Clock, MapPin, MessageSquare } from 'lucide-react';
import { BUSINESS_CONFIG, BUSINESS_CONTACT } from '../../config/businessConfig';
import { WhatsAppButton } from '../common/Buttons';

/**
 * ContactInfoCards Component
 * Renders centralized contact parameters, plant coordinates, and business hours.
 */
export const ContactInfoCards: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      {/* Primary Coordinates Card */}
      <div className="bg-white rounded-3xl p-8 border border-[#D9CABE] shadow-xs">
        <h3 className="font-serif text-2xl font-bold text-[#2C190F] mb-6">
          Commercial Desk
        </h3>

        <div className="space-y-6">
          {/* Email */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#EBF2EC] text-[#496845] flex items-center justify-center shrink-0 mt-0.5">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs uppercase font-bold tracking-wider text-[#736760] mb-0.5">
                Email Inquiries
              </span>
              <a
                href={BUSINESS_CONTACT.emailUrl}
                className="font-medium text-[#2C190F] hover:text-[#496845] transition-colors"
              >
                {BUSINESS_CONTACT.email}
              </a>
              <p className="text-[11px] text-[#736760] mt-0.5">
                Technical quotes &amp; corporate inquiries
              </p>
            </div>
          </div>

          {/* Telephone */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#FDF3E8] text-[#ED8619] flex items-center justify-center shrink-0 mt-0.5">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs uppercase font-bold tracking-wider text-[#736760] mb-0.5">
                Sales Hotline
              </span>
              <a
                href={BUSINESS_CONTACT.phoneUrl}
                className="font-medium text-[#2C190F] hover:text-[#ED8619] transition-colors"
              >
                {BUSINESS_CONTACT.mobileDisplay}
              </a>
              <p className="text-[11px] text-[#736760] mt-0.5">
                Direct phone consultation with trade desk
              </p>
            </div>
          </div>

          {/* WhatsApp Direct Desk */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#EAF7EE] text-[#25D366] flex items-center justify-center shrink-0 mt-0.5">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs uppercase font-bold tracking-wider text-[#736760] mb-0.5">
                WhatsApp Desk
              </span>
              <a
                href={BUSINESS_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#2C190F] hover:text-[#25D366] transition-colors"
              >
                {BUSINESS_CONTACT.mobileDisplay}
              </a>
              <p className="text-[11px] text-[#736760] mt-0.5">
                Direct click-to-chat messaging
              </p>
            </div>
          </div>

          {/* Plant Coordinates */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF6ED] text-[#2C190F] flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs uppercase font-bold tracking-wider text-[#736760] mb-0.5">
                Processing Plant Corridor
              </span>
              <p className="font-medium text-[#2C190F]">
                {BUSINESS_CONTACT.address}
              </p>
              <p className="text-[11px] text-[#736760] mt-0.5">
                Facility appointments arranged via commercial desk
              </p>
            </div>
          </div>

          {/* Hours */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#EBF2EC] text-[#496845] flex items-center justify-center shrink-0 mt-0.5">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs uppercase font-bold tracking-wider text-[#736760] mb-0.5">
                Operating Hours
              </span>
              <p className="font-medium text-[#2C190F]">
                {BUSINESS_CONFIG.businessHours}
              </p>
            </div>
          </div>
        </div>

        {/* WhatsApp Fast Track Box */}
        <div className="mt-8 pt-6 border-t border-[#D9CABE] space-y-3">
          <WhatsAppButton className="w-full text-center" />
          <p className="text-xs text-[#736760] text-center">
            Instant messaging available during active trade hours
          </p>
        </div>
      </div>
    </div>
  );
};
