import React, { useEffect } from 'react';
import { AboutHero } from '../components/about/AboutHero';
import { OurStory } from '../components/about/OurStory';
import { MissionVision } from '../components/about/MissionVision';
import { ProcessJourney } from '../components/about/ProcessJourney';
import { ProductExpertise } from '../components/about/ProductExpertise';
import { WhyChooseKannimar } from '../components/about/WhyChooseKannimar';
import { AboutEnquiryCTA } from '../components/about/AboutEnquiryCTA';

/**
 * AboutPage Component
 * Complete, responsive About Us view for KANNIMAR Agro Processing.
 * Comprises 7 structured sections matching the established design system
 * and visual tokens (Cream #F8F6F0, Forest Green #496845, Orange #ED8619, Dark Brown #2C190F).
 */
export const AboutPage: React.FC = () => {
  useEffect(() => {
    // 1. Page Title
    document.title = 'About KANNIMAR | Agricultural Ingredients & Food Processing';

    // 2. Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Discover KANNIMAR Agro Processing: high-quality dehydrated vegetable powders, spray-dried fruit powders, and authentic heritage spices for food manufacturers and commercial formulations.'
    );

    // 3. Open Graph Tags
    const ogTags = [
      { property: 'og:title', content: 'About KANNIMAR | Agricultural Ingredients & Food Processing' },
      { property: 'og:description', content: 'Bridging fertile agricultural harvests with controlled thermal dehydration to supply clean, pure botanical ingredients worldwide.' },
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
      {/* 1. About Hero Section */}
      <AboutHero />

      {/* 2. Company Story & Sourcing Philosophy */}
      <OurStory />

      {/* 3. Mission & Vision Statements */}
      <MissionVision />

      {/* 4. Illustrative Farm-to-Factory Process Journey */}
      <ProcessJourney />

      {/* 5. Five Core Product Families */}
      <ProductExpertise />

      {/* 6. Why Choose KANNIMAR Commercial Benefits */}
      <WhyChooseKannimar />

      {/* 7. Business Enquiry & Sample Request CTA */}
      <AboutEnquiryCTA />
    </article>
  );
};

export default AboutPage;
