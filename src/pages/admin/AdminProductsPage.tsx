import React, { useEffect, useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  Edit2,
  Power,
  Image as ImageIcon,
  Upload,
  X,
  Star,
  Trash2,
  Eye,
  AlertTriangle,
} from 'lucide-react';
import {
  adminService,
  type AdminProduct,
  type AdminProductImage,
  type AdminProductsListResponse,
} from '../../services/adminService';
import { LoadingState, ErrorState } from '../../components/common/LayoutUtils';
import { invalidateProductQueries } from '../../query/queryClient';

export const AdminProductsPage: React.FC = () => {
  const [data, setData] = useState<AdminProductsListResponse | null>(null);
  const [page, setPage] = useState<number>(1);
  const [statusFilter, setStatusFilter] = useState<'active' | 'inactive' | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Modals state
  const [isCreateOpen, setIsCreateOpen] = useState<boolean>(false);
  const [isEditOpen, setIsEditOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<AdminProduct | null>(null);

  // Status toggle modal (with mandatory remark on deactivate)
  const [statusModalProduct, setStatusModalProduct] = useState<AdminProduct | null>(null);
  const [deactivateRemark, setDeactivateRemark] = useState<string>('');
  const [statusUpdating, setStatusUpdating] = useState<boolean>(false);

  // Image modal state
  const [imageModalProduct, setImageModalProduct] = useState<AdminProduct | null>(null);
  const [productImages, setProductImages] = useState<AdminProductImage[]>([]);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);
  const [imageToDelete, setImageToDelete] = useState<AdminProductImage | null>(null);
  const [isDeletingImage, setIsDeletingImage] = useState<boolean>(false);

  // Form states for Create/Edit
  const [formData, setFormData] = useState<{
    productCode: string;
    productName: string;
    description: string;
    unitPrice: number;
    gstMode: 'GST_INCLUDED' | 'GST_EXCLUDED';
    gstPercentage: number;
    hsnCode: string;
    isActive: boolean;
    remark: string;
  }>({
    productCode: '',
    productName: '',
    description: '',
    unitPrice: 0,
    gstMode: 'GST_INCLUDED',
    gstPercentage: 5,
    hsnCode: '1515',
    isActive: true,
    remark: '',
  });
  const [formSubmitting, setFormSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      const res = await adminService.getProducts({
        page,
        limit: 10,
        status: statusFilter === 'all' ? undefined : statusFilter,
        search: debouncedSearch.trim() || undefined,
      });
      setData(res);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load products');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    document.title = 'Product Management | KANNIMAR Admin';
    loadProducts();
  }, [page, statusFilter, debouncedSearch]);

  const handleOpenCreate = () => {
    setFormData({
      productCode: '',
      productName: '',
      description: '',
      unitPrice: 100,
      gstMode: 'GST_INCLUDED',
      gstPercentage: 5,
      hsnCode: '1515',
      isActive: true,
      remark: '',
    });
    setFormError(null);
    setIsCreateOpen(true);
  };

  const handleOpenEdit = (prod: AdminProduct) => {
    setSelectedProduct(prod);
    setFormData({
      productCode: prod.productCode,
      productName: prod.productName,
      description: prod.description || '',
      unitPrice: prod.unitPrice,
      gstMode: prod.gstMode || 'GST_INCLUDED',
      gstPercentage: prod.gstPercentage !== undefined ? prod.gstPercentage : 5,
      hsnCode: prod.hsnCode || '1515',
      isActive: prod.isActive,
      remark: '',
    });
    setFormError(null);
    setIsEditOpen(true);
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.productCode.trim() || !formData.productName.trim() || formData.unitPrice <= 0) {
      setFormError('Please enter valid product code, name, and price.');
      return;
    }

    try {
      setFormSubmitting(true);
      setFormError(null);
      await adminService.createProduct({
        productCode: formData.productCode.trim().toUpperCase(),
        productName: formData.productName.trim(),
        description: formData.description.trim(),
        unitPrice: Number(formData.unitPrice),
        gstMode: formData.gstMode,
        gstPercentage: Number(formData.gstPercentage),
        hsnCode: formData.hsnCode.trim() || undefined,
        isActive: formData.isActive,
        remark: !formData.isActive ? formData.remark || 'Draft' : undefined,
      });
      setIsCreateOpen(false);
      invalidateProductQueries();
      await loadProducts();
    } catch (err: any) {
      setFormError(err.message || 'Failed to create product');
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;

    try {
      setFormSubmitting(true);
      setFormError(null);
      await adminService.updateProduct(selectedProduct.id, {
        productCode: formData.productCode.trim().toUpperCase(),
        productName: formData.productName.trim(),
        description: formData.description.trim(),
        unitPrice: Number(formData.unitPrice),
        gstMode: formData.gstMode,
        gstPercentage: Number(formData.gstPercentage),
        hsnCode: formData.hsnCode.trim() || undefined,
      });
      setIsEditOpen(false);
      invalidateProductQueries();
      await loadProducts();
    } catch (err: any) {
      setFormError(err.message || 'Failed to update product');
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleConfirmStatusToggle = async () => {
    if (!statusModalProduct) return;
    const willDeactivate = statusModalProduct.isActive;

    if (willDeactivate && !deactivateRemark.trim()) {
      alert('A remark is strictly required when deactivating a product.');
      return;
    }

    try {
      setStatusUpdating(true);
      await adminService.updateProductStatus(statusModalProduct.id, {
        isActive: !willDeactivate,
        remark: willDeactivate ? deactivateRemark.trim() : undefined,
      });
      setStatusModalProduct(null);
      setDeactivateRemark('');
      invalidateProductQueries();
      await loadProducts();
    } catch (err: any) {
      alert(err.message || 'Failed to change product status');
    } finally {
      setStatusUpdating(false);
    }
  };

  const handleOpenImages = async (prod: AdminProduct) => {
    setImageModalProduct(prod);
    setImageError(null);
    try {
      const imgs = await adminService.getProductImages(prod.id);
      setProductImages(imgs);
    } catch {
      setProductImages(prod.images || []);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!imageModalProduct || !e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    try {
      setIsUploading(true);
      setImageError(null);
      await adminService.uploadProductImage(imageModalProduct.id, file, productImages.length === 0);
      const updatedList = await adminService.getProductImages(imageModalProduct.id);
      setProductImages(updatedList);
      invalidateProductQueries();
      await loadProducts();
    } catch (err: any) {
      setImageError(err.message || 'Failed to upload image');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleConfirmDeleteImage = async () => {
    if (!imageModalProduct || !imageToDelete) return;

    try {
      setIsDeletingImage(true);
      setImageError(null);
      await adminService.deleteProductImage(imageModalProduct.id, imageToDelete.id);
      const updatedList = await adminService.getProductImages(imageModalProduct.id);
      setProductImages(updatedList);
      setImageToDelete(null);
      invalidateProductQueries();
      await loadProducts();
    } catch (err: any) {
      setImageError(err.message || 'Failed to delete image');
    } finally {
      setIsDeletingImage(false);
    }
  };

  const handleSetPrimary = async (imgId: string) => {
    if (!imageModalProduct) return;
    try {
      await adminService.updateProductImage(imageModalProduct.id, imgId, { isPrimary: true });
      const updatedList = await adminService.getProductImages(imageModalProduct.id);
      setProductImages(updatedList);
      invalidateProductQueries();
      await loadProducts();
    } catch (err: any) {
      alert(err.message || 'Failed to set primary image');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-[#ED8619] block mb-1">
            Catalog Inventory
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#2C190F]">
            Product Management
          </h1>
        </div>
        <button
          type="button"
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2D4739] hover:bg-[#1E3026] text-white text-xs font-semibold shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-4 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by product name or code..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#2D4739]"
          />
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <Filter className="w-4 h-4 text-stone-400" />
          <span className="text-xs font-semibold text-stone-600">Status:</span>
          {(['all', 'active', 'inactive'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => {
                setStatusFilter(st);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                statusFilter === st
                  ? 'bg-[#2D4739] text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Products Table */}
      {isLoading ? (
        <div className="py-20 bg-white rounded-2xl border border-stone-200/80">
          <LoadingState message="Loading catalog..." />
        </div>
      ) : error ? (
        <div className="py-20 bg-white rounded-2xl border border-stone-200/80">
          <ErrorState message={error} onRetry={loadProducts} />
        </div>
      ) : !data || data.products.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200/80 p-12 text-center text-stone-500 text-sm">
          No products found matching your filter criteria.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-stone-700">
              <thead className="bg-[#FAF8F5] text-[11px] font-bold uppercase tracking-wider text-stone-500 border-b border-stone-100">
                <tr>
                  <th className="py-3 px-6">Product</th>
                  <th className="py-3 px-6">Code & HSN</th>
                  <th className="py-3 px-6 text-right">Price & Tax</th>
                  <th className="py-3 px-6 text-center">Status</th>
                  <th className="py-3 px-6 text-center">Image</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-sans">
                {data.products.map((p) => {
                  const primaryImg = p.images && p.images.length > 0 ? p.images[0].imageUrl : null;
                  return (
                    <tr key={p.id} className="hover:bg-stone-50/70 transition-colors">
                      <td className="py-3 px-6 flex items-center gap-3">
                        <img
                          src={primaryImg || 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80'}
                          alt={p.productName}
                          className="w-12 h-12 rounded-lg object-cover bg-stone-100 border border-stone-200 shrink-0 cursor-pointer"
                          onClick={() => {
                            if (primaryImg) {
                              setPreviewImageUrl(primaryImg);
                            } else {
                              handleOpenImages(p);
                            }
                          }}
                          title={primaryImg ? 'Click to view full preview' : 'Click to upload image'}
                        />
                        <div>
                          <p className="font-semibold text-stone-900 leading-tight">{p.productName}</p>
                          <p className="text-xs text-stone-400 line-clamp-1">{p.description}</p>
                        </div>
                      </td>
                      <td className="py-3 px-6">
                        <span className="font-mono text-xs font-bold text-stone-800 block">
                          {p.productCode}
                        </span>
                        <span className="text-[11px] text-stone-500 font-sans block">
                          HSN: {p.hsnCode || '1515'}
                        </span>
                      </td>
                      <td className="py-3 px-6 text-right">
                        <span className="font-serif font-bold text-stone-900 block">
                          ₹{p.unitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                        <span
                          className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold tracking-wide ${
                            p.gstMode === 'GST_EXCLUDED'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {p.gstPercentage ?? 5}% {p.gstMode === 'GST_EXCLUDED' ? '+ GST' : 'Incl. GST'}
                        </span>
                      </td>
                      <td className="py-3 px-6 text-center">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            p.isActive
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-stone-100 text-stone-600'
                          }`}
                        >
                          {p.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-3 px-6 text-center">
                        <button
                          type="button"
                          onClick={() => handleOpenImages(p)}
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-lg border transition-colors ${
                            p.images && p.images.length > 0
                              ? 'border-emerald-300 text-emerald-800 bg-emerald-50 hover:bg-emerald-100'
                              : 'border-stone-300 text-stone-600 bg-stone-50 hover:bg-stone-100'
                          }`}
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>
                            {p.images && p.images.length > 0
                              ? p.images.length > 1
                                ? `${p.images.length} images`
                                : '1 image'
                              : 'Upload Image'}
                          </span>
                        </button>
                      </td>
                      <td className="py-3 px-6 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(p)}
                          className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100"
                          title="Edit Product"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setStatusModalProduct(p);
                            setDeactivateRemark('');
                          }}
                          className={`p-1.5 rounded-lg ${
                            p.isActive
                              ? 'text-red-500 hover:text-red-700 hover:bg-red-50'
                              : 'text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50'
                          }`}
                          title={p.isActive ? 'Deactivate Product' : 'Activate Product'}
                        >
                          <Power className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {data.totalPages > 1 && (
            <div className="p-4 border-t border-stone-100 flex items-center justify-between">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-xs text-stone-500">
                Page {data.currentPage} of {data.totalPages} ({data.totalRecords} total products)
              </span>
              <button
                type="button"
                disabled={page >= data.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-semibold disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* Create Product Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-stone-200">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-100">
              <h3 className="font-serif text-lg font-bold text-stone-900">Add New Product</h3>
              <button onClick={() => setIsCreateOpen(false)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleCreateSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                  Product Code *
                </label>
                <input
                  type="text"
                  required
                  value={formData.productCode}
                  onChange={(e) => setFormData({ ...formData, productCode: e.target.value })}
                  placeholder="e.g. CAS-9001"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 uppercase font-mono"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.productName}
                  onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                  placeholder="e.g. Cold Pressed Virgin Sesame Oil"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                  Unit Price (INR) *
                </label>
                <input
                  type="number"
                  required
                  min={0.01}
                  step="0.01"
                  value={formData.unitPrice}
                  onChange={(e) => setFormData({ ...formData, unitPrice: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                    GST Mode *
                  </label>
                  <select
                    value={formData.gstMode}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        gstMode: e.target.value as 'GST_INCLUDED' | 'GST_EXCLUDED',
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                  >
                    <option value="GST_INCLUDED">GST Included</option>
                    <option value="GST_EXCLUDED">GST Excluded (+ tax)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                    GST Rate *
                  </label>
                  <select
                    value={formData.gstPercentage}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        gstPercentage: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                  >
                    <option value={0}>0% (Exempt)</option>
                    <option value={5}>5% (Edible Oils)</option>
                    <option value={12}>12%</option>
                    <option value={18}>18%</option>
                    <option value={28}>28%</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                    HSN Code
                  </label>
                  <input
                    type="text"
                    value={formData.hsnCode}
                    onChange={(e) => setFormData({ ...formData, hsnCode: e.target.value })}
                    placeholder="e.g. 1515"
                    className="w-full px-3 py-2 rounded-lg border border-stone-300"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isActiveNew"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="rounded text-[#2D4739]"
                />
                <label htmlFor="isActiveNew" className="font-semibold text-stone-700">
                  Mark active immediately (Max 20 active products allowed)
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 rounded-lg border border-stone-300 font-semibold text-stone-600 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="px-4 py-2 rounded-lg bg-[#2D4739] text-white font-semibold hover:bg-[#1E3026] disabled:opacity-50"
                >
                  {formSubmitting ? 'Creating...' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {isEditOpen && selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-stone-200">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-100">
              <h3 className="font-serif text-lg font-bold text-stone-900">Edit Product</h3>
              <button onClick={() => setIsEditOpen(false)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleEditSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                  Product Code
                </label>
                <input
                  type="text"
                  required
                  value={formData.productCode}
                  onChange={(e) => setFormData({ ...formData, productCode: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 uppercase font-mono"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.productName}
                  onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                  Unit Price (INR) *
                </label>
                <input
                  type="number"
                  required
                  min={0.01}
                  step="0.01"
                  value={formData.unitPrice}
                  onChange={(e) => setFormData({ ...formData, unitPrice: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                    GST Mode *
                  </label>
                  <select
                    value={formData.gstMode}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        gstMode: e.target.value as 'GST_INCLUDED' | 'GST_EXCLUDED',
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                  >
                    <option value="GST_INCLUDED">GST Included</option>
                    <option value="GST_EXCLUDED">GST Excluded (+ tax)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                    GST Rate *
                  </label>
                  <select
                    value={formData.gstPercentage}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        gstPercentage: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                  >
                    <option value={0}>0% (Exempt)</option>
                    <option value={5}>5% (Edible Oils)</option>
                    <option value={12}>12%</option>
                    <option value={18}>18%</option>
                    <option value={28}>28%</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                    HSN Code
                  </label>
                  <input
                    type="text"
                    value={formData.hsnCode}
                    onChange={(e) => setFormData({ ...formData, hsnCode: e.target.value })}
                    placeholder="e.g. 1515"
                    className="w-full px-3 py-2 rounded-lg border border-stone-300"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-stone-600 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="px-4 py-2 rounded-lg border border-stone-300 font-semibold text-stone-600 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="px-4 py-2 rounded-lg bg-[#2D4739] text-white font-semibold hover:bg-[#1E3026] disabled:opacity-50"
                >
                  {formSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Status Toggle Modal with Mandatory Remark on Deactivation */}
      {statusModalProduct && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-stone-200">
            <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">
              {statusModalProduct.isActive ? 'Deactivate Product' : 'Activate Product'}
            </h3>
            <p className="text-xs text-stone-600 mb-4">
              {statusModalProduct.isActive
                ? `Deactivating "${statusModalProduct.productName}" will hide it from the public customer catalog. A reason/remark is mandatory.`
                : `Activating "${statusModalProduct.productName}" will make it visible to customers. Maximum 20 active products allowed.`}
            </p>

            {statusModalProduct.isActive && (
              <div className="mb-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Deactivation Remark *
                </label>
                <textarea
                  rows={3}
                  required
                  value={deactivateRemark}
                  onChange={(e) => setDeactivateRemark(e.target.value)}
                  placeholder="Enter reason for deactivation (e.g. Temporary stockout, seasonal pause)..."
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#2D4739]"
                />
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStatusModalProduct(null)}
                className="px-4 py-2 rounded-lg border border-stone-300 text-xs font-semibold text-stone-600 hover:bg-stone-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmStatusToggle}
                disabled={statusUpdating}
                className={`px-4 py-2 rounded-lg text-xs font-semibold text-white ${
                  statusModalProduct.isActive ? 'bg-red-600 hover:bg-red-700' : 'bg-[#2D4739] hover:bg-[#1E3026]'
                } disabled:opacity-50`}
              >
                {statusUpdating ? 'Processing...' : statusModalProduct.isActive ? 'Confirm Deactivate' : 'Activate'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Single Product Image Management Modal */}
      {imageModalProduct && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl border border-stone-200">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-100">
              <div>
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  Manage Product Image
                </h3>
                <p className="text-xs text-stone-500 font-mono">
                  {imageModalProduct.productName} ({imageModalProduct.productCode})
                </p>
              </div>
              <button
                onClick={() => {
                  setImageModalProduct(null);
                  setImageError(null);
                }}
                className="text-stone-400 hover:text-stone-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {imageError && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {imageError}
              </div>
            )}

            {/* Legacy Multi-Image Advisory */}
            {productImages.length > 1 && (
              <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Legacy Multi-Image Distribution</p>
                  <p className="text-[11px] mt-0.5 text-amber-800">
                    This product currently has {productImages.length} images. The new standard allows exactly 0 or 1 active image. Please preview and delete unwanted images to preserve exactly 1.
                  </p>
                </div>
              </div>
            )}

            {/* Current Product Image(s) */}
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block mb-2">
                Configured Product Image ({productImages.length > 0 ? (productImages.length === 1 ? '1 / 1 image' : `${productImages.length} images`) : '0 / 1 image'})
              </span>
              {productImages.length === 0 ? (
                <div className="p-6 rounded-xl bg-stone-50 border border-stone-200 text-center text-xs text-stone-500">
                  No image uploaded yet for this product.
                </div>
              ) : (
                <div className={`grid ${productImages.length === 1 ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-3'} gap-3`}>
                  {productImages.map((img) => (
                    <div
                      key={img.id}
                      className="relative rounded-xl overflow-hidden border border-stone-200 group bg-stone-100 flex flex-col"
                    >
                      <div className="aspect-video w-full overflow-hidden bg-stone-200 relative">
                        <img
                          src={img.imageUrl}
                          alt="Product"
                          className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform"
                          onClick={() => setPreviewImageUrl(img.imageUrl)}
                          title="Click to view full preview"
                        />
                        {img.isPrimary && (
                          <div className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                            <Star className="w-3 h-3 fill-white" />
                            <span>Primary</span>
                          </div>
                        )}
                      </div>
                      <div className="p-2.5 bg-white flex items-center justify-between border-t border-stone-100 gap-2">
                        <button
                          type="button"
                          onClick={() => setPreviewImageUrl(img.imageUrl)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-600 hover:text-[#496845] transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Preview</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setImageToDelete(img)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:text-red-800 hover:bg-red-50 px-2 py-1 rounded-md transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete Image</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Upload Area: Only visible when 0 images present (1-image limit) */}
            {productImages.length === 0 ? (
              <div className="p-6 rounded-xl border-2 border-dashed border-[#496845]/40 hover:border-[#496845] bg-[#FCFBF8] text-center transition-colors">
                <label className="cursor-pointer block">
                  <Upload className="w-8 h-8 text-[#496845] mx-auto mb-2" />
                  <span className="text-sm font-bold text-[#2C190F] block">
                    {isUploading ? 'Uploading to Cloudinary...' : 'Upload Product Image'}
                  </span>
                  <span className="text-xs text-stone-500 block mt-1">
                    Accepts JPEG, PNG, WebP (max 5 MB). Exactly 1 image allowed.
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={isUploading}
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-600 text-xs flex items-center justify-between">
                <span>Product already has an image. Only 1 image is permitted.</span>
                <span className="text-[11px] text-[#496845] font-semibold">
                  Delete current image to replace
                </span>
              </div>
            )}

            <div className="mt-6 pt-3 border-t border-stone-100 flex justify-end">
              <button
                type="button"
                onClick={() => setImageModalProduct(null)}
                className="px-4 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Image Confirmation Dialog */}
      {imageToDelete && (
        <div className="fixed inset-0 z-60 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-stone-200">
            <div className="flex items-center gap-3 text-red-600 mb-3">
              <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-red-600" />
              </div>
              <h4 className="font-serif text-base font-bold text-stone-900">
                Delete Product Image?
              </h4>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed mb-5">
              Are you sure you want to delete this product image? This will permanently remove the record and queue the Cloudinary asset for purge.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setImageToDelete(null)}
                disabled={isDeletingImage}
                className="px-3.5 py-2 rounded-lg border border-stone-300 text-xs font-semibold text-stone-600 hover:bg-stone-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteImage}
                disabled={isDeletingImage}
                className="px-4 py-2 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700 disabled:opacity-50"
              >
                {isDeletingImage ? 'Deleting...' : 'Yes, Delete Image'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Image Preview Modal */}
      {previewImageUrl && (
        <div
          className="fixed inset-0 z-70 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewImageUrl(null)}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh] bg-stone-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-3 bg-black/40 flex items-center justify-between text-white border-b border-white/10">
              <span className="text-xs font-medium tracking-wide">Image Preview</span>
              <button
                type="button"
                onClick={() => setPreviewImageUrl(null)}
                className="p-1 rounded-lg hover:bg-white/10 text-stone-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-black/20">
              <img
                src={previewImageUrl}
                alt="Product preview"
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
