import React, { useState } from 'react';
import { Lock, FileText, Download, CheckCircle2, Clock, ShieldCheck, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ClientPortalPage() {
  const { data, addToast } = useApp();
  const [selectedClientId, setSelectedClientId] = useState(null);
  const [emailInput, setEmailInput] = useState(data.clients[0]?.email || '');
  const [passwordInput, setPasswordInput] = useState('••••••••••••');

  const activeClient = data.clients.find((c) => c.id === selectedClientId);

  const handleDemoLogin = (clientId) => {
    setSelectedClientId(clientId || data.clients[0]?.id);
    addToast('Signed in to Secure Client Vault (Demo Preview)');
  };

  const handleEmailLogin = (e) => {
    e.preventDefault();
    const cleaned = (emailInput || '').trim().toLowerCase();
    const matched = data.clients.find((c) => (c.email || '').toLowerCase() === cleaned);
    if (matched) {
      handleDemoLogin(matched.id);
    } else {
      addToast('Client email not found. Select a client from the list below or check email.', 'error');
    }
  };

  if (activeClient) {
    return (
      <section className="py-12 bg-[#F5F7FA] min-h-[75vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-[#0B1F3A] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-4 border-[#C99A3B]">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#DDB55D] font-bold">
                Encrypted Client Document Vault
              </p>
              <h1 className="text-2xl font-bold mt-1">{activeClient.name}</h1>
              <p className="text-xs text-slate-300 mt-1">
                PAN: {activeClient.pan} • GSTIN: {activeClient.gstin} • Partner:{' '}
                {activeClient.assignedPartner}
              </p>
            </div>
            <button
              onClick={() => setSelectedClientId(null)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer self-start"
            >
              <LogOut className="w-4 h-4 text-[#C99A3B]" /> Sign Out
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Shared Documents */}
            <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#0B1F3A]">
                Shared Statutory Documents ({activeClient.documents.length})
              </h2>
              <div className="divide-y divide-slate-200">
                {activeClient.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-[#C99A3B] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-bold text-[#0B1F3A]">{doc.name}</div>
                        <div className="text-xs text-slate-500">
                          {doc.fy} • {doc.category} • Uploaded {doc.uploadedAt}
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#F5F7FA] hover:bg-[#10233D] hover:text-white text-xs font-bold text-[#10233D] border border-slate-200 transition cursor-pointer self-start"
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Document Checklist */}
            <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#0B1F3A]">Pending Document Requests</h2>
              {activeClient.requests.length === 0 ? (
                <p className="text-xs text-slate-500">All requested documents have been received.</p>
              ) : (
                <div className="space-y-3">
                  {activeClient.requests.map((r) => (
                    <div
                      key={r.id}
                      className="p-3.5 rounded-xl bg-[#F5F7FA] border border-slate-200 space-y-1.5"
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
                      <div className="text-xs font-semibold text-[#0B1F3A]">{r.item}</div>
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

  return (
    <section className="py-16 bg-[#F5F7FA] min-h-[75vh] flex items-center">
      <div className="max-w-md mx-auto w-full px-4">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="bg-[#0B1F3A] text-white p-6 text-center border-b-2 border-[#C99A3B]">
            <div className="w-12 h-12 rounded-xl bg-[#C99A3B]/20 border border-[#C99A3B]/50 flex items-center justify-center mx-auto mb-3">
              <Lock className="w-6 h-6 text-[#C99A3B]" />
            </div>
            <h1 className="text-2xl font-bold">Secure Client Portal</h1>
            <p className="text-xs text-slate-300 mt-1">
              Access your ITRs, Audited Financials, GST Filings &amp; Compliance Tracker
            </p>
          </div>

          <form
            onSubmit={handleEmailLogin}
            className="p-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Registered Client Email
              </label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#0B1F3A] text-white text-sm font-bold hover:bg-[#132F56] cursor-pointer"
            >
              Sign In to Client Vault
            </button>

            <div className="pt-3 border-t border-slate-200 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C4A66A]" /> One-Click Client Vault Preview ({data.clients.length})
              </p>
              <div className="grid grid-cols-1 gap-2 max-h-56 overflow-y-auto pr-1">
                {data.clients.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleDemoLogin(c.id)}
                    className="text-left px-3 py-2.5 rounded-lg bg-[#F5F7FA] hover:bg-[#F5F1E8] border border-slate-200 text-xs font-semibold text-[#10233D] transition cursor-pointer flex items-center justify-between gap-2"
                  >
                    <span className="truncate">
                      {c.name}{' '}
                      <span className="text-slate-500 font-normal">({c.entityType})</span>
                    </span>
                    <span className="text-[10px] font-bold text-[#C4A66A] shrink-0">
                      {c.documents.length} Files
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
