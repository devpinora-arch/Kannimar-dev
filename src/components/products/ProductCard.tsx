import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import type { Product, CategoryTheme } from '../../types/product';
import { ApplicationChip } from '../common/CommonUI';

interface ProductCardProps {
  product: Product;
  theme?: CategoryTheme;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, theme = 'green' }) => {
  // Theme color maps for borders and subtle accents
  const themeStyles = {
    green: {
      border: 'border-[#A3C2A0]/60 hover:border-[#496845]',
      badge: 'bg-[#2D4739] text-white',
      accentText: 'text-[#496845]',
      checkIcon: 'text-[#496845]',
    },
    peach: {
      border: 'border-[#F2C8B5]/60 hover:border-[#C6653B]',
      badge: 'bg-[#C6653B] text-white',
      accentText: 'text-[#C6653B]',
      checkIcon: 'text-[#C6653B]',
    },
    gold: {
      border: 'border-[#F3DF9F]/60 hover:border-[#C99424]',
      badge: 'bg-[#C99424] text-white',
      accentText: 'text-[#9A7016]',
      checkIcon: 'text-[#C99424]',
    },
    pink: {
      border: 'border-[#F5BCD0]/60 hover:border-[#BC3D6A]',
      badge: 'bg-[#BC3D6A] text-white',
      accentText: 'text-[#BC3D6A]',
      checkIcon: 'text-[#BC3D6A]',
    },
    beige: {
      border: 'border-[#D9CABE]/60 hover:border-[#4A3525]',
      badge: 'bg-[#4A3525] text-white',
      accentText: 'text-[#4A3525]',
      checkIcon: 'text-[#4A3525]',
    },
  }[theme];

  // Specific WhatsApp enquiry message per Step 9
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_PHONE || '919999999999';
  const enquiryMessage = `Hello KANNIMAR, I am interested in your ${product.name}. Please share product details, packaging options, minimum order quantity, and pricing.`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiryMessage)}`;

  return (
    <article
      className={`flex flex-col bg-white rounded-2xl overflow-hidden border ${themeStyles.border} shadow-sm hover:shadow-md transition-all duration-300`}
    >
      {/* Product Image Showcase */}
      <div className="relative w-full aspect-4/3 overflow-hidden bg-stone-100">
        <img
          src={product.imageUrl || product.image}
          alt={`${product.name} - ${product.category}`}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className={`text-[11px] uppercase font-bold tracking-wider px-3 py-1 rounded-full shadow-xs ${themeStyles.badge}`}>
            {product.category}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="flex-1 flex flex-col p-6 sm:p-7">
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2C190F] tracking-tight mb-1">
          <Link to={`/products/${product.slug}`} className="hover:text-[#ED8619] transition-colors">
            {product.name}
          </Link>
        </h3>

        {product.botanicalName && (
          <p className="text-xs italic text-[#736760] mb-3">
            {product.botanicalName}
          </p>
        )}

        <p className="text-sm text-[#4A3E38] leading-relaxed mb-5">
          {product.shortDescription}
        </p>

        {/* 3 Key Benefits */}
        <div className="mb-6">
          <strong className="block text-xs uppercase font-bold tracking-wider text-[#736760] mb-2.5">
            Key Quality Benefits
          </strong>
          <ul className="space-y-2 text-xs sm:text-sm text-[#4A3E38]">
            {product.benefits.slice(0, 3).map((benefit, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${themeStyles.checkIcon}`} />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Application Tags */}
        <div className="mb-6">
          <strong className="block text-xs uppercase font-bold tracking-wider text-[#736760] mb-2">
            Target Applications
          </strong>
          <div className="flex flex-wrap gap-1.5">
            {product.applications.slice(0, 3).map((app, idx) => (
              <ApplicationChip key={idx} label={app} />
            ))}
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="mt-auto pt-5 border-t border-[#F2ECE3] flex flex-col gap-2.5">
          {/* Primary View Details Navigation */}
          <Link
            to={`/products/${product.slug}`}
            className="w-full inline-flex items-center justify-center font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-lg bg-[#F8F6F0] hover:bg-[#FAF4E8] text-[#2C190F] border border-[#D9CABE] transition-colors group"
          >
            <span>View Full Specifications</span>
            <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Product-Specific WhatsApp Enquiry Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire on WhatsApp about ${product.name}`}
            className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2 px-3 rounded-lg text-white bg-[#25D366] hover:bg-[#20BD5A] transition-colors shadow-xs"
          >
            <svg
              className="w-4 h-4 fill-current shrink-0"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.476-.15-.677.15-.201.301-.777.978-.953 1.179-.176.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.896-.799-1.5-1.786-1.676-2.087-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.2-.301.301-.502.1-.2.05-.376-.025-.527-.075-.15-.677-1.631-.928-2.233-.244-.587-.493-.507-.677-.517-.175-.01-.376-.01-.577-.01s-.527.075-.803.376c-.276.301-1.054 1.03-1.054 2.511 0 1.481 1.079 2.91 1.23 3.111.15.201 2.124 3.243 5.144 4.549.719.311 1.28.497 1.719.637.722.23 1.38.197 1.9.12.58-.087 1.78-.727 2.03-1.43.251-.703.251-1.305.176-1.43-.075-.126-.276-.201-.577-.351zM12.04 2C6.51 2 2.03 6.48 2.03 12.01c0 1.98.58 3.86 1.68 5.48L2 22l4.67-1.64c1.56.96 3.37 1.51 5.37 1.51 5.53 0 10.01-4.48 10.01-10.01C22.05 6.48 17.57 2 12.04 2zm0 18.23c-1.75 0-3.37-.53-4.75-1.45l-.34-.23-2.77.97.98-2.69-.25-.37a8.214 8.214 0 0 1-1.28-4.45c0-4.54 3.69-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.55-3.69 8.24-8.23 8.24z" />
            </svg>
            <span>WhatsApp Enquiry</span>
          </a>
        </div>
      </div>
    </article>
  );
};
