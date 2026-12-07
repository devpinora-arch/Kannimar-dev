import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Loader2, ArrowRight, FlaskConical } from 'lucide-react';
import {
  CreateSampleRequestSchema,
  type CreateSampleRequestDto,
} from '../../backend/dto/create-sample-request.dto';
import { EnquiryService, type EnquirySubmissionResult } from '../../services/enquiryService';
import { CATEGORIES } from '../../data/productsData';
import { useProducts } from '../../query/useProductsQuery';
import { PrimaryButton } from '../common/Buttons';

/**
 * SampleRequestForm Component
 * Full-scale B2B sample qualification and trial order request form.
 * Supports URL preselection via `?product=moringa-powder`.
 */
export const SampleRequestForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preselectedProductSlug = searchParams.get('product') || '';
  const { data: products = [] } = useProducts();

  // Validate if preselected product slug exists in live catalogue
  const matchedPreselectedProduct = products.find(
    (p) => p.slug === preselectedProductSlug || p.id === preselectedProductSlug
  );

  const [submissionResult, setSubmissionResult] = useState<EnquirySubmissionResult | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    matchedPreselectedProduct ? matchedPreselectedProduct.categoryId : ''
  );

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateSampleRequestDto>({
    resolver: zodResolver(CreateSampleRequestSchema),
    defaultValues: {
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      country: 'India',
      state: '',
      city: '',
      productCategory: matchedPreselectedProduct ? matchedPreselectedProduct.categoryId : '',
      product: matchedPreselectedProduct ? matchedPreselectedProduct.slug : '',
      quantity: '250g',
      quantityUnit: 'Grams',
      intendedApplication: '',
      additionalRequirements: '',
      privacyConsent: false,
      company_website_hp: '',
    },
  });

  // Sync preselected product once products load from API
  useEffect(() => {
    if (matchedPreselectedProduct) {
      if (!selectedCategory) {
        setSelectedCategory(matchedPreselectedProduct.categoryId);
      }
      setValue('productCategory', matchedPreselectedProduct.categoryId);
      setValue('product', matchedPreselectedProduct.slug);
    }
  }, [matchedPreselectedProduct, setValue, selectedCategory]);

  // Filter products by selected category if user changes category
  const filteredProducts = selectedCategory
    ? products.filter((p) => p.categoryId === selectedCategory)
    : products;

  const onSubmit = async (values: CreateSampleRequestDto) => {
    setServerError(null);
    try {
      const result = await EnquiryService.submitSampleRequest(values);
      setSubmissionResult(result);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Sample registration failed. Please try again.';
      setServerError(msg);
    }
  };

  const handleReset = () => {
    setSubmissionResult(null);
    setServerError(null);
    reset();
  };

  if (submissionResult) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#D9CABE] shadow-xs text-center max-w-2xl mx-auto">
        <div className="w-16 h-16 rounded-full bg-[#EBF2EC] text-[#496845] flex items-center justify-center mx-auto mb-6">
          <FlaskConical className="w-8 h-8" />
        </div>

        <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#496845] bg-[#EBF2EC] px-3.5 py-1.5 rounded-full mb-3">
          Sample Request Logged
        </span>

        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C190F] mb-4">
          Trial Request Registered
        </h3>

        <p className="text-sm sm:text-base text-[#4A3E38] max-w-lg mx-auto leading-relaxed mb-6">
          {submissionResult.message}
        </p>

        {/* Server Reference Card */}
        <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#D9CABE] max-w-sm mx-auto mb-8">
          <span className="block text-xs uppercase font-bold tracking-wider text-[#736760] mb-1">
            Sample Ticket ID:
          </span>
          <span className="font-mono text-xl font-bold text-[#2C190F] tracking-wide">
            {submissionResult.referenceId}
          </span>
          <p className="text-[11px] text-[#736760] mt-1">
            Our technical support desk will verify laboratory credentials and confirm dispatch details.
          </p>
        </div>

        <PrimaryButton onClick={handleReset}>
          Request Additional Sample
        </PrimaryButton>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#D9CABE] shadow-xs max-w-3xl mx-auto">
      <div className="mb-8">
        <span className="text-xs uppercase font-bold tracking-widest text-[#496845] mb-2 block">
          Qualification &amp; Formulation Trials
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C190F] mb-3">
          Product Sample Application
        </h3>
        <p className="text-sm text-[#736760] leading-relaxed">
          Please provide company and formulation parameters to evaluate powder solubility, mesh consistency, and aroma release. Required fields marked with an asterisk (<span className="text-[#A40020] font-bold">*</span>).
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

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        {/* Honeypot field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="company_website_hp">Leave empty</label>
          <input
            id="company_website_hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('company_website_hp')}
          />
        </div>

        {/* Section 1: Contact & Organization */}
        <div>
          <h4 className="font-serif text-lg font-bold text-[#2C190F] mb-4 pb-2 border-b border-[#F2ECE3]">
            1. Commercial Contact Coordinates
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="sample-fullName" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
                Contact Person Name <span className="text-[#A40020]">*</span>
              </label>
              <input
                id="sample-fullName"
                type="text"
                placeholder="e.g. Dr. Priya Sundaram"
                aria-invalid={Boolean(errors.fullName)}
                className={`w-full px-4 py-3 rounded-xl border text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619] ${
                  errors.fullName ? 'border-[#A40020] bg-[#FBE6EB]/30' : 'border-[#D9CABE] bg-[#F8F6F0]/40'
                }`}
                {...register('fullName')}
              />
              {errors.fullName && (
                <p role="alert" className="text-xs text-[#A40020] mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.fullName.message}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="sample-companyName" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
                Company / Organization
              </label>
              <input
                id="sample-companyName"
                type="text"
                placeholder="e.g. Apex Nutrition Formulations"
                className="w-full px-4 py-3 rounded-xl border border-[#D9CABE] bg-[#F8F6F0]/40 text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619]"
                {...register('companyName')}
              />
            </div>

            <div>
              <label htmlFor="sample-email" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
                Corporate Email <span className="text-[#A40020]">*</span>
              </label>
              <input
                id="sample-email"
                type="email"
                placeholder="priya@apexnutrition.com"
                aria-invalid={Boolean(errors.email)}
                className={`w-full px-4 py-3 rounded-xl border text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619] ${
                  errors.email ? 'border-[#A40020] bg-[#FBE6EB]/30' : 'border-[#D9CABE] bg-[#F8F6F0]/40'
                }`}
                {...register('email')}
              />
              {errors.email && (
                <p role="alert" className="text-xs text-[#A40020] mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.email.message}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="sample-phone" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
                Mobile / WhatsApp <span className="text-[#A40020]">*</span>
              </label>
              <input
                id="sample-phone"
                type="tel"
                placeholder="+91 98765 43210"
                aria-invalid={Boolean(errors.phone)}
                className={`w-full px-4 py-3 rounded-xl border text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619] ${
                  errors.phone ? 'border-[#A40020] bg-[#FBE6EB]/30' : 'border-[#D9CABE] bg-[#F8F6F0]/40'
                }`}
                {...register('phone')}
              />
              {errors.phone && (
                <p role="alert" className="text-xs text-[#A40020] mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.phone.message}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Section 2: Destination Geography */}
        <div>
          <h4 className="font-serif text-lg font-bold text-[#2C190F] mb-4 pb-2 border-b border-[#F2ECE3]">
            2. Destination Geography
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label htmlFor="sample-country" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
                Country <span className="text-[#A40020]">*</span>
              </label>
              <input
                id="sample-country"
                type="text"
                placeholder="India"
                aria-invalid={Boolean(errors.country)}
                className={`w-full px-4 py-3 rounded-xl border text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619] ${
                  errors.country ? 'border-[#A40020] bg-[#FBE6EB]/30' : 'border-[#D9CABE] bg-[#F8F6F0]/40'
                }`}
                {...register('country')}
              />
              {errors.country && (
                <p role="alert" className="text-xs text-[#A40020] mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.country.message}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="sample-state" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
                State / Region
              </label>
              <input
                id="sample-state"
                type="text"
                placeholder="e.g. Karnataka"
                className="w-full px-4 py-3 rounded-xl border border-[#D9CABE] bg-[#F8F6F0]/40 text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619]"
                {...register('state')}
              />
            </div>

            <div>
              <label htmlFor="sample-city" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
                City / Town
              </label>
              <input
                id="sample-city"
                type="text"
                placeholder="e.g. Bengaluru"
                className="w-full px-4 py-3 rounded-xl border border-[#D9CABE] bg-[#F8F6F0]/40 text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619]"
                {...register('city')}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Ingredient Selection */}
        <div>
          <h4 className="font-serif text-lg font-bold text-[#2C190F] mb-4 pb-2 border-b border-[#F2ECE3]">
            3. Target Ingredient &amp; Formulation
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label htmlFor="sample-category" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
                Filter by Category
              </label>
              <select
                id="sample-category"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setValue('productCategory', e.target.value);
                }}
                className="w-full px-4 py-3 rounded-xl border border-[#D9CABE] bg-[#F8F6F0]/40 text-sm text-[#2C190F] transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619]"
              >
                <option value="">All 5 Product Families</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.number}. {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="sample-product" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
                Target Product <span className="text-[#A40020]">*</span>
              </label>
              <select
                id="sample-product"
                aria-invalid={Boolean(errors.product)}
                className={`w-full px-4 py-3 rounded-xl border text-sm text-[#2C190F] transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619] ${
                  errors.product ? 'border-[#A40020] bg-[#FBE6EB]/30' : 'border-[#D9CABE] bg-[#F8F6F0]/40'
                }`}
                {...register('product')}
              >
                <option value="">Select a Product from Catalogue</option>
                {filteredProducts.map((p) => (
                  <option key={p.id} value={p.slug}>
                    {p.name} ({p.category})
                  </option>
                ))}
              </select>
              {errors.product && (
                <p role="alert" className="text-xs text-[#A40020] mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.product.message}</span>
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label htmlFor="sample-quantity" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
                Evaluation Sample Quantity
              </label>
              <select
                id="sample-quantity"
                className="w-full px-4 py-3 rounded-xl border border-[#D9CABE] bg-[#F8F6F0]/40 text-sm text-[#2C190F] transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619]"
                {...register('quantity')}
              >
                <option value="100g">100g (Standard Lab Formulation Trial)</option>
                <option value="250g">250g (Sensory &amp; Solubility Evaluation)</option>
                <option value="500g">500g (Pilot Batch Trial)</option>
                <option value="1kg">1kg (Extended Application Trial)</option>
              </select>
            </div>

            <div>
              <label htmlFor="sample-app" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
                Intended Application / Formulation <span className="text-[#A40020]">*</span>
              </label>
              <input
                id="sample-app"
                type="text"
                placeholder="e.g. Dry Seasoning Premix, Soup Base, Bakery"
                aria-invalid={Boolean(errors.intendedApplication)}
                className={`w-full px-4 py-3 rounded-xl border text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619] ${
                  errors.intendedApplication ? 'border-[#A40020] bg-[#FBE6EB]/30' : 'border-[#D9CABE] bg-[#F8F6F0]/40'
                }`}
                {...register('intendedApplication')}
              />
              {errors.intendedApplication && (
                <p role="alert" className="text-xs text-[#A40020] mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.intendedApplication.message}</span>
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="sample-reqs" className="block text-xs font-bold uppercase tracking-wider text-[#2C190F] mb-1.5">
              Additional Technical Requirements (Optional)
            </label>
            <textarea
              id="sample-reqs"
              rows={3}
              placeholder="Specify mesh granulation preferences, target annual commercial volume, or required COA parameters..."
              className="w-full px-4 py-3 rounded-xl border border-[#D9CABE] bg-[#F8F6F0]/40 text-sm text-[#2C190F] placeholder:text-[#736760]/60 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#ED8619] resize-y"
              {...register('additionalRequirements')}
            />
          </div>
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
              I certify that this sample request is for commercial formulation or institutional evaluation. I agree to the processing of business contact details per the{' '}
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

        {/* Submit Action */}
        <div className="pt-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center font-medium rounded-lg px-8 py-3.5 text-base text-white bg-[#ED8619] hover:bg-[#D77611] transition-all duration-200 cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                <span>Submitting Sample Ticket...</span>
              </>
            ) : (
              <>
                <span>Submit Commercial Sample Request</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
