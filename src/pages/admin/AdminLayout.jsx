import React, { useState } from 'react';
import { NavLink, Link, Outlet, Navigate, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Globe,
  CalendarClock,
  Users,
  FolderLock,
  Briefcase,
  Settings,
  ExternalLink,
  Bell,
  Sun,
  Moon,
  LogOut,
  Menu,
  X,
  Search,
  Shield,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Executive Dashboard', icon: LayoutDashboard },
  { to: '/admin/cms', label: 'Website CMS', icon: Globe },
  { to: '/admin/compliance', label: 'Compliance & Knowledge', icon: CalendarClock },
  { to: '/admin/leads', label: 'Leads & Query CRM', icon: Users },
  { to: '/admin/clients', label: 'Client Document Vault', icon: FolderLock },
  { to: '/admin/careers', label: 'Careers & Articleship', icon: Briefcase },
  { to: '/admin/settings', label: 'Settings, ICAI & Audit', icon: Settings },
];

export default function AdminLayout() {
  const { data, adminUser, logoutAdmin, darkMode, setDarkMode } = useApp();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  if (!adminUser) {
    return <Navigate to="/admin/login" replace />;
  }

  const newLeadsCount = data.leads.filter((l) => l.status === 'New').length;

  return (
    <div
      className={`min-h-screen flex ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#F8FAFC] text-[#1E293B]'
      }`}
    >
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[#0B1F3A] text-white flex flex-col border-r border-[#C99A3B]/30 transition-transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
          <Link to="/admin/dashboard" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#C99A3B]/20 border border-[#C99A3B] flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#C99A3B]" />
            </div>
            <div>
              <div className="text-sm font-bold leading-tight line-clamp-1">
                {data.siteSettings.firmName}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-[#C99A3B] font-semibold">
                Admin CMS
              </div>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-slate-300 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                    isActive
                      ? 'bg-[#C99A3B] text-[#061325] shadow-md'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.to === '/admin/leads' && newLeadsCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                    {newLeadsCount}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2.5">
          <Link
            to="/"
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-[#DDB55D] transition"
          >
            <ExternalLink className="w-3.5 h-3.5" /> View Live Website
          </Link>
          <button
            type="button"
            onClick={() => {
              logoutAdmin();
              navigate('/admin/login');
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:bg-white/10 transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header
          className={`sticky top-0 z-30 h-16 px-4 sm:px-6 flex items-center justify-between border-b ${
            darkMode
              ? 'bg-slate-900 border-slate-800'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative flex-1 hidden sm:block">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && globalSearch.trim()) {
                    navigate('/admin/leads');
                  }
                }}
                placeholder="Quick search leads, clients, compliance..."
                className={`w-full pl-9 pr-3 py-2 rounded-lg text-xs border focus:outline-none focus:border-[#C99A3B] ${
                  darkMode
                    ? 'bg-slate-800 border-slate-700 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg border cursor-pointer ${
                darkMode
                  ? 'border-slate-700 text-amber-400 hover:bg-slate-800'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
              title="Toggle Light / Dark Mode"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen(!notifOpen)}
                className={`relative p-2 rounded-lg border cursor-pointer ${
                  darkMode
                    ? 'border-slate-700 text-slate-300 hover:bg-slate-800'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Bell className="w-4 h-4" />
                {newLeadsCount > 0 && (
                  <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-1.5 right-1.5" />
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white text-slate-800 rounded-xl shadow-2xl border border-slate-200 p-4 z-50 space-y-2.5">
                  <div className="text-xs font-bold text-[#0B1F3A] border-b border-slate-100 pb-2">
                    Recent Alerts ({newLeadsCount} New Leads)
                  </div>
                  {data.leads.slice(0, 3).map((l) => (
                    <div key={l.id} className="text-xs">
                      <div className="font-semibold text-[#0B1F3A]">{l.name}</div>
                      <div className="text-slate-500">{l.service} • {l.status}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pl-3 border-l border-slate-200 dark:border-slate-700 text-right">
              <div className="text-xs font-bold leading-tight">{adminUser.name}</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#C99A3B]">
                {adminUser.role}
              </div>
            </div>
          </div>
        </header>

        {/* Active Admin Module */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
