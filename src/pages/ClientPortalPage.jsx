import React, { useState } from 'react';
import {
  Lock,
  FileText,
  Download,
  CheckCircle2,
  Clock,
  LogOut,
  Eye,
  EyeOff,
  KeyRound,
  X,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ClientPortalPage() {
  const { data, updateClientPassword, addToast } = useApp();
  const [selectedClientId, setSelectedClientId] = useState(null);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Forgot Password modal state
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotNewPass, setForgotNewPass] = useState('');

  // Change Password modal state (when logged in)
  const [changePassOpen, setChangePassOpen] = useState(false);
  const [passForm, setPassForm] = useState({ current: '', next: '', confirm: '' });

  const activeClient = data.clients.find((c) => c.id === selectedClientId);

  const handleEmailLogin = (e) => {
    e.preventDefault();
    const cleaned = (emailInput || '').trim().toLowerCase();
    const matched = data.clients.find((c) => (c.email || '').toLowerCase() === cleaned);
    if (!matched) {
      addToast('No client account found for this email address.', 'error');
      return;
    }
    const expectedPass = matched.password || 'client123';
    if (passwordInput !== expectedPass) {
      addToast('Incorrect password. Please try again or use Forgot Password.', 'error');
      return;
    }
    setSelectedClientId(matched.id);
    setPasswordInput('');
    addToast(`Signed in to Secure Vault — ${matched.name}`);
  };

  const handleForgotReset = (e) => {
    e.preventDefault();
    const cleaned = (forgotEmail || '').trim().toLowerCase();
    const matched = data.clients.find((c) => (c.email || '').toLowerCase() === cleaned);
    if (!matched) {
      addToast('No client account registered with this email.', 'error');
      return;
    }
    if (forgotNewPass.length < 6) {
      addToast('New password must be at least 6 characters.', 'error');
      return;
    }
    updateClientPassword(matched.id, forgotNewPass);
    setEmailInput(matched.email);
    setForgotOpen(false);
    setForgotEmail('');
    setForgotNewPass('');
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!activeClient) return;
    const expected = activeClient.password || 'client123';
    if (passForm.current !== expected) {
      addToast('Current password is incorrect.', 'error');
      return;
    }
    if (passForm.next.length < 6) {
      addToast('New password must be at least 6 characters.', 'error');
      return;
    }
    if (passForm.next !== passForm.confirm) {
      addToast('New password and confirm password do not match.', 'error');
      return;
    }
    updateClientPassword(activeClient.id, passForm.next);
    setChangePassOpen(false);
    setPassForm({ current: '', next: '', confirm: '' });
  };

  // LOGGED-IN PRIVATE CLIENT VAULT
  if (activeClient) {
    return (
      <section className="py-12 bg-[#F5F1E8]/60 min-h-[75vh]">
        {/* Change Password Modal */}
        {changePassOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
              <div className="bg-[#10233D] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#C4A66A]">
                <h3 className="text-base font-bold flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-[#C4A66A]" /> Change Portal Password
                </h3>
                <button
                  onClick={() => setChangePassOpen(false)}
                  className="p-1 rounded hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleChangePassword} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Current Password
                  </label>
                  <input
                    type="password"
                    required
                    value={passForm.current}
                    onChange={(e) => setPassForm({ ...passForm, current: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    New Password (min 6 characters)
                  </label>
                  <input
                    type="password"
                    required
                    value={passForm.next}
                    onChange={(e) => setPassForm({ ...passForm, next: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    required
                    value={passForm.confirm}
                    onChange={(e) => setPassForm({ ...passForm, confirm: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#10233D] text-white text-xs font-bold hover:bg-[#183459] cursor-pointer"
                >
                  Update Password
                </button>
              </form>
            </div>
          </div>
        )}

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-[#10233D] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-4 border-[#C4A66A]">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#C4A66A] font-bold">
                Private Client Document Vault
              </p>
              <h1 className="text-2xl font-bold mt-1">{activeClient.name}</h1>
              <p className="text-xs text-slate-300 mt-1">
                PAN: {activeClient.pan || 'N/A'} • GSTIN: {activeClient.gstin || 'N/A'} • Partner:{' '}
                {activeClient.assignedPartner}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 self-start">
              <button
                type="button"
                onClick={() => setChangePassOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5 text-[#C4A66A]" /> Change Password
              </button>
              <button
                type="button"
                onClick={() => setSelectedClientId(null)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-[#C4A66A]" /> Sign Out
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Shared Documents */}
            <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#10233D]">
                Shared Statutory Documents ({activeClient.documents.length})
              </h2>
              {activeClient.documents.length === 0 ? (
                <p className="text-xs text-slate-500 py-4">
                  No documents have been shared to your vault yet.
                </p>
              ) : (
                <div className="divide-y divide-slate-200">
                  {activeClient.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3">
                        <FileText className="w-5 h-5 text-[#C4A66A] shrink-0 mt-0.5" />
                        <div>
                          <div className="text-sm font-bold text-[#10233D]">{doc.name}</div>
                          <div className="text-xs text-slate-500">
                            {doc.fy} • {doc.category}
                            {doc.size ? ` • ${doc.size}` : ''} • Uploaded {doc.uploadedAt}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (doc.fileData) {
                            const a = document.createElement('a');
                            a.href = doc.fileData;
                            a.download = doc.name;
                            a.click();
                          }
                          addToast(`Downloading ${doc.name}...`);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#F4F5F7] hover:bg-[#10233D] hover:text-white text-xs font-bold text-[#10233D] border border-slate-200 transition cursor-pointer self-start"
                      >
                        <Download className="w-3.5 h-3.5" /> Download
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Pending Document Checklist */}
            <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#10233D]">Pending Document Requests</h2>
              {activeClient.requests.length === 0 ? (
                <p className="text-xs text-slate-500">All requested documents have been received.</p>
              ) : (
                <div className="space-y-3">
                  {activeClient.requests.map((r) => (
                    <div
                      key={r.id}
                      className="p-3.5 rounded-xl bg-[#F4F5F7] border border-slate-200 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span
                          className={`inline-flex items-center gap-1 font-bold ${
                            r.status === 'Received' ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {r.status === 'Received' ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <Clock className="w-3.5 h-3.5" />
                          )}
                          {r.status}
                        </span>
                        <span className="text-slate-500">Due {r.dueDate}</span>
                      </div>
                      <div className="text-xs font-semibold text-[#10233D]">{r.item}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // PRIVATE CLIENT LOGIN SCREEN (Zero exposure of other clients' names)
  return (
    <section className="py-16 bg-[#F5F1E8]/60 min-h-[75vh] flex items-center">
      {/* Forgot Password Modal */}
      {forgotOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
            <div className="bg-[#10233D] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#C4A66A]">
              <h3 className="text-base font-bold">Reset Client Portal Password</h3>
              <button
                onClick={() => setForgotOpen(false)}
                className="p-1 rounded hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleForgotReset} className="p-6 space-y-4">
              <p className="text-xs text-slate-600 leading-relaxed">
                Enter your registered client email address to set a new portal password.
              </p>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Registered Client Email
                </label>
                <input
                  type="email"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="your.email@company.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Set New Password (min 6 characters)
                </label>
                <input
                  type="password"
                  required
                  value={forgotNewPass}
                  onChange={(e) => setForgotNewPass(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#10233D] text-white text-xs font-bold hover:bg-[#183459] cursor-pointer"
              >
                Reset &amp; Save Password
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="max-w-md mx-auto w-full px-4">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="bg-[#10233D] text-white p-6 text-center border-b-2 border-[#C4A66A]">
            <div className="w-12 h-12 rounded-xl bg-[#C4A66A]/20 border border-[#C4A66A]/50 flex items-center justify-center mx-auto mb-3">
              <Lock className="w-6 h-6 text-[#C4A66A]" />
            </div>
            <h1 className="text-2xl font-bold">Secure Client Portal</h1>
            <p className="text-xs text-slate-300 mt-1">
              Private, isolated access to your ITRs, Audited Financials &amp; GST Filings
            </p>
          </div>

          <form onSubmit={handleEmailLogin} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Registered Client Email
              </label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter your registered email"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#10233D]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-700">Password</label>
                <button
                  type="button"
                  onClick={() => {
                    setForgotEmail(emailInput);
                    setForgotOpen(true);
                  }}
                  className="text-[11px] font-bold text-[#C4A66A] hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter your password"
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
              className="w-full py-3 rounded-lg bg-[#10233D] text-white text-sm font-bold hover:bg-[#183459] cursor-pointer"
            >
              Sign In to Client Vault
            </button>

            <div className="pt-3 border-t border-slate-100 flex items-start gap-2 text-[11px] text-slate-500">
              <ShieldCheck className="w-4 h-4 text-[#C4A66A] shrink-0 mt-0.5" />
              <span>
                Strict client data isolation enabled. Default password for newly added demo clients
                is <strong className="text-[#10233D]">client123</strong> unless customized by your
                CA office.
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
