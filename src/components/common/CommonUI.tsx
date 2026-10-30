import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle2 } from 'lucide-react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  centered?: boolean;
  className?: string;
  theme?: 'dark' | 'light';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  eyebrow,
  centered = true,
  className = '',
  theme = 'light',
}) => {
  return (
    <div className={`mb-10 sm:mb-12 ${centered ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-block text-xs uppercase font-bold tracking-widest mb-2.5 px-3 py-1 rounded-full ${
            theme === 'dark' ? 'bg-[#496845] text-white' : 'bg-[#EBF2EC] text-[#496845]'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 ${
          theme === 'dark' ? 'text-white' : 'text-[#2C190F]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base sm:text-lg leading-relaxed ${
            theme === 'dark' ? 'text-white/80' : 'text-[#736760]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export const ApplicationChip: React.FC<{ label: string; className?: string }> = ({
  label,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center text-xs font-medium px-3 py-1 rounded-full bg-[#EBF2EC] text-[#2D4739] border border-[#A3C2A0]/40 ${className}`}
    >
      {label}
    </span>
  );
};

export const BenefitList: React.FC<{ benefits: string[]; className?: string }> = ({
  benefits,
  className = '',
}) => {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {benefits.map((benefit, idx) => (
        <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-[#4A3E38]">
          <CheckCircle2 className="w-5 h-5 text-[#496845] shrink-0 mt-0.5" />
          <span>{benefit}</span>
        </li>
      ))}
    </ul>
  );
};

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

export const Breadcrumb: React.FC<{ items: BreadcrumbItem[]; className?: string }> = ({
  items,
  className = '',
}) => {
  return (
    <nav aria-label="Breadcrumb" className={`text-sm py-4 ${className}`}>
      <ol className="flex items-center flex-wrap gap-2 text-[#736760]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center gap-2">
              {item.path && !isLast ? (
                <Link to={item.path} className="hover:text-[#496845] transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? 'text-[#2C190F] font-semibold' : ''} aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
              {!isLast && <ChevronRight className="w-4 h-4 text-[#736760]/60" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
