import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import {
  CreateContactEnquirySchema,
  type CreateContactEnquiryDto,
} from '../../backend/dto/create-contact-enquiry.dto';
import { EnquiryService, type EnquirySubmissionResult } from '../../services/enquiryService';
import { CATEGORIES } from '../../data/productsData';
import { PrimaryButton } from '../common/Buttons';

/**
 * ContactEnquiryForm Component
 * Production-ready commercial inquiry form utilizing React Hook Form and Zod schema validation.
 *
 * Enforces real persistence, honeypot protection, duplicate submission prevention,
 * and accessible error indicators.
 */
export const ContactEnquiryForm: React.FC = () => {
  const [submissionResult, setSubmissionResult] = useState<EnquirySubmissionResult | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateContactEnquiryDto>({
    resolver: zodResolver(CreateContactEnquirySchema),
    defaultValues: {
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      subject: '',
      categoryId: '',
      message: '',
      privacyConsent: false,
      website_hp: '',
    },
  });

  const onSubmit = async (values: CreateContactEnquiryDto) => {
    setServerError(null);
    try {
      const result = await EnquiryService.submitContact(values);
      setSubmissionResult(result);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Submission failed. Please try again.';
      setServerError(msg);
      // Notice: form data is preserved on failure
    }
  };

  const handleReset = () => {
    setSubmissionResult(null);
    setServerError(null);
    reset();
  };

  if (submissionResult) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#D9CABE] shadow-xs text-center">
        <div className="w-16 h-16 rounded-full bg-[#EBF2EC] text-[#496845] flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3.5 py-1.5 rounded-full mb-3">
          Inquiry Successfully Registered
        </span>

        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C190F] mb-4">
          Thank You for Connecting
        </h3>

        <p className="text-sm sm:text-base text-[#4A3E38] max-w-lg mx-auto leading-relaxed mb-6">
          {submissionResult.message}
        </p>

        {/* Server-Generated Reference Card */}
        <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#D9CABE] max-w-sm mx-auto mb-8">
          <span className="block text-xs uppercase font-bold tracking-wider text-[#736760] mb-1">
            Official Ticket Reference:
          </span>
          <span className="font-mono text-xl font-bold text-[#2C190F] tracking-wide">
            {submissionResult.referenceId}
          </span>
          <p className="text-[11px] text-[#736760] mt-1">
            Please retain this reference ID for correspondence with our sales desk.
          </p>
        </div>

        <PrimaryButton onClick={handleReset}>
          Submit Another Inquiry
        </PrimaryButton>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#D9CABE] shadow-xs">
      <div className="mb-6">
        <h3 className="font-serif text-2xl font-bold text-[#2C190F] mb-2">
          Business Inquiry Form
        </h3>
        <p className="text-sm text-[#736760] leading-relaxed">
          Please provide your requirements. Required fields are marked with an asterisk (<span className="text-[#A40020] font-bold">*</span>).
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-2xl bg-[#FBE6EB] border border-[#A40020]/30 text-[#A40020] text-sm flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Honeypot anti-spam field (hidden from view) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website_hp">Leave empty</label>
          <input
            id="website_hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('website_hp')}
          />
        </div>

        {/* Row 1: Full Name & Company */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="contact-fullName" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
              Full Name <span className="text-[#A40020]">*</span>
            </label>
            <input
              id="contact-fullName"
              type="text"
              placeholder="e.g. Anand Kumar"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619] ${
                errors.fullName ? 'border-[#A40020] bg-[#FBE6EB]/30' : 'border-[#D9CABE] bg-[#F8F6F0]/40'
              }`}
              {...register('fullName')}
            />
            {errors.fullName && (
              <p id="fullName-error" role="alert" className="text-xs text-[#A40020] mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.fullName.message}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-companyName" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
              Company / Enterprise
            </label>
            <input
              id="contact-companyName"
              type="text"
              placeholder="e.g. Apex Food Formulations"
              className="w-full px-4 py-3 rounded-xl border border-[#D9CABE] bg-[#F8F6F0]/40 text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619]"
              {...register('companyName')}
            />
          </div>
        </div>

        {/* Row 2: Email & Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
              Business Email <span className="text-[#A40020]">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="name@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619] ${
                errors.email ? 'border-[#A40020] bg-[#FBE6EB]/30' : 'border-[#D9CABE] bg-[#F8F6F0]/40'
              }`}
              {...register('email')}
            />
            {errors.email && (
              <p id="email-error" role="alert" className="text-xs text-[#A40020] mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.email.message}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
              Mobile / Phone Number <span className="text-[#A40020]">*</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              placeholder="+91 98765 43210"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619] ${
                errors.phone ? 'border-[#A40020] bg-[#FBE6EB]/30' : 'border-[#D9CABE] bg-[#F8F6F0]/40'
              }`}
              {...register('phone')}
            />
            {errors.phone && (
              <p id="phone-error" role="alert" className="text-xs text-[#A40020] mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.phone.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Row 3: Subject & Product Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
              Inquiry Subject <span className="text-[#A40020]">*</span>
            </label>
            <input
              id="contact-subject"
              type="text"
              placeholder="e.g. Bulk Tomato Powder Quotation"
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'subject-error' : undefined}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619] ${
                errors.subject ? 'border-[#A40020] bg-[#FBE6EB]/30' : 'border-[#D9CABE] bg-[#F8F6F0]/40'
              }`}
              {...register('subject')}
            />
            {errors.subject && (
              <p id="subject-error" role="alert" className="text-xs text-[#A40020] mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.subject.message}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-category" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
              Product Category
            </label>
            <select
              id="contact-category"
              className="w-full px-4 py-3 rounded-xl border border-[#D9CABE] bg-[#F8F6F0]/40 text-sm text-[#2C190F] transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619]"
              {...register('categoryId')}
            >
              <option value="">General Agro Processing Consultation</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {cat.number}. {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message TextArea */}
        <div>
          <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
            Detailed Message / Specifications <span className="text-[#A40020]">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            placeholder="Please detail your target volume, formulation application, required mesh size, or delivery timeline..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={`w-full px-4 py-3 rounded-xl border text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619] resize-y ${
              errors.message ? 'border-[#A40020] bg-[#FBE6EB]/30' : 'border-[#D9CABE] bg-[#F8F6F0]/40'
            }`}
            {...register('message')}
          />
          {errors.message && (
            <p id="message-error" role="alert" className="text-xs text-[#A40020] mt-1.5 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.message.message}</span>
            </p>
          )}
        </div>

        {/* Privacy Consent Checkbox */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="mt-1 w-4 h-4 rounded-sm border-[#D9CABE] text-[#496845] focus:ring-[#ED8619] cursor-pointer"
              {...register('privacyConsent')}
            />
            <span className="text-xs text-[#4A3E38] leading-relaxed">
              I agree that KANNIMAR Agro Processing may process my commercial contact details to respond to this business enquiry in accordance with our{' '}
              <a href="/privacy-policy" target="_blank" className="text-[#496845] underline font-medium">
                Privacy Policy
              </a>
              . <span className="text-[#A40020]">*</span>
            </span>
          </label>
          {errors.privacyConsent && (
            <p role="alert" className="text-xs text-[#A40020] mt-1.5 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.privacyConsent.message}</span>
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center font-medium rounded-lg px-8 py-3.5 text-base text-white bg-[#ED8619] hover:bg-[#D77611] transition-all duration-200 cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                <span>Registering Inquiry...</span>
              </>
            ) : (
              <>
                <span>Submit Commercial Inquiry</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
