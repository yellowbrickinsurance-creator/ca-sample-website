import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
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
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import DisclaimerPage from './pages/DisclaimerPage';

import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminCmsPage from './pages/admin/AdminCmsPage';
import AdminCompliancePage from './pages/admin/AdminCompliancePage';
import AdminLeadsPage from './pages/admin/AdminLeadsPage';
import AdminClientsPage from './pages/admin/AdminClientsPage';
import AdminCareersPage from './pages/admin/AdminCareersPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';

const ROUTE_TITLES = {
  '/': 'Chartered Accountants — Informational Practice Portal',
  '/about': 'About the Firm',
  '/services': 'Areas of Practice',
  '/startup-corner': 'Startup & India Entry Information',
  '/global-accounting': 'Global Outsourced Accounting Desk',
  '/knowledge-bank': 'Knowledge Centre, Calculators & Due Dates',
  '/team': 'Partners & Team',
  '/careers': 'Careers & Articleship',
  '/contact': 'Office Locations & Contact',
  '/client-portal': 'Client Document Portal',
  '/privacy-policy': 'Privacy Policy',
  '/disclaimer': 'ICAI Website Disclaimer',
};

function ScrollAndSeoUpdater() {
  const { pathname } = useLocation();
  const { data } = useApp();
  const firmName = data.siteSettings.firmName;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const baseKey = '/' + (pathname.split('/')[1] || '');
    const pageTitle = pathname.startsWith('/admin')
      ? 'Admin CMS'
      : ROUTE_TITLES[baseKey] || 'Chartered Accountants';
    document.title = `${pageTitle} | ${firmName}`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && data.siteSettings.seo?.metaDescription) {
      metaDesc.setAttribute('content', data.siteSettings.seo.metaDescription);
    }
  }, [pathname, firmName, data.siteSettings.seo]);

  return null;
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <ScrollAndSeoUpdater />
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
            <Route path="/knowledge-bank/:slug" element={<KnowledgeBankPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/client-portal" element={<ClientPortalPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
          </Route>

          {/* Admin Panel Routes (Not linked publicly; accessible via /#/admin) */}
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
