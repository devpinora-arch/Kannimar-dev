import React from 'react';
import { ShieldCheck, FileText, ArrowRight, HelpCircle } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../../data/qualityContent';
import { PrimaryButton, SecondaryButton } from '../common/Buttons';

/**
 * CertificationsSection Component
 *
 * Strict Compliance Architecture:
 * 1. Only certificates with verificationStatus === 'VERIFIED' && isPublic === true are rendered.
 * 2. If no certificates are officially verified, renders a neutral compliance section
 *    explaining that customers may contact KANNIMAR for applicable documentation.
 * 3. Does NOT display internal 'pending verification' badges to public customers.
 * 4. Does NOT fabricate certificate numbers, logos, or validity dates.
 */
export const CertificationsSection: React.FC = () => {
  // Filter for verified public certifications only
  const verifiedCertifications = CERTIFICATIONS_DATA.filter(
    (cert) => cert.verificationStatus === 'VERIFIED' && cert.isPublic === true
  );

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-y border-[#D9CABE]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3 py-1 rounded-full mb-3">
            Standards &amp; Regulatory Information
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C190F] tracking-tight leading-tight mb-4">
            Compliance &amp; Certifications
          </h2>
          <p className="text-base text-[#736760] leading-relaxed">
            We understand the regulatory rigor required by food technologists and procurement desks. Transparent documentation and compliance support are available for your quality audits.
          </p>
        </div>

        {/* Conditional Display: If verified certifications exist, render cards */}
        {verifiedCertifications.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {verifiedCertifications.map((cert) => (
              <div
                key={cert.id}
                className="bg-[#F8F6F0] rounded-3xl p-8 border border-[#D9CABE] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#EBF2EC] text-[#496845] flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    {cert.category && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#496845] bg-white px-2.5 py-1 rounded-full border border-[#D9CABE]/60">
                        {cert.category}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-xl font-bold text-[#2C190F] mb-1">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-[#736760] mb-4">
                    Issued by: {cert.issuingAuthority}
                  </p>

                  {cert.description && (
                    <p className="text-xs text-[#4A3E38] leading-relaxed mb-4">
                      {cert.description}
                    </p>
                  )}

                  {cert.certificateNumber && (
                    <div className="pt-3 border-t border-[#D9CABE]/50 text-xs text-[#2C190F]">
                      <span className="text-[#736760]">Registration No:</span>{' '}
                      <span className="font-mono font-medium">{cert.certificateNumber}</span>
                    </div>
                  )}
                </div>

                {cert.documentUrl && (
                  <div className="mt-6 pt-4 border-t border-[#D9CABE]/50">
                    <a
                      href={cert.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs font-semibold text-[#496845] hover:underline"
                    >
                      <FileText className="w-4 h-4 mr-1.5" />
                      <span>View Official Verification Document</span>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          /* Neutral Public Compliance Desk Section when no certs are verified yet */
          <div className="max-w-4xl mx-auto bg-[#F8F6F0] rounded-3xl p-8 sm:p-12 border border-[#D9CABE] shadow-xs text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#EBF2EC] text-[#496845] flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-7 h-7" />
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C190F] mb-4">
              Documentation &amp; Compliance Inquiries
            </h3>

            <p className="text-base text-[#4A3E38] leading-relaxed max-w-2xl mx-auto mb-6">
              KANNIMAR Agro Processing works toward standard commercial food safety protocols and statutory requirements. Applicable product specifications, safety parameters, food-contact declarations, and compliance certificates are furnished directly to verified business customers.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-2xl mx-auto mb-8 bg-white p-5 rounded-2xl border border-[#D9CABE]/70">
              <div className="flex items-start gap-2.5">
                <FileText className="w-4 h-4 text-[#496845] shrink-0 mt-0.5" />
                <span className="text-xs text-[#4A3E38]">Technical Data Sheets (TDS)</span>
              </div>
              <div className="flex items-start gap-2.5">
                <FileText className="w-4 h-4 text-[#ED8619] shrink-0 mt-0.5" />
                <span className="text-xs text-[#4A3E38]">Batch Certificates of Analysis</span>
              </div>
              <div className="flex items-start gap-2.5">
                <FileText className="w-4 h-4 text-[#496845] shrink-0 mt-0.5" />
                <span className="text-xs text-[#4A3E38]">Packaging Compliance Letters</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <PrimaryButton to="/contact" className="group">
                <span>Contact Compliance Desk</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </PrimaryButton>

              <SecondaryButton to="/request-sample" variant="green">
                <HelpCircle className="w-4 h-4 mr-2" />
                <span>Request Sample with COA</span>
              </SecondaryButton>
            </div>

            <p className="text-xs text-[#736760] mt-6">
              Formal audit inquiries and verification files are coordinated through our technical commercial department.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
