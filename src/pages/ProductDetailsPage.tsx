import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  PackageCheck,
  FileSpreadsheet,
  ShieldAlert,
  ShoppingBag,
  Check,
  Plus,
  Minus,
} from 'lucide-react';
import { useProductBySlug, useRelatedProducts } from '../query/useProductsQuery';
import { OptimizedImage } from '../components/common/OptimizedImage';
import { getThumbnailUrl } from '../utils/imageUtils';
import type { Product } from '../types/product';
import { Breadcrumb, ApplicationChip } from '../components/common/CommonUI';
import { PageContainer, LoadingState } from '../components/common/LayoutUtils';
import { PrimaryButton, WhatsAppButton } from '../components/common/Buttons';
import { NotFoundPage } from './NotFoundPage';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { BUSINESS_CONFIG, BUSINESS_CONTACT } from '../config/businessConfig';

export const ProductDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: product, isLoading, isError } = useProductBySlug(slug);
  const { data: relatedProducts = [] } = useRelatedProducts(product?.slug, product?.categoryId, 3);

  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [adding, setAdding] = useState<boolean>(false);
  const [added, setAdded] = useState<boolean>(false);

  const { addToCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (product) {
      setSelectedImage(product.imageUrl || product.image || (product.images && product.images[0]) || '');
      document.title = `${product.name} | KANNIMAR Agro Processing`;
    }
  }, [product]);

  const handleAddToCart = async () => {
    if (!product) return;
    if (!isAuthenticated) {
      navigate(`/login?redirect=/products/${product.slug}`);
      return;
    }
    if (user?.role === 'ADMIN') {
      alert('Admin accounts cannot manage customer shopping carts. Please use a customer account.');
      return;
    }

    try {
      setAdding(true);
      await addToCart(product.id, quantity);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err: any) {
      alert(err.message || 'Failed to add item to cart');
    } finally {
      setAdding(false);
    }
  };

  if (isLoading) {
    return (
      <div className="py-24 bg-[#F8F6F0]">
        <LoadingState message="Loading verified product specification..." />
      </div>
    );
  }

  if (isError || !product) {
    return <NotFoundPage />;
  }

  // Pre-filled WhatsApp message
  const whatsappNumber = BUSINESS_CONFIG.whatsappNumber;

  return (
    <div className="py-10 bg-[#F8F6F0]">
      <PageContainer>
        {/* Breadcrumb Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <Breadcrumb
            items={[
              { label: 'Home', path: '/' },
              { label: 'Products', path: '/products' },
              { label: product.category, path: `/products#${product.categoryId}` },
              { label: product.name },
            ]}
          />

          <Link
            to="/products"
            className="inline-flex items-center text-xs font-semibold text-[#496845] hover:text-[#2C190F] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            <span>Back to All Products</span>
          </Link>
        </div>

        {/* Main Product Showcase (2 Columns) */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#D9CABE] shadow-xs mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Image Gallery Preview */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="relative rounded-2xl overflow-hidden bg-stone-100 aspect-4/3 shadow-sm border border-[#D9CABE]/50">
                <OptimizedImage
                  src={selectedImage || product.imageUrl || product.image}
                  alt={`${product.name} - ${product.category}`}
                  priority={true}
                  width={800}
                  height={600}
                  responsiveWidths={[400, 800, 1200]}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="transition-all duration-300"
                />
                <div className="absolute top-4 left-4 flex gap-1 pointer-events-none">
                  <span className="text-xs uppercase font-bold tracking-wider px-3.5 py-1.5 rounded-full bg-[#496845] text-white shadow-xs">
                    {product.category}
                  </span>
                  {product.productCode && (
                    <span className="text-xs font-mono font-medium px-2.5 py-1.5 rounded-full bg-white/95 text-stone-800 shadow-xs">
                      {product.productCode}
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnails if multiple images exist */}
              {product.images && product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImage(img)}
                      className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                        selectedImage === img
                          ? 'border-[#2D4739] ring-2 ring-[#2D4739]/30'
                          : 'border-stone-200 hover:border-stone-400 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={getThumbnailUrl(img, 120)}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        width={64}
                        height={64}
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Quality & Traceability Callout */}
              <div className="p-4 rounded-xl bg-[#FAF6ED] border border-[#D9CABE]/60 text-xs text-[#736760] space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-[#2C190F]">
                  <PackageCheck className="w-4 h-4 text-[#496845]" />
                  <span>Industrial Commercial Grade</span>
                </div>
                <p>Batch Certificate of Analysis (COA) provided with all commercial shipments.</p>
              </div>
            </div>

            {/* Right Column: Title, Metadata, Actions */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="mb-4">
                <span className="text-xs uppercase font-bold tracking-widest text-[#ED8619] block mb-1">
                  Kannimar Ingredient Dossier
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C190F] tracking-tight">
                    {product.name}
                  </h1>
                  {product.unitPrice !== undefined && product.unitPrice > 0 && (
                    <div className="text-right">
                      <div className="font-serif font-bold text-2xl text-[#2D4739]">
                        ₹{product.unitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        <span className="text-xs font-sans text-stone-500 font-normal ml-1">/ unit</span>
                      </div>
                      <div className="text-xs text-stone-600 font-medium mt-0.5">
                        {product.gstMode === 'GST_EXCLUDED'
                          ? `+ ${product.gstPercentage || 5}% GST (Excl.)`
                          : `Incl. ${product.gstPercentage || 5}% GST`}
                        {product.hsnCode && (
                          <span className="ml-2 font-mono text-[11px] text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded">
                            HSN: {product.hsnCode}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                {product.botanicalName && (
                  <p className="text-sm italic text-[#736760]">
                    Botanical Name: {product.botanicalName}
                  </p>
                )}
              </div>

              <p className="text-base text-[#4A3E38] leading-relaxed mb-6">
                {product.fullDescription || product.shortDescription}
              </p>

              {/* Quantity Selector and Add to Cart */}
              <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#E3DC handle-cart] mb-6">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <div className="flex items-center border border-[#D9CABE] bg-white rounded-lg p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      className="p-2 hover:bg-stone-100 rounded text-stone-700 disabled:opacity-40"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-bold text-stone-900">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="p-2 hover:bg-stone-100 rounded text-stone-700"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={adding}
                    className={`flex-1 inline-flex items-center justify-center gap-2 font-semibold text-sm py-3 px-6 rounded-xl transition-colors shadow-sm ${
                      added
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#2D4739] hover:bg-[#1E3026] text-white'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Cart!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>{adding ? 'Adding...' : `Add ${quantity} to Cart`}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 3 Key Benefits */}
              <div className="mb-6">
                <h3 className="text-xs uppercase font-bold tracking-wider text-[#736760] mb-3">
                  Key Quality Advantages
                </h3>
                <ul className="space-y-2.5 text-sm text-[#4A3E38]">
                  {product.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#496845] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Applications */}
              <div className="mb-8">
                <h3 className="text-xs uppercase font-bold tracking-wider text-[#736760] mb-2.5">
                  Recommended Food Processing Applications
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.applications.map((app, idx) => (
                    <ApplicationChip key={idx} label={app} />
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-[#F2ECE3]">
                <PrimaryButton to={`/request-sample?product=${product.slug}`}>
                  <FileSpreadsheet className="w-4 h-4 mr-2" />
                  <span>Request Product Sample</span>
                </PrimaryButton>

                <WhatsAppButton productName={product.name}>
                  Enquire on WhatsApp
                </WhatsAppButton>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specifications & Packaging Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Specifications Table */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D9CABE] shadow-xs">
            <h3 className="font-serif text-xl font-bold text-[#2C190F] mb-4">
              Standard Technical Specifications
            </h3>
            {product.specifications ? (
              <table className="w-full text-sm text-[#4A3E38]">
                <tbody className="divide-y divide-[#EBE4D8]">
                  {Object.entries(product.specifications).map(([key, val], idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 font-semibold text-[#2C190F] pr-4">{key}</td>
                      <td className="py-2.5 text-right">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-sm text-[#736760] italic">
                Detailed technical specifications provided upon formal request.
              </p>
            )}
          </div>

          {/* Packaging & Logistics Details */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D9CABE] shadow-xs">
            <h3 className="font-serif text-xl font-bold text-[#2C190F] mb-4">
              Commercial Packaging & Storage
            </h3>
            {product.packagingOptions ? (
              <ul className="space-y-3 text-sm text-[#4A3E38] mb-6">
                {product.packagingOptions.map((opt, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#496845] shrink-0" />
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#736760] italic mb-6">
                Custom packaging available for multi-tonne contracts.
              </p>
            )}

            <div className="p-4 rounded-xl bg-[#FFF9F2] border border-[#F3DF9F] flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#ED8619] shrink-0 mt-0.5" />
              <div className="text-xs text-[#736760] space-y-1">
                <span className="font-bold text-[#2C190F] block">Handling Recommendation</span>
                <p>
                  Store in ambient cool conditions below 22°C and relative humidity below 60%. Protect from direct sunlight and external humidity after seal breakage.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Category Ingredients */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <div className="mb-6">
              <span className="text-xs uppercase font-bold tracking-wider text-[#ED8619] block mb-1">
                Complementary Portfolio
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C190F]">
                Related Botanical Powders
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  className="bg-white rounded-2xl p-5 border border-[#D9CABE] hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div className="flex gap-4 items-center mb-4">
                    <OptimizedImage
                      src={rel.imageUrl || rel.image}
                      alt={rel.name}
                      width={128}
                      height={128}
                      className="rounded-xl shrink-0"
                      containerClassName="w-16 h-16 rounded-xl overflow-hidden shrink-0"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-[#2C190F] text-base">{rel.name}</h4>
                      <p className="text-xs text-[#736760] line-clamp-1">{rel.shortDescription}</p>
                      {rel.unitPrice !== undefined && rel.unitPrice > 0 && (
                        <p className="text-xs font-bold text-[#2D4739] mt-0.5">
                          ₹{rel.unitPrice.toLocaleString('en-IN')}
                        </p>
                      )}
                    </div>
                  </div>
                  <Link
                    to={`/products/${rel.slug}`}
                    className="text-xs font-semibold text-[#496845] hover:text-[#2C190F] inline-flex items-center gap-1 mt-auto"
                  >
                    <span>View Dossier</span>
                    <ArrowLeft className="w-3 h-3 rotate-180" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </PageContainer>
    </div>
  );
};
