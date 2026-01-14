import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ProductMovementHistory from './pages/product-movement-history';
import AnalyticsDashboard from './pages/analytics-dashboard';
import InventoryManagement from './pages/inventory-management';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AnalyticsDashboard />} />
        <Route path="/product-movement-history" element={<ProductMovementHistory />} />
        <Route path="/analytics-dashboard" element={<AnalyticsDashboard />} />
        <Route path="/inventory-management" element={<InventoryManagement />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
