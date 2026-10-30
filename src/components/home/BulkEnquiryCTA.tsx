import React from 'react';
import { FileSpreadsheet, ArrowRight } from 'lucide-react';
import { WhatsAppButton, SecondaryButton } from '../common/Buttons';

export const BulkEnquiryCTA: React.FC = () => {
  return (
    <section className="relative py-20 bg-[#ED8619] text-white overflow-hidden">
      {/* Decorative Warm Shapes */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-black/10 blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow */}
        <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#2C190F] bg-white/90 px-4 py-1.5 rounded-full mb-6 shadow-xs">
          Direct Farm-Gate B2B Supply
        </span>

        {/* Large White Headline */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
          Partner with Kannimar for Commercial Bulk Supply
        </h2>

        {/* Supporting Text */}
        <p className="text-base sm:text-lg text-white/95 leading-relaxed max-w-2xl mx-auto mb-10 font-normal">
          Whether you need lab evaluation samples, customized granulation mesh sizes, or reliable seasonal bulk container fulfillment, our technical team provides rapid turnaround with batch Certificate of Analysis (COA) documentation.
        </p>

        {/* Responsive Dual Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <SecondaryButton
            to="/request-sample"
            variant="solid"
            className="w-full sm:w-auto bg-[#2C190F] hover:bg-[#3D2619] text-white border-none shadow-md group"
          >
            <FileSpreadsheet className="w-5 h-5 mr-2 text-[#E0B85C]" />
            <span>Request Commercial Quote</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </SecondaryButton>

          <WhatsAppButton className="w-full sm:w-auto shadow-md">
            Direct WhatsApp Sales Desk
          </WhatsAppButton>
        </div>

        {/* Verification Note */}
        <p className="text-xs text-white/70 mt-8">
          Standard business desk response within 24 working hours • Confidentiality & Non-Disclosure (NDA) ready
        </p>
      </div>
    </section>
  );
};
