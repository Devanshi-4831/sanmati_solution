import React from 'react';
import { Route, Routes } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import ServicesPage from '../pages/ServicesPage';
import ServiceDetailPage from '../pages/ServiceDetailPage';
import MobileAppDevelopmentPage from '../pages/MobileAppDevelopmentPage';
import ContactPage from '../pages/ContactPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
      <Route path="/services/mobile-app-development" element={<MobileAppDevelopmentPage />} />
      <Route path="/mobileappdevelopment" element={<MobileAppDevelopmentPage />} />
      <Route path="/contact" element={<ContactPage />} />
    </Routes>
  );
}
