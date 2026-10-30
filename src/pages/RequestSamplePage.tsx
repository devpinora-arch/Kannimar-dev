import React, { useEffect } from 'react';
import { SampleRequestHero } from '../components/sample/SampleRequestHero';
import { SampleRequestForm } from '../components/sample/SampleRequestForm';
import { ShieldCheck, Truck, Clock } from 'lucide-react';

/**
 * RequestSamplePage Component
 * Dedicated B2B product evaluation and sample trial qualification page.
 */
export const RequestSamplePage: React.FC = () => {
  useEffect(() => {
    document.title = 'Request a Sample | KANNIMAR Agro Processing';

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Request commercial evaluation samples of dehydrated vegetable powders, spray-dried fruits, and spices from KANNIMAR Agro Processing for laboratory and pilot R&D trials.'
    );

    const ogTags = [
      { property: 'og:title', content: 'Request a Sample | KANNIMAR Agro Processing' },
      { property: 'og:description', content: 'Evaluation samples for food manufacturers, seasoning compounders, and R&D developers with batch specifications.' },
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
      <SampleRequestHero />

      {/* 2. Form & Guidelines Container */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Trust & Evaluation Protocol Bar */}
          <div className="max-w-3xl mx-auto mb-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-[#D9CABE] flex items-center gap-3 shadow-xs">
              <div className="w-9 h-9 rounded-xl bg-[#EBF2EC] text-[#496845] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-xs font-bold text-[#2C190F]">Commercial B2B</strong>
                <span className="text-[11px] text-[#736760]">Food creator qualification</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#D9CABE] flex items-center gap-3 shadow-xs">
              <div className="w-9 h-9 rounded-xl bg-[#FDF3E8] text-[#ED8619] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-xs font-bold text-[#2C190F]">Air Courier</strong>
                <span className="text-[11px] text-[#736760]">Fast laboratory dispatch</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#D9CABE] flex items-center gap-3 shadow-xs">
              <div className="w-9 h-9 rounded-xl bg-[#FAF6ED] text-[#2C190F] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-xs font-bold text-[#2C190F]">Batch COA</strong>
                <span className="text-[11px] text-[#736760]">Technical sheets provided</span>
              </div>
            </div>
          </div>

          {/* Dedicated Sample Request Form */}
          <SampleRequestForm />
        </div>
      </section>
    </article>
  );
};

export default RequestSamplePage;
