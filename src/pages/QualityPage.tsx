import React, { useEffect } from 'react';
import { QualityHero } from '../components/quality/QualityHero';
import { QualityCommitment } from '../components/quality/QualityCommitment';
import { RawMaterialSelection } from '../components/quality/RawMaterialSelection';
import { ProcessingHygiene } from '../components/quality/ProcessingHygiene';
import { QualityControl } from '../components/quality/QualityControl';
import { PackagingStorage } from '../components/quality/PackagingStorage';
import { CertificationsSection } from '../components/quality/CertificationsSection';
import { QualityFAQ } from '../components/quality/QualityFAQ';
import { QualityEnquiryCTA } from '../components/quality/QualityEnquiryCTA';

/**
 * QualityPage Component
 * Complete, production-grade Quality & Certifications view for KANNIMAR Agro Processing.
 * Comprises 9 cohesive sections strictly adhering to the design system tokens
 * (Cream #F8F6F0, Forest Green #496845, Orange #ED8619, Dark Brown #2C190F)
 * and the Zero-Hallucination verification policy.
 */
export const QualityPage: React.FC = () => {
  useEffect(() => {
    // 1. Page Title
    document.title = 'Quality & Certifications | KANNIMAR Agro Processing';

    // 2. Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      "Explore KANNIMAR Agro Processing's approach to ingredient quality, raw material screening, processing hygiene, protective packaging, and compliance documentation."
    );

    // 3. Open Graph Tags
    const ogTags = [
      { property: 'og:title', content: 'Quality & Certifications | KANNIMAR Agro Processing' },
      { property: 'og:description', content: 'Ingredient integrity, controlled dehydration, sanitary processing, and transparent B2B compliance support.' },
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

    // 4. Scroll to top on load
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <article className="flex flex-col w-full bg-[#F8F6F0] text-[#2C190F]">
      {/* 1. Quality Hero */}
      <QualityHero />

      {/* 2. Quality Commitment */}
      <QualityCommitment />

      {/* 3. Raw Material Selection & Intake Screening */}
      <RawMaterialSelection />

      {/* 4. Illustrative Food-Processing Journey & Hygiene */}
      <ProcessingHygiene />

      {/* 5. Quality Control & Analytical Assessment Dimensions */}
      <QualityControl />

      {/* 6. Packaging Protection & Storage Guidance */}
      <PackagingStorage />

      {/* 7. Certifications & Compliance Documentation Desk */}
      <CertificationsSection />

      {/* 8. Frequently Asked Questions */}
      <QualityFAQ />

      {/* 9. Technical & Quality Document Enquiry CTA */}
      <QualityEnquiryCTA />
    </article>
  );
};

export default QualityPage;
