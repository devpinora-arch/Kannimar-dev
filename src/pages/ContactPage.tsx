import React, { useEffect } from 'react';
import { ContactHero } from '../components/contact/ContactHero';
import { ContactInfoCards } from '../components/contact/ContactInfoCards';
import { ContactEnquiryForm } from '../components/contact/ContactEnquiryForm';
import { MapPin, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG, BUSINESS_CONTACT } from '../config/businessConfig';

/**
 * ContactPage Component
 * Full-featured Contact Us page for KANNIMAR Agro Processing.
 * Features ContactHero, Centralized Business Coordinates, and React Hook Form + Zod
 * commercial enquiry submission.
 */
export const ContactPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Contact KANNIMAR | Agricultural Ingredients Enquiries';

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Connect with KANNIMAR Agro Processing. Submit bulk procurement enquiries, request custom dehydration quotes, and discuss agro ingredient specifications.'
    );

    const ogTags = [
      { property: 'og:title', content: 'Contact KANNIMAR | Agricultural Ingredients Enquiries' },
      { property: 'og:description', content: 'Commercial sourcing desk, plant coordinates, wholesale quotes, and WhatsApp sales desk for KANNIMAR agro ingredients.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: window.location.href },
    ];

    ogTags.forEach(({ property, content }) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <article className="flex flex-col w-full bg-[#F8F6F0] text-[#2C190F]">
      {/* 1. Hero */}
      <ContactHero />

      {/* 2. Main Content Grid (Form + Coordinates) */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Form Column (7 cols) */}
            <div className="lg:col-span-7">
              <ContactEnquiryForm />
            </div>

            {/* Coordinates & Direct Desk Column (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <ContactInfoCards />

              {/* Plant Corridor Notice Box */}
              <div className="bg-[#FAF6ED] rounded-3xl p-6 sm:p-7 border border-[#D9CABE]">
                <div className="flex items-start gap-3.5 mb-3">
                  <div className="w-8 h-8 rounded-xl bg-[#EBF2EC] text-[#496845] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#2C190F]">
                      Facility Corridor &amp; Logistics
                    </h4>
                    <p className="text-xs text-[#736760] leading-relaxed mt-1">
                      Located strategically within the southern agricultural processing belt of {BUSINESS_CONFIG.address.state}, facilitating direct crop intake from agrarian clusters and efficient multi-modal dispatch to seaports and industrial hubs.
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#D9CABE]/50 flex items-center gap-2 text-[11px] text-[#496845] font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>On-site visits scheduled exclusively through commercial registration</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};

export default ContactPage;
