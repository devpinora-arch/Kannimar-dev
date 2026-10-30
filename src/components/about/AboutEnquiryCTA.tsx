import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { PrimaryButton, SecondaryButton, WhatsAppButton } from '../common/Buttons';

/**
 * AboutEnquiryCTA Component
 * Bottom conversion banner inviting food businesses to initiate commercial dialogues,
 * request evaluation samples, or connect via WhatsApp.
 */
export const AboutEnquiryCTA: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#2C190F] text-white relative overflow-hidden">
      {/* Subtle Background Pattern Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#496845_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow */}
        <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#E0B85C] bg-[#496845]/80 border border-white/20 px-3.5 py-1.5 rounded-full mb-6">
          Commercial Partnership
        </span>

        {/* Strong Serif Headline */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-6 text-white">
          Let&apos;s Build Something Naturally Better.
        </h2>

        {/* Supporting Business Enquiry Text */}
        <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-10">
          Whether you are formulating a new clean-label seasoning, securing seasonal vegetable powder contracts, or evaluating spice granulations, our commercial desk is ready to support your formulation objectives.
        </p>

        {/* Action Buttons Row */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          {/* Request a Sample */}
          <PrimaryButton to="/request-sample" className="group">
            <span>Request a Sample</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </PrimaryButton>

          {/* Contact Us */}
          <SecondaryButton to="/contact" variant="outline" className="group">
            <Mail className="w-4 h-4 mr-2 text-[#E0B85C]" />
            <span>Contact Us</span>
          </SecondaryButton>

          {/* WhatsApp Direct */}
          <WhatsAppButton className="w-full sm:w-auto" />
        </div>

        {/* Assurance Note */}
        <p className="text-xs text-white/50 mt-8">
          Commercial sample kits are supplied to food processors, R&amp;D teams, and procurement managers upon verification.
        </p>
      </div>
    </section>
  );
};
