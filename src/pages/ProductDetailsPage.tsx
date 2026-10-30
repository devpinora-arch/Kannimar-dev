import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, PackageCheck, FileSpreadsheet, ShieldAlert } from 'lucide-react';
import { ProductService } from '../services/productService';
import type { Product } from '../types/product';
import { Breadcrumb, ApplicationChip } from '../components/common/CommonUI';
import { PageContainer, LoadingState } from '../components/common/LayoutUtils';
import { PrimaryButton, WhatsAppButton } from '../components/common/Buttons';
import { NotFoundPage } from './NotFoundPage';

export const ProductDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [notFound, setNotFound] = useState<boolean>(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!slug) {
        setNotFound(true);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const item = await ProductService.getProductBySlug(slug);
        if (!item) {
          setNotFound(true);
        } else {
          setProduct(item);
          setNotFound(false);
          document.title = `${item.name} | KANNIMAR Agro Processing`;

          // Fetch related products
          const related = await ProductService.getRelatedProducts(item.slug, item.categoryId, 3);
          setRelatedProducts(related);
        }
      } catch {
        setNotFound(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  if (isLoading) {
    return (
      <div className="py-24 bg-[#F8F6F0]">
        <LoadingState message="Loading verified product specification..." />
      </div>
    );
  }

  if (notFound || !product) {
    return <NotFoundPage />;
  }

  // Pre-filled WhatsApp message per Step 9
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_PHONE || '919999999999';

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
                <img
                  src={product.imageUrl || product.image}
                  alt={`${product.name} - ${product.category}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="text-xs uppercase font-bold tracking-wider px-3.5 py-1.5 rounded-full bg-[#496845] text-white shadow-xs">
                    {product.category}
                  </span>
                </div>
              </div>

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
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C190F] tracking-tight mb-2">
                  {product.name}
                </h1>
                {product.botanicalName && (
                  <p className="text-sm italic text-[#736760]">
                    Botanical Name: {product.botanicalName}
                  </p>
                )}
              </div>

              <p className="text-base text-[#4A3E38] leading-relaxed mb-6">
                {product.fullDescription || product.shortDescription}
              </p>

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

                <WhatsAppButton phoneNumber={whatsappNumber} productName={product.name}>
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

          {/* Packaging Options */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D9CABE] shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#2C190F] mb-4">
                Available Commercial Packaging
              </h3>
              {product.packagingOptions && product.packagingOptions.length > 0 ? (
                <ul className="space-y-3 text-sm text-[#4A3E38] mb-4">
                  {product.packagingOptions.map((pack, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#ED8619] font-bold">✓</span>
                      <span>{pack}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex items-start gap-2 text-xs text-[#ED8619] bg-[#FDF3E8] p-3 rounded-lg mb-4">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Packaging specifications pending client confirmation in development data.</span>
                </div>
              )}
            </div>

            <p className="text-xs text-[#736760] pt-4 border-t border-[#F2ECE3]">
              Custom nitrogen flushing, palletized shrink wrapping, and private-label bulk container packaging available upon commercial agreement.
            </p>
          </div>
        </div>

        {/* Related Products Recommendation */}
        {relatedProducts.length > 0 && (
          <div className="pt-8 border-t border-[#D9CABE]">
            <h3 className="font-serif text-2xl font-bold text-[#2C190F] mb-6">
              Related Ingredients in {product.category}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-5 border border-[#D9CABE] shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <img
                      src={item.imageUrl || item.image}
                      alt={item.name}
                      className="w-full h-40 object-cover rounded-xl mb-3.5"
                    />
                    <span className="text-[11px] uppercase font-bold text-[#496845] block mb-1">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-lg font-bold text-[#2C190F] mb-1">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#736760] line-clamp-2 mb-4">
                      {item.shortDescription}
                    </p>
                  </div>
                  <Link
                    to={`/products/${item.slug}`}
                    className="text-xs font-bold text-[#ED8619] hover:underline"
                  >
                    View Specifications →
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

export default ProductDetailsPage;
