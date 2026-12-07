import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './query/queryClient';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { AdminRoute, CustomerRoute } from './components/common/ProtectedRoute';

// Layout & Core Landing Page (immediate load for optimal First Contentful Paint)
import { AppLayout } from './components/layout/AppLayout';
import { HomePage } from './pages/HomePage';

// Lazy Loaded Storefront Pages (Route-level code splitting)
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ProductDetailsPage = lazy(() =>
  import('./pages/ProductDetailsPage').then((m) => ({ default: m.ProductDetailsPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const QualityPage = lazy(() =>
  import('./pages/QualityPage').then((m) => ({ default: m.QualityPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const RequestSamplePage = lazy(() =>
  import('./pages/RequestSamplePage').then((m) => ({ default: m.RequestSamplePage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PageShells').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/PageShells').then((m) => ({ default: m.TermsPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

// Lazy Loaded Authentication Pages
const LoginPage = lazy(() =>
  import('./pages/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const RegisterPage = lazy(() =>
  import('./pages/RegisterPage').then((m) => ({ default: m.RegisterPage }))
);
const ChangePasswordPage = lazy(() =>
  import('./pages/ChangePasswordPage').then((m) => ({ default: m.ChangePasswordPage }))
);

// Lazy Loaded Customer Shopping & Order Pages
const CartPage = lazy(() =>
  import('./pages/CartPage').then((m) => ({ default: m.CartPage }))
);
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const CustomerOrdersPage = lazy(() =>
  import('./pages/CustomerOrdersPage').then((m) => ({ default: m.CustomerOrdersPage }))
);
const CustomerOrderDetailPage = lazy(() =>
  import('./pages/CustomerOrderDetailPage').then((m) => ({ default: m.CustomerOrderDetailPage }))
);

// Lazy Loaded Admin Module Pages
const AdminLayout = lazy(() =>
  import('./pages/admin/AdminLayout').then((m) => ({ default: m.AdminLayout }))
);
const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const AdminProductsPage = lazy(() =>
  import('./pages/admin/AdminProductsPage').then((m) => ({ default: m.AdminProductsPage }))
);
const AdminCustomersPage = lazy(() =>
  import('./pages/admin/AdminCustomersPage').then((m) => ({ default: m.AdminCustomersPage }))
);
const AdminOrdersPage = lazy(() =>
  import('./pages/admin/AdminOrdersPage').then((m) => ({ default: m.AdminOrdersPage }))
);
const AdminOrderDetailPage = lazy(() =>
  import('./pages/admin/AdminOrderDetailPage').then((m) => ({ default: m.AdminOrderDetailPage }))
);
const AdminSampleRequestsPage = lazy(() =>
  import('./pages/admin/AdminSampleRequestsPage').then((m) => ({ default: m.AdminSampleRequestsPage }))
);

/**
 * Accessible fallback spinner during async route chunk transitions
 */
const PageLoadingFallback = () => (
  <div className="py-24 flex items-center justify-center min-h-[50vh]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 rounded-full border-3 border-stone-200 border-t-[#2D4739] animate-spin" />
      <span className="text-xs uppercase tracking-wider font-semibold text-stone-500">
        Loading...
      </span>
    </div>
  </div>
);

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <CartProvider>
            <Suspense fallback={<PageLoadingFallback />}>
              <Routes>
                {/* Storefront Layout */}
                <Route path="/" element={<AppLayout />}>
                  {/* Public Store Pages */}
                  <Route index element={<HomePage />} />
                  <Route path="products" element={<ProductsPage />} />
                  <Route path="products/:slug" element={<ProductDetailsPage />} />
                  <Route path="about" element={<AboutPage />} />
                  <Route path="quality" element={<QualityPage />} />
                  <Route path="contact" element={<ContactPage />} />
                  <Route path="request-sample" element={<RequestSamplePage />} />
                  <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="terms-and-conditions" element={<TermsPage />} />

                  {/* Authentication */}
                  <Route path="login" element={<LoginPage />} />
                  <Route path="register" element={<RegisterPage />} />

                  {/* Protected Customer Routes */}
                  <Route
                    path="cart"
                    element={
                      <CustomerRoute>
                        <CartPage />
                      </CustomerRoute>
                    }
                  />
                  <Route
                    path="checkout"
                    element={
                      <CustomerRoute>
                        <CheckoutPage />
                      </CustomerRoute>
                    }
                  />
                  <Route
                    path="my-orders"
                    element={
                      <CustomerRoute>
                        <CustomerOrdersPage />
                      </CustomerRoute>
                    }
                  />
                  <Route
                    path="my-orders/:id"
                    element={
                      <CustomerRoute>
                        <CustomerOrderDetailPage />
                      </CustomerRoute>
                    }
                  />
                  <Route
                    path="orders"
                    element={
                      <CustomerRoute>
                        <CustomerOrdersPage />
                      </CustomerRoute>
                    }
                  />
                  <Route
                    path="orders/:id"
                    element={
                      <CustomerRoute>
                        <CustomerOrderDetailPage />
                      </CustomerRoute>
                    }
                  />
                  <Route
                    path="change-password"
                    element={
                      <CustomerRoute>
                        <ChangePasswordPage />
                      </CustomerRoute>
                    }
                  />

                  {/* 404 Catch-All */}
                  <Route path="*" element={<NotFoundPage />} />
                </Route>

                {/* Protected Admin Routes */}
                <Route
                  path="/admin"
                  element={
                    <AdminRoute>
                      <AdminLayout />
                    </AdminRoute>
                  }
                >
                  <Route index element={<AdminDashboardPage />} />
                  <Route path="products" element={<AdminProductsPage />} />
                  <Route path="orders" element={<AdminOrdersPage />} />
                  <Route path="orders/:id" element={<AdminOrderDetailPage />} />
                  <Route path="customers" element={<AdminCustomersPage />} />
                  <Route path="sample-requests" element={<AdminSampleRequestsPage />} />
                  <Route path="change-password" element={<ChangePasswordPage isAdminView />} />
                </Route>
              </Routes>
            </Suspense>
          </CartProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
