import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { Shield, Lock, ArrowLeft, CheckCircle2, Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AdminLoginPage() {
  const { data, loginAdminByEmail } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const prefilledEmail = searchParams.get('email') || '';
  const [email, setEmail] = useState(prefilledEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (prefilledEmail) {
      setEmail(prefilledEmail);
    }
  }, [prefilledEmail]);

  const handleEmailLogin = (e) => {
    e.preventDefault();
    const user = loginAdminByEmail(email, password);
    if (user) {
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F8FAFC]">
      {/* Left Brand Panel */}
      <div className="lg:col-span-5 bg-[#10233D] text-white p-8 lg:p-12 flex flex-col justify-between border-r-4 border-[#C4A66A]">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#C4A66A] hover:text-white mb-10"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Public Website
          </Link>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-[#C4A66A]/15 border border-[#C4A66A] flex items-center justify-center">
              <Shield className="w-6 h-6 text-[#C4A66A]" />
            </div>
            <div>
              <h1 className="font-editorial text-2xl font-bold">{data.siteSettings.firmName}</h1>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C4A66A] font-semibold">
                Restricted Practice Admin Console
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed mt-6">
            Authorized personnel only. Each Partner, Staff Member, and Content Editor must sign in
            using their individually assigned email ID and fixed password provisioned by the
            Managing Partner (Super Admin).
          </p>

          <ul className="mt-8 space-y-3 text-xs text-slate-200">
            {[
              'Strict Role-Based Access Control (RBAC)',
              'Centrally Managed Fixed Passwords (No Unauthorized Changes)',
              'Zero Exposure of Other Team Accounts on Login Screen',
              'Full Sign-In & Activity Audit Trail',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C4A66A] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-[11px] text-slate-400 mt-10">
          Role-Restricted Access • Encrypted Session • Managed by Super Admin
        </p>
      </div>

      {/* Right Private Login Form (No Public User List / No One-Click Bypass) */}
      <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-12">
        <div className="max-w-md w-full space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#10233D]">
              Authorized Admin Sign In
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Enter your assigned firm email ID and fixed password provided by the Super Admin.
            </p>
          </div>

          <form
            onSubmit={handleEmailLogin}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Assigned Email ID
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                readOnly={Boolean(prefilledEmail)}
                placeholder="name@firm.in"
                className={`w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#10233D] ${
                  prefilledEmail ? 'bg-slate-100 text-slate-700 font-semibold' : 'bg-white'
                }`}
              />
              {prefilledEmail && (
                <p className="text-[11px] text-[#C4A66A] font-semibold mt-1">
                  Dedicated staff login link detected — email locked to assigned account.
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Fixed Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your assigned fixed password"
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#10233D]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#10233D] cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#10233D] text-white text-sm font-bold hover:bg-[#183459] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-4 h-4 text-[#C4A66A]" /> Sign In to Admin Console
            </button>
          </form>

          <div className="bg-[#F5F1E8] rounded-xl border border-[#C4A66A]/40 p-4 flex items-start gap-2.5 text-xs text-slate-700">
            <ShieldAlert className="w-4 h-4 text-[#10233D] shrink-0 mt-0.5" />
            <span>
              <strong>Security Policy:</strong> Passwords are fixed and centrally controlled by the{' '}
              <strong>Super Admin</strong>. Staff &amp; Partners cannot modify passwords or view
              other team accounts. Contact your Managing Partner for credential help.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
