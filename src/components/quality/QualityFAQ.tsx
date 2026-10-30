import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { QUALITY_FAQS } from '../../data/qualityContent';

/**
 * QualityFAQ Component
 * Displays interactive FAQ accordion covering specifications, packaging options,
 * sample trials, and quality documentation.
 *
 * Strict constraint: Employs verified answers and avoids unsupported delivery or testing guarantees.
 */
export const QualityFAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-16 sm:py-20 bg-[#F8F6F0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3 py-1 rounded-full mb-3">
            Common Inquiries
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C190F] tracking-tight leading-tight mb-4">
            Quality &amp; Compliance FAQ
          </h2>
          <p className="text-sm sm:text-base text-[#736760] leading-relaxed">
            Direct answers regarding technical datasheets, commercial packaging flexibility, and evaluation samples.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {QUALITY_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#D9CABE] overflow-hidden shadow-xs transition-shadow hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#ED8619]"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-base sm:text-lg font-bold text-[#2C190F]">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-[#F8F6F0] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-[#EBF2EC] text-[#496845]' : 'text-[#736760]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-[#4A3E38] leading-relaxed border-t border-[#F2ECE3]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
