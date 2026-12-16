import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { waterServiceAreas } from './data/waterServiceAreas';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsCataloguePage from './pages/ProductsCataloguePage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CateringRequirementsPage from './pages/CateringRequirementsPage';
import EventManagementPage from './pages/EventManagementPage';
import EventServiceDetailPage from './pages/EventServiceDetailPage';
import ServiceAreasPage from './pages/ServiceAreasPage';
import WaterDeliveryAreaPage from './pages/WaterDeliveryAreaPage';
import EcoAllIndiaPage from './pages/EcoAllIndiaPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import { PrivacyPolicyPage, TermsConditionsPage } from './pages/LegalPages';
import MarketingDashboardPage from './pages/MarketingDashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about/" element={<AboutPage />} />
            <Route path="/about" element={<AboutPage />} />

            {/* Products */}
            <Route path="/products/" element={<ProductsCataloguePage />} />
            <Route path="/products" element={<ProductsCataloguePage />} />
            <Route path="/products/:categorySlug/" element={<CategoryPage />} />
            <Route path="/products/:categorySlug" element={<CategoryPage />} />
            <Route path="/products/:categorySlug/:productSlug/" element={<ProductDetailPage />} />
            <Route path="/products/:categorySlug/:productSlug" element={<ProductDetailPage />} />

            {/* Catering Requirements */}
            <Route path="/catering-event-requirements/" element={<CateringRequirementsPage />} />
            <Route path="/catering-event-requirements" element={<CateringRequirementsPage />} />

            {/* Events */}
            <Route path="/event-management/" element={<EventManagementPage />} />
            <Route path="/event-management" element={<EventManagementPage />} />
            <Route path="/event-management/:eventSlug/" element={<EventServiceDetailPage />} />
            <Route path="/event-management/:eventSlug" element={<EventServiceDetailPage />} />

            {/* Service Areas */}
            <Route path="/service-areas/" element={<ServiceAreasPage />} />
            <Route path="/service-areas" element={<ServiceAreasPage />} />
            {waterServiceAreas.map((area) => (
              <React.Fragment key={area.slug}>
                <Route
                  path={area.route}
                  element={<WaterDeliveryAreaPage areaSlug={area.slug} />}
                />
                <Route
                  path={area.route.replace(/\/$/, '')}
                  element={<WaterDeliveryAreaPage areaSlug={area.slug} />}
                />
              </React.Fragment>
            ))}
            <Route path="/eco-products-all-india/" element={<EcoAllIndiaPage />} />
            <Route path="/eco-products-all-india" element={<EcoAllIndiaPage />} />

            {/* Gallery, Contact, Legal */}
            <Route path="/gallery/" element={<GalleryPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact/" element={<ContactPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy/" element={<PrivacyPolicyPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions/" element={<TermsConditionsPage />} />
            <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
            <Route path="/marketing-dashboard/" element={<MarketingDashboardPage />} />
            <Route path="/marketing-dashboard" element={<MarketingDashboardPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
      </Layout>
    </BrowserRouter>
  );
}
