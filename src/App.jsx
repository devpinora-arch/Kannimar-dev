import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { AboutPage } from './pages/AboutPage';
import { QualityPage } from './pages/QualityPage';
import { ContactPage } from './pages/ContactPage';
import { RequestSamplePage } from './pages/RequestSamplePage';
import {
  PrivacyPolicyPage,
  TermsPage,
} from './pages/PageShells';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          {/* 1. Home */}
          <Route index element={<HomePage />} />

          {/* 2. Product Catalogue */}
          <Route path="products" element={<ProductsPage />} />

          {/* 3. Product Details */}
          <Route path="products/:slug" element={<ProductDetailsPage />} />

          {/* 4. About Us */}
          <Route path="about" element={<AboutPage />} />

          {/* 5. Quality & Certifications */}
          <Route path="quality" element={<QualityPage />} />

          {/* 6. Contact Us */}
          <Route path="contact" element={<ContactPage />} />

          {/* 7. Sample Request */}
          <Route path="request-sample" element={<RequestSamplePage />} />

          {/* 8. Privacy Policy */}
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />

          {/* 9. Terms & Conditions */}
          <Route path="terms-and-conditions" element={<TermsPage />} />

          {/* 10. 404 Catch-All */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
