import React from 'react';
import {
  Boxes,
  CookingPot,
  Headphones,
  FileText,
  FlaskConical,
  Handshake,
} from 'lucide-react';

interface ValueCard {
  title: string;
  category: string;
  description: string;
  icon: React.ReactNode;
}

const VALUE_PROPOSITIONS: ValueCard[] = [
  {
    category: 'Product Portfolio',
    title: 'Focused Natural Range',
    description: 'Comprehensive coverage spanning dehydrated vegetable powders, spray-dried fruits, and authentic ground spices designed for varied food formulation needs.',
    icon: <Boxes className="w-6 h-6 text-[#496845]" />,
  },
  {
    category: 'Culinary Versatility',
    title: 'Diverse Food Applications',
    description: 'Engineered for seamless integration into seasoning mixes, snack coatings, instant soup formulations, bakery premixes, beverage bases, and confectionery.',
    icon: <CookingPot className="w-6 h-6 text-[#ED8619]" />,
  },
  {
    category: 'Commercial Responsiveness',
    title: 'Direct Enquiry Support',
    description: 'Dedicated commercial correspondence team assisting procurement professionals and culinary developers with prompt quotes and order coordination.',
    icon: <Headphones className="w-6 h-6 text-[#496845]" />,
  },
  {
    category: 'Transparency',
    title: 'Comprehensive Product Details',
    description: 'Clear documentation outlining botanical origin, physical granulation options, natural aroma profiles, and recommended storage conditions.',
    icon: <FileText className="w-6 h-6 text-[#ED8619]" />,
  },
  {
    category: 'Formulation Trials',
    title: 'Evaluation Sample Access',
    description: 'Facilitating laboratory test lots and trial samples so food technologists can validate flavor release, solubility, and reconstitution prior to volume commitment.',
    icon: <FlaskConical className="w-6 h-6 text-[#496845]" />,
  },
  {
    category: 'Partnership Ethos',
    title: 'Long-Term Supply Dialogues',
    description: 'Structured commercial arrangements focusing on volume planning, scheduled delivery windows, and collaborative long-term vendor partnerships.',
    icon: <Handshake className="w-6 h-6 text-[#ED8619]" />,
  },
];

/**
 * WhyChooseKannimar Component
 * Professional B2B-oriented value propositions covering product scope, culinary versatility,
 * enquiry responsiveness, technical data, sample trials, and commercial partnership.
 *
 * Strict constraint: Avoids unverified export, lab certs, or capacity claims.
 */
export const WhyChooseKannimar: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3 py-1 rounded-full mb-3">
            B2B Commercial Value
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C190F] tracking-tight leading-tight mb-4">
            Why Partner with KANNIMAR
          </h2>
          <p className="text-base text-[#736760] leading-relaxed">
            We focus on dependable quality, transparent communication, and collaborative support to simplify ingredient procurement for food businesses.
          </p>
        </div>

        {/* 6 Value Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {VALUE_PROPOSITIONS.map((prop, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 border border-[#D9CABE] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Icon & Category Pill */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#F8F6F0] flex items-center justify-center border border-[#D9CABE]/60">
                    {prop.icon}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#736760] bg-[#FAF6ED] px-2.5 py-1 rounded-full border border-[#D9CABE]/50">
                    {prop.category}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#2C190F] mb-3">
                  {prop.title}
                </h3>

                <p className="text-sm text-[#4A3E38] leading-relaxed">
                  {prop.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F2ECE3] flex items-center text-xs text-[#496845] font-semibold">
                <span>Verified B2B Service Area</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
