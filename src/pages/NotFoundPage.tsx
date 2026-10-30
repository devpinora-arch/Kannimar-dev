import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search, HelpCircle } from 'lucide-react';
import { PrimaryButton } from '../components/common/Buttons';
import { PageContainer } from '../components/common/LayoutUtils';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="py-24 sm:py-32 bg-[#F8F6F0]">
      <PageContainer size="narrow" className="text-center">
        <span className="text-sm uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-4 py-1.5 rounded-full inline-block mb-6">
          Error 404 — Harvest Path Not Found
        </span>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C190F] mb-6">
          We Couldn't Find That Harvest
        </h1>

        <p className="text-base sm:text-lg text-[#736760] leading-relaxed max-w-xl mx-auto mb-10">
          The page or product specification you are seeking may have been renamed, moved to another category, or is undergoing seasonal review.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <PrimaryButton to="/">
            <Home className="w-4 h-4 mr-2" />
            <span>Return to Homepage</span>
          </PrimaryButton>

          <Link
            to="/products"
            className="inline-flex items-center justify-center font-medium rounded-lg px-6 py-3 text-base text-[#2C190F] bg-white border border-[#D9CABE] hover:bg-[#FAF4E8] transition-colors shadow-xs"
          >
            <Search className="w-4 h-4 mr-2 text-[#496845]" />
            <span>Browse Product Catalogue</span>
          </Link>
        </div>

        {/* Quick Links Box */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D9CABE] text-left max-w-lg mx-auto shadow-xs">
          <h3 className="font-serif text-base font-bold text-[#2C190F] mb-3 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#496845]" />
            <span>Looking for immediate assistance?</span>
          </h3>
          <ul className="space-y-2 text-sm text-[#4A3E38]">
            <li>
              • Browse{' '}
              <Link to="/products?category=tropical-berry-fruit-powders" className="text-[#496845] font-medium underline">
                Fruit Powders
              </Link>{' '}
              or{' '}
              <Link to="/products?category=leafy-cruciferous-greens" className="text-[#496845] font-medium underline">
                Botanical Greens
              </Link>
            </li>
            <li>
              • Directly order evaluation samples via{' '}
              <Link to="/request-sample" className="text-[#496845] font-medium underline">
                Sample Request
              </Link>
            </li>
            <li>
              • Speak with our commercial export desk via{' '}
              <Link to="/contact" className="text-[#496845] font-medium underline">
                Contact Sales
              </Link>
            </li>
          </ul>
        </div>
      </PageContainer>
    </div>
  );
};
