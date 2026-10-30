import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { PrimaryButton, SecondaryButton, WhatsAppButton } from '../common/Buttons';

/**
 * QualityEnquiryCTA Component
 * Bottom conversion banner inviting food businesses and procurement teams to connect
 * for product specifications, documentation availability, and sample evaluation.
 */
export const QualityEnquiryCTA: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#2C190F] text-white relative overflow-hidden">
      {/* Subtle Grid Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#496845_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow */}
        <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#E0B85C] bg-[#496845]/80 border border-white/20 px-3.5 py-1.5 rounded-full mb-6">
          Quality &amp; Technical Support Desk
        </span>

        {/* Serif Headline */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-6 text-white">
          Need Product or Quality Information?
        </h2>

        {/* Supporting Copy */}
        <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-10">
          Contact our team to discuss product specifications, documentation availability, and sample requirements for your commercial food formulations.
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

        {/* Educational Note */}
        <p className="text-xs text-white/50 mt-8">
          Technical specifications and sample dispatches are coordinated directly with commercial food manufacturers and verified buyers.
        </p>
      </div>
    </section>
  );
};
