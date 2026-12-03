import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Home from './pages/Home';
import ProductDetailsPage from './pages/ProductDetailsPage';
import FloatingSocialWidget from './components/FloatingSocialWidget';
import RegistrationPopup from './components/RegistrationPopup';
import ProfilePage from './pages/ProfilePage';
import AccountSettingsPage from './pages/AccountSettingsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import DisclaimerPage from './pages/DisclaimerPage';
import TermsConditionsPage from './pages/TermsConditionsPage';
import CancellationRefundPolicyPage from './pages/CancellationRefundPolicyPage';
import ShippingPolicyPage from './pages/ShippingPolicyPage';
import ContactPage from './pages/ContactPage';
import BlogIndexPage from './pages/BlogIndexPage';
import BlogDetailPage from './pages/BlogDetailPage';
import ScrollToTop from './components/ScrollToTop';
import { ProfileProvider } from './context/ProfileContext';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider><ProfileProvider>
    <CartProvider>
      <FloatingSocialWidget />
      <RegistrationPopup />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={null} />
        <Route path="/product/:slug" element={<ProductDetailsPage />} />
        <Route path="/account-settings" element={<AccountSettingsPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/disclaimer" element={<DisclaimerPage />} />
        <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
        <Route path="/cancellation-refund-policy" element={<CancellationRefundPolicyPage />} />
        <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blogs" element={<BlogIndexPage />} />
        <Route path="/blogs/:slug" element={<BlogDetailPage />} />
        <Route path="/profile/orders/:orderId" element={<ProfilePage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </CartProvider>
    </ProfileProvider></LanguageProvider>
  );
}

export default App;
