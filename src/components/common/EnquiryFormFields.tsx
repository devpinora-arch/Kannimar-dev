import React from 'react';

export interface FormFieldProps {
  id: string;
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  className?: string;
}

export const TextInput: React.FC<FormFieldProps & { type?: string }> = ({
  id,
  label,
  name,
  value,
  onChange,
  placeholder = '',
  required = false,
  error,
  type = 'text',
  className = '',
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-sm font-semibold text-[#2C190F]">
        {label} {required && <span className="text-[#A40020]">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full px-4 py-2.5 rounded-lg border bg-white text-[#2C190F] placeholder-[#736760]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#ED8619] ${
          error ? 'border-[#A40020]' : 'border-[#D9CABE] focus:border-[#ED8619]'
        }`}
      />
      {error && (
        <span id={`${id}-error`} className="text-xs text-[#A40020] font-medium">
          {error}
        </span>
      )}
    </div>
  );
};

export const TextAreaInput: React.FC<FormFieldProps & { rows?: number }> = ({
  id,
  label,
  name,
  value,
  onChange,
  placeholder = '',
  required = false,
  error,
  rows = 4,
  className = '',
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-sm font-semibold text-[#2C190F]">
        {label} {required && <span className="text-[#A40020]">*</span>}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full px-4 py-2.5 rounded-lg border bg-white text-[#2C190F] placeholder-[#736760]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#ED8619] ${
          error ? 'border-[#A40020]' : 'border-[#D9CABE] focus:border-[#ED8619]'
        }`}
      />
      {error && (
        <span id={`${id}-error`} className="text-xs text-[#A40020] font-medium">
          {error}
        </span>
      )}
    </div>
  );
};

export const SelectInput: React.FC<FormFieldProps & { options: { value: string; label: string }[] }> = ({
  id,
  label,
  name,
  value,
  onChange,
  options,
  required = false,
  error,
  className = '',
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-sm font-semibold text-[#2C190F]">
        {label} {required && <span className="text-[#A40020]">*</span>}
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full px-4 py-2.5 rounded-lg border bg-white text-[#2C190F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#ED8619] ${
          error ? 'border-[#A40020]' : 'border-[#D9CABE] focus:border-[#ED8619]'
        }`}
      >
        <option value="">Select an option</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <span id={`${id}-error`} className="text-xs text-[#A40020] font-medium">
          {error}
        </span>
      )}
    </div>
  );
};
