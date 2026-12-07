import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Lock, ArrowLeft, CheckCircle2, KeyRound } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const DEMO_ROLES = [
  {
    role: 'Super Admin',
    email: 'akmehta@akmehtaca.in',
    label: 'Super Admin (Managing Partner)',
    desc: 'All 7 Modules: CMS, Compliance, Leads CRM, Client Vault, Careers, Users & Security Settings',
  },
  {
    role: 'Partner',
    email: 'rohan@akmehtaca.in',
    label: 'Partner',
    desc: '6 Modules: Dashboard, CMS, Compliance, Leads CRM, Client Vault & Careers (Settings Locked)',
  },
  {
    role: 'Staff / Article',
    email: 'ritu.v@akmehtaca.in',
    label: 'Staff / Article Trainee',
    desc: '3 Modules Only: Dashboard, Compliance Calendar & Client Document Vault',
  },
  {
    role: 'Content Editor',
    email: 'kunal.cms@akmehtaca.in',
    label: 'Content Editor',
    desc: '3 Modules Only: Dashboard, Website CMS & Knowledge/Articles (Vault & Leads Locked)',
  },
];

export default function AdminLoginPage() {
  const { data, loginAdmin, loginAdminByEmail } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('akmehta@akmehtaca.in');
  const [password, setPassword] = useState('demo1234');
  const [enable2FA, setEnable2FA] = useState(true);

  const handleRoleLogin = (role = 'Super Admin') => {
    loginAdmin(role);
    navigate('/admin/dashboard');
  };

  const handleEmailLogin = (e) => {
    e.preventDefault();
    const user = loginAdminByEmail(email);
    if (user) {
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F8FAFC]">
      {/* Left Brand Panel */}
      <div className="lg:col-span-5 bg-[#0B1F3A] text-white p-8 lg:p-12 flex flex-col justify-between border-r-4 border-[#C99A3B]">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#DDB55D] hover:text-white mb-10"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Public Website
          </Link>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-[#C99A3B]/15 border border-[#C99A3B] flex items-center justify-center">
              <Shield className="w-6 h-6 text-[#C99A3B]" />
            </div>
            <div>
              <h1 className="font-editorial text-2xl font-bold">{data.siteSettings.firmName}</h1>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C99A3B] font-semibold">
                Practice CMS &amp; Admin Console
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed mt-6">
            Enterprise-grade control center to manage website content, statutory compliance due
            dates, client leads, encrypted document vaults, and ICAI compliance settings—synced
            live with your public website.
          </p>

          <ul className="mt-8 space-y-3 text-xs text-slate-200">
            {[
              'Real-time Live Sync with Public Website (/)',
              'Role-Based Access Control (RBAC) & Audit Trail',
              'CA-Specific Compliance Calendar & Knowledge CMS',
              '2-Minute White-Label Firm Rebranding Settings',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C99A3B] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-[11px] text-slate-400 mt-10">
          ISO 9001:2015 Quality Aligned • Role-Restricted Access • Encrypted Session
        </p>
      </div>

      {/* Right Login Panel */}
      <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-12">
        <div className="max-w-md w-full space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">Admin Sign In</h2>
            <p className="text-xs text-slate-500 mt-1">
              Use your partner credentials or launch any demo role below for client walkthroughs.
            </p>
          </div>

          <form
            onSubmit={handleEmailLogin}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Admin Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <label className="flex items-center justify-between text-xs text-slate-600 cursor-pointer">
              <span className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={enable2FA}
                  onChange={(e) => setEnable2FA(e.target.checked)}
                  className="accent-[#0B1F3A]"
                />
                2FA Hardware / OTP Verification Enabled
              </span>
              <KeyRound className="w-3.5 h-3.5 text-[#C99A3B]" />
            </label>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#0B1F3A] text-white text-sm font-bold hover:bg-[#132F56] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-4 h-4 text-[#C99A3B]" /> Sign In to Admin Console
            </button>
          </form>

          {/* One-Click Demo Role Switcher */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#C99A3B]">
              One-Click Demo Role Access
            </p>
            <div className="grid grid-cols-1 gap-2">
              {DEMO_ROLES.map((r) => (
                <button
                  key={r.role}
                  type="button"
                  onClick={() => handleRoleLogin(r.role)}
                  className="text-left p-3 rounded-xl border border-slate-200 hover:border-[#C4A66A] hover:bg-[#F5F1E8]/60 transition cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#10233D]">{r.label}</span>
                    <span className="text-[10px] font-mono text-slate-500">{r.email}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{r.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
