import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import ToastContainer from './components/ToastContainer';
import PublicLayout from './components/PublicLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import StartupCornerPage from './pages/StartupCornerPage';
import GlobalAccountingPage from './pages/GlobalAccountingPage';
import KnowledgeBankPage from './pages/KnowledgeBankPage';
import TeamPage from './pages/TeamPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import ClientPortalPage from './pages/ClientPortalPage';

import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminCmsPage from './pages/admin/AdminCmsPage';
import AdminCompliancePage from './pages/admin/AdminCompliancePage';
import AdminLeadsPage from './pages/admin/AdminLeadsPage';
import AdminClientsPage from './pages/admin/AdminClientsPage';
import AdminCareersPage from './pages/admin/AdminCareersPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <ScrollToTop />
        <ToastContainer />
        <Routes>
          {/* Public CA Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServicesPage />} />
            <Route path="/startup-corner" element={<StartupCornerPage />} />
            <Route path="/global-accounting" element={<GlobalAccountingPage />} />
            <Route path="/knowledge-bank" element={<KnowledgeBankPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/client-portal" element={<ClientPortalPage />} />
          </Route>

          {/* Admin Panel Routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="cms" element={<AdminCmsPage />} />
            <Route path="compliance" element={<AdminCompliancePage />} />
            <Route path="leads" element={<AdminLeadsPage />} />
            <Route path="clients" element={<AdminClientsPage />} />
            <Route path="careers" element={<AdminCareersPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}
