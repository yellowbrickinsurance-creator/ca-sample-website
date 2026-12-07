import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  Phone,
  Mail,
  Globe,
  ChevronDown,
  Menu,
  X,
  Lock,
  Shield,
  FileDown,
  MessageCircle,
  ExternalLink,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import IcaiDisclaimerModal from './IcaiDisclaimerModal';
import FirmProfileModal from './FirmProfileModal';

export default function PublicLayout() {
  const { data } = useApp();
  const { siteSettings, services, statutoryResources } = data;
  const activeServices = services.filter((s) => s.active);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold whitespace-nowrap transition-colors py-2 ${
      isActive ? 'text-[#C99A3B]' : 'text-[#0B1F3A] hover:text-[#C99A3B]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      <IcaiDisclaimerModal />
      <FirmProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />

      {/* Top Utility Bar */}
      <div className="bg-[#10233D] text-slate-200 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`tel:${siteSettings.indiaPhone}`}
              className="inline-flex items-center gap-1.5 hover:text-[#C4A66A] transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#C4A66A]" />
              <span>IN: {siteSettings.indiaPhone}</span>
            </a>
            <a
              href={`tel:${siteSettings.usPhone}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#C4A66A] transition"
            >
              <Globe className="w-3.5 h-3.5 text-[#C4A66A]" />
              <span>Global Desk: {siteSettings.usPhone}</span>
            </a>
            <a
              href={`mailto:${siteSettings.email}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-[#C4A66A] transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#C4A66A]" />
              <span>{siteSettings.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/disclaimer"
              className="hidden sm:inline-flex items-center gap-1 text-slate-300 hover:text-[#C4A66A] transition"
            >
              ICAI Notice
            </Link>
            <span className="hidden sm:inline text-white/25">|</span>
            <Link
              to="/client-portal"
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#C4A66A] transition"
            >
              <Lock className="w-3.5 h-3.5 text-[#C4A66A]" /> Client Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky Main Header (Always Horizontal on Desktop) */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-lg bg-[#0B1F3A] border-2 border-[#C99A3B] flex flex-col items-center justify-center shadow-sm">
                <span className="text-[#C99A3B] font-extrabold text-sm leading-none tracking-tight">
                  CA
                </span>
                <span className="text-[8px] text-white/80 tracking-widest uppercase mt-0.5">
                  INDIA
                </span>
              </div>
              <div>
                <div className="font-editorial text-lg sm:text-xl font-bold text-[#0B1F3A] leading-tight group-hover:text-[#1D4173] transition">
                  {siteSettings.firmName}
                </div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#C99A3B] font-semibold">
                  {siteSettings.firmSubtitle} • Est. {siteSettings.estYear}
                </div>
              </div>
            </Link>

            {/* Desktop Horizontal Nav */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-5">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                About Us
              </NavLink>

              {/* Practice Areas Mega Menu */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu('services')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap text-[#0B1F3A] hover:text-[#C99A3B] py-2 transition"
                >
                  Practice Areas <ChevronDown className="w-4 h-4 shrink-0" />
                </Link>
                {openMenu === 'services' && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[680px]">
                    <div className="bg-white rounded-xl shadow-2xl border border-slate-200 p-5 grid grid-cols-2 gap-3">
                      {activeServices.map((s) => (
                        <Link
                          key={s.id}
                          to={`/services/${s.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="p-2.5 rounded-lg hover:bg-slate-50 transition group block"
                        >
                          <div className="text-sm font-semibold text-[#0B1F3A] group-hover:text-[#C99A3B] flex items-center justify-between">
                            <span>{s.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition" />
                          </div>
                          <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                            {s.shortDescription}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Startup & Global Desk Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu('desks')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  className="inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap text-[#0B1F3A] hover:text-[#C99A3B] py-2 transition cursor-pointer"
                >
                  Advisory Desks <ChevronDown className="w-4 h-4 shrink-0" />
                </button>
                {openMenu === 'desks' && (
                  <div className="absolute left-0 top-full pt-2 w-72">
                    <div className="bg-white rounded-xl shadow-2xl border border-slate-200 p-3 space-y-1">
                      <Link
                        to="/startup-corner"
                        onClick={() => setOpenMenu(null)}
                        className="block p-3 rounded-lg hover:bg-slate-50 transition"
                      >
                        <div className="text-sm font-semibold text-[#0B1F3A]">
                          Startup Corner &amp; India Entry
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          DPIIT, Incorporation, ESOPs, Virtual CFO &amp; FDI
                        </p>
                      </Link>
                      <Link
                        to="/global-accounting"
                        onClick={() => setOpenMenu(null)}
                        className="block p-3 rounded-lg hover:bg-slate-50 transition"
                      >
                        <div className="text-sm font-semibold text-[#0B1F3A]">
                          USA / UK / Europe Accounting
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          QuickBooks, Xero, Zoho, Sage &amp; CPA Firm Pods
                        </p>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Knowledge Bank Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu('knowledge')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  to="/knowledge-bank"
                  className="inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap text-[#0B1F3A] hover:text-[#C99A3B] py-2 transition"
                >
                  Knowledge Bank <ChevronDown className="w-4 h-4 shrink-0" />
                </Link>
                {openMenu === 'knowledge' && (
                  <div className="absolute left-0 top-full pt-2 w-64">
                    <div className="bg-white rounded-xl shadow-2xl border border-slate-200 p-2 space-y-1 text-sm">
                      {[
                        { label: 'Tax & Financial Calculators' },
                        { label: 'Statutory Due Date Calendar' },
                        { label: "What's New — Regulatory Updates" },
                        { label: 'Newsletters & Publications' },
                        { label: 'Acts, Forms & Govt. Portals' },
                      ].map((item) => (
                        <Link
                          key={item.label}
                          to="/knowledge-bank"
                          onClick={() => setOpenMenu(null)}
                          className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-[#0B1F3A] font-medium"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <NavLink to="/team" className={navLinkClass}>
                Team
              </NavLink>
              <NavLink to="/careers" className={navLinkClass}>
                Careers
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </nav>

            {/* Desktop CTA (Dignified informational contact link) */}
            <div className="hidden lg:flex items-center gap-3 ml-3 shrink-0">
              <Link
                to="/contact"
                className="px-4 py-2.5 rounded-lg bg-[#10233D] text-white text-xs font-semibold whitespace-nowrap tracking-wide hover:bg-[#183459] border border-[#C4A66A]/60 shadow-sm transition"
              >
                Office Contact
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-[#0B1F3A] hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-xl">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About Us' },
              { to: '/services', label: 'Practice Areas' },
              { to: '/startup-corner', label: 'Startup Corner & India Entry' },
              { to: '/global-accounting', label: 'Global (USA/UK/EU) Accounting' },
              { to: '/knowledge-bank', label: 'Knowledge Bank & Calculators' },
              { to: '/team', label: 'Leadership & Team' },
              { to: '/careers', label: 'Careers & Articleship' },
              { to: '/contact', label: 'Contact Us' },
              { to: '/client-portal', label: 'Client Portal Login' },
              { to: '/privacy-policy', label: 'Privacy Policy' },
              { to: '/disclaimer', label: 'Website Disclaimer' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main className="flex-1">
        <Outlet context={{ openProfileModal: () => setProfileOpen(true) }} />
      </main>

      {/* Floating Right-Edge "Download Firm Profile" Tab */}
      {siteSettings.showProfileTab && (
        <button
          type="button"
          onClick={() => setProfileOpen(true)}
          className="fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-[#0B1F3A] text-white border border-r-0 border-[#C99A3B] px-2.5 py-4 rounded-l-xl shadow-xl hover:bg-[#132F56] transition hidden sm:flex flex-col items-center gap-2 cursor-pointer"
          title="Download Firm Profile"
        >
          <FileDown className="w-4 h-4 text-[#C99A3B]" />
          <span
            className="text-[11px] font-semibold tracking-wider uppercase"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            Firm Profile
          </span>
        </button>
      )}

      {/* Subtle Floating WhatsApp Quick Connect */}
      {siteSettings.showWhatsappWidget && (
        <a
          href={`https://wa.me/${siteSettings.whatsappNumber}?text=Hello%20${encodeURIComponent(
            siteSettings.firmName
          )}%2C%20I%20would%20like%20to%20schedule%20a%20consultation.`}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#0B1F3A] text-white px-4 py-2.5 rounded-full shadow-xl border border-[#C99A3B]/60 hover:bg-[#132F56] transition text-xs font-semibold"
        >
          <MessageCircle className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline">WhatsApp Desk</span>
        </a>
      )}

      {/* Comprehensive Dark Navy Footer */}
      <footer className="bg-[#061325] text-slate-300 border-t-4 border-[#C99A3B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Column 1: Firm Info */}
            <div className="space-y-4">
              <div>
                <div className="font-editorial text-xl font-bold text-white">
                  {siteSettings.firmName}
                </div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#C99A3B] font-semibold">
                  {siteSettings.firmSubtitle} • Est. {siteSettings.estYear}
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                An informational Chartered Accountancy practice portal providing an overview of
                professional domains, statutory due dates, and educational tax &amp; regulatory
                resources in alignment with ICAI Website Guidelines.
              </p>
              <button
                type="button"
                onClick={() => setProfileOpen(true)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#C99A3B] hover:text-white transition cursor-pointer"
              >
                <FileDown className="w-4 h-4" /> Download Corporate Profile
              </button>
            </div>

            {/* Column 2: Practice Areas */}
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                Practice Areas
              </h4>
              <ul className="space-y-2 text-xs">
                {activeServices.slice(0, 7).map((s) => (
                  <li key={s.id}>
                    <Link
                      to={`/services/${s.slug}`}
                      className="text-slate-400 hover:text-[#C99A3B] transition"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Statutory Useful Links */}
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                Statutory Portals
              </h4>
              <ul className="space-y-2 text-xs">
                {statutoryResources.portals.map((p) => (
                  <li key={p.name}>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#C99A3B] transition"
                    >
                      <span>{p.name}</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Headquarters & Contacts */}
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                Head Office
              </h4>
              <div className="space-y-3 text-xs text-slate-400">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#C99A3B] shrink-0 mt-0.5" />
                  <span>{siteSettings.branches[0]?.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#C99A3B] shrink-0" />
                  <span>{siteSettings.indiaPhone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#C99A3B] shrink-0" />
                  <span>US Desk: {siteSettings.usPhone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#C99A3B] shrink-0" />
                  <span>{siteSettings.email}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>{siteSettings.copyright}</p>
            <div className="flex items-center gap-5">
              <Link to="/privacy-policy" className="hover:text-[#C4A66A]">
                Privacy Policy
              </Link>
              <Link to="/disclaimer" className="hover:text-[#C4A66A]">
                Website Disclaimer
              </Link>
              <Link to="/knowledge-bank" className="hover:text-[#C4A66A]">
                Knowledge Centre
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
