import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  variant?: 'solid' | 'outline' | 'green';
  disabled?: boolean;
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  children,
  to,
  href,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-medium rounded-lg px-6 py-3 text-base text-white transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md active:translate-y-px disabled:opacity-50 disabled:cursor-not-allowed';
  const colorClasses = 'bg-[#ED8619] hover:bg-[#D77611] text-white';

  const combinedClasses = `${baseClasses} ${colorClasses} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedClasses} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={combinedClasses}>
      {children}
    </button>
  );
};

export const SecondaryButton: React.FC<ButtonProps> = ({
  children,
  to,
  href,
  onClick,
  type = 'button',
  className = '',
  variant = 'outline',
  disabled = false,
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-medium rounded-lg px-6 py-3 text-base transition-all duration-200 cursor-pointer active:translate-y-px disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClasses =
    variant === 'green'
      ? 'border-2 border-[#496845] text-[#496845] hover:bg-[#496845] hover:text-white'
      : 'border-2 border-white text-white hover:bg-white/10';

  const combinedClasses = `${baseClasses} ${variantClasses} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedClasses} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={combinedClasses}>
      {children}
    </button>
  );
};

export const WhatsAppButton: React.FC<{
  phoneNumber?: string;
  productName?: string;
  className?: string;
  children?: React.ReactNode;
}> = ({
  phoneNumber = '919999999999',
  productName,
  className = '',
  children,
}) => {
  const configuredNumber = import.meta.env.VITE_WHATSAPP_PHONE || phoneNumber;
  const message = productName
    ? `Hello Kannimar Agro Processing, I am interested in ordering/inquiring about ${productName}. Please share specifications and wholesale rates.`
    : 'Hello Kannimar Agro Processing, I would like to enquire about your dehydrated agro products and bulk supply terms.';

  const encodedUrl = `https://wa.me/${configuredNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={encodedUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Direct enquiry on WhatsApp"
      className={`inline-flex items-center justify-center gap-2 font-medium rounded-lg px-6 py-3 text-white bg-[#25D366] hover:bg-[#20BD5A] transition-colors duration-200 shadow-sm cursor-pointer ${className}`}
    >
      <svg
        className="w-5 h-5 fill-current"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.476-.15-.677.15-.201.301-.777.978-.953 1.179-.176.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.896-.799-1.5-1.786-1.676-2.087-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.2-.301.301-.502.1-.2.05-.376-.025-.527-.075-.15-.677-1.631-.928-2.233-.244-.587-.493-.507-.677-.517-.175-.01-.376-.01-.577-.01s-.527.075-.803.376c-.276.301-1.054 1.03-1.054 2.511 0 1.481 1.079 2.91 1.23 3.111.15.201 2.124 3.243 5.144 4.549.719.311 1.28.497 1.719.637.722.23 1.38.197 1.9.12.58-.087 1.78-.727 2.03-1.43.251-.703.251-1.305.176-1.43-.075-.126-.276-.201-.577-.351zM12.04 2C6.51 2 2.03 6.48 2.03 12.01c0 1.98.58 3.86 1.68 5.48L2 22l4.67-1.64c1.56.96 3.37 1.51 5.37 1.51 5.53 0 10.01-4.48 10.01-10.01C22.05 6.48 17.57 2 12.04 2zm0 18.23c-1.75 0-3.37-.53-4.75-1.45l-.34-.23-2.77.97.98-2.69-.25-.37a8.214 8.214 0 0 1-1.28-4.45c0-4.54 3.69-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.55-3.69 8.24-8.23 8.24z" />
      </svg>
      <span>{children || 'Enquire on WhatsApp'}</span>
    </a>
  );
};
