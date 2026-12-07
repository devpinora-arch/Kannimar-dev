import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, MessageSquare, AlertCircle } from 'lucide-react';
import { FOOTER_SECTIONS } from '../../data/homeContent';
import { BUSINESS_CONFIG, BUSINESS_CONTACT } from '../../config/businessConfig';

const CURRENT_YEAR = 2026;

export const SiteFooter: React.FC = () => {

  return (
    <footer className="bg-[#2C190F] text-[#F8F6F0] pt-16 pb-8 border-t border-[#3D2619]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Column 1: Brand Profile */}
          <div className="flex flex-col">
            <Link to="/" className="mb-4 inline-block focus:outline-hidden">
              <img
                src="/logo.jpg"
                alt="Kannimar Agro Processing"
                className="h-12 w-auto object-contain rounded-md"
              />
            </Link>
            <p className="text-sm text-white/70 leading-relaxed mb-6">
              {FOOTER_SECTIONS.about.description}
            </p>
            <div className="space-y-2.5 text-xs text-white/60">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#ED8619] shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.address.formatted}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#ED8619] shrink-0" />
                <a href={BUSINESS_CONFIG.emailUrl} className="hover:text-white transition-colors">
                  {BUSINESS_CONFIG.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#ED8619] shrink-0" />
                <a href={BUSINESS_CONFIG.phoneUrl} className="hover:text-white transition-colors">
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={BUSINESS_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {BUSINESS_CONFIG.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Product Categories */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-4">
              Product Categories
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              {FOOTER_SECTIONS.categories.map((cat, idx) => (
                <li key={idx}>
                  <Link to={cat.path} className="hover:text-[#ED8619] transition-colors">
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company Navigation */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              {FOOTER_SECTIONS.company.map((item, idx) => (
                <li key={idx}>
                  <Link to={item.path} className="hover:text-[#ED8619] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quality & Compliance */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-4">
              Quality Standards
            </h4>
            <p className="text-xs text-white/70 mb-4 leading-relaxed">
              Produced in temperature-controlled sanitary environments with batch-by-batch microbiological and moisture testing.
            </p>
            <div className="space-y-2">
              {FOOTER_SECTIONS.certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded bg-white/5 border border-white/10"
                >
                  <span className="font-medium text-white/90">{cert.name}</span>
                  <span className="text-[10px] text-[#E0B85C] flex items-center gap-1 font-semibold">
                    <AlertCircle className="w-3 h-3" />
                    Dev Unverified
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {CURRENT_YEAR} Kannimar Agro Processing. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/quality" className="hover:text-white transition-colors">
              Quality Assurance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
