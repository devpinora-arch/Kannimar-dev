import React, { useState, forwardRef } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export interface PasswordInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className = '', error, id, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    const toggleVisibility = () => {
      setShowPassword((prev) => !prev);
    };

    return (
      <div className="relative w-full">
        <input
          {...props}
          ref={ref}
          id={id}
          type={showPassword ? 'text' : 'password'}
          className={`w-full px-4 py-2.5 pr-11 rounded-lg border text-[#2C190F] placeholder-[#8A7E72] focus:outline-none focus:ring-2 focus:ring-[#496845] focus:border-transparent transition-all bg-[#FCFBF8] ${
            error
              ? 'border-red-400 focus:ring-red-400'
              : 'border-[#D9CABE] hover:border-[#b8a697]'
          } ${className}`}
        />
        <button
          type="button"
          onClick={toggleVisibility}
          tabIndex={0}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          title={showPassword ? 'Hide password' : 'Show password'}
          className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#8A7E72] hover:text-[#2C190F] focus:outline-none focus:text-[#496845] transition-colors cursor-pointer"
        >
          {showPassword ? (
            <EyeOff className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Eye className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>
    );
  },
);

PasswordInput.displayName = 'PasswordInput';

