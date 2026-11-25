import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Home from './pages/Home';
import ProductDetailsPage from './pages/ProductDetailsPage';
import FloatingSocialWidget from './components/FloatingSocialWidget';
import RegistrationPopup from './components/RegistrationPopup';
import ProfilePage from './pages/ProfilePage';
import { ProfileProvider } from './context/ProfileContext';

function App() {
  return (
    <ProfileProvider>
    <CartProvider>
      <FloatingSocialWidget />
      <RegistrationPopup />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:slug" element={<ProductDetailsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </CartProvider>
    </ProfileProvider>
  );
}

export default App;
