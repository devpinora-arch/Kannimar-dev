import React from 'react';
import { Mail, Phone, MapPin, Clock, AlertTriangle, RefreshCw } from 'lucide-react';
import { PrimaryButton } from './Buttons';

export const PageContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
  size?: 'default' | 'narrow' | 'wide';
}> = ({ children, className = '', size = 'default' }) => {
  const sizeClasses =
    size === 'narrow'
      ? 'max-w-4xl'
      : size === 'wide'
      ? 'max-w-7xl'
      : 'max-w-6xl';

  return (
    <div className={`w-full mx-auto px-4 sm:px-6 lg:px-8 ${sizeClasses} ${className}`}>
      {children}
    </div>
  );
};

export const LoadingState: React.FC<{ message?: string }> = ({
  message = 'Loading natural agro harvest data...',
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <RefreshCw className="w-8 h-8 text-[#496845] animate-spin mb-4" />
      <p className="text-base text-[#736760] font-medium">{message}</p>
    </div>
  );
};

export const ErrorState: React.FC<{
  title?: string;
  message?: string;
  onRetry?: () => void;
}> = ({
  title = 'Unable to Load Content',
  message = 'An unexpected error occurred while loading this section. Please try again.',
  onRetry,
}) => {
  return (
    <div className="p-8 text-center bg-white rounded-2xl border border-[#D9CABE] shadow-sm max-w-lg mx-auto my-12">
      <AlertTriangle className="w-10 h-10 text-[#ED8619] mx-auto mb-3" />
      <h3 className="font-serif text-xl font-bold text-[#2C190F] mb-2">{title}</h3>
      <p className="text-sm text-[#736760] mb-6">{message}</p>
      {onRetry && (
        <PrimaryButton onClick={onRetry}>
          Retry Connection
        </PrimaryButton>
      )}
    </div>
  );
};

export const ContactInfoCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`bg-white rounded-2xl p-6 sm:p-8 border border-[#D9CABE] shadow-sm ${className}`}>
      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2C190F] mb-6">
        Kannimar Agro Processing
      </h3>
      <ul className="space-y-4 text-sm sm:text-base text-[#4A3E38]">
        <li className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-[#496845] shrink-0 mt-1" />
          <div>
            <strong className="block text-[#2C190F]">Manufacturing & Dehydration Plant</strong>
            <span>Agricultural Processing Corridor, Tamil Nadu, India</span>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <Mail className="w-5 h-5 text-[#496845] shrink-0 mt-1" />
          <div>
            <strong className="block text-[#2C190F]">Commercial Desk</strong>
            <a href="mailto:commercial@kannimaragro.example" className="hover:text-[#496845]">
              commercial@kannimaragro.example
            </a>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <Phone className="w-5 h-5 text-[#496845] shrink-0 mt-1" />
          <div>
            <strong className="block text-[#2C190F]">Direct Inquiries / WhatsApp</strong>
            <span>+91 99999 99999 (Commercial Office)</span>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-[#496845] shrink-0 mt-1" />
          <div>
            <strong className="block text-[#2C190F]">Operating Hours</strong>
            <span>Mon — Sat: 08:30 AM – 06:30 PM IST</span>
          </div>
        </li>
      </ul>
    </div>
  );
};
