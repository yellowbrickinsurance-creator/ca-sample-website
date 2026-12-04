import React, { useState } from 'react';
import { Plus, FileText, Upload, CheckCircle2, Clock, FolderLock } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AdminClientsPage() {
  const { data, darkMode, saveClient, addClientDocument, addClientRequest, toggleClientRequestStatus } =
    useApp();
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';

  const [selectedClientId, setSelectedClientId] = useState(data.clients[0]?.id);
  const [showAddClient, setShowAddClient] = useState(false);
  const [clientForm, setClientForm] = useState({
    name: '',
    entityType: 'Private Limited',
    pan: '',
    gstin: '',
    cin: '',
    assignedPartner: 'CA Ashok Kumar Mehta',
    contactPerson: '',
    email: '',
    portalStatus: 'Active',
  });

  const [docForm, setDocForm] = useState({
    name: '',
    fy: 'FY 2026-27',
    category: 'GST Returns',
  });

  const [reqInput, setReqInput] = useState({ item: '', dueDate: '2026-12-15' });

  const activeClient = data.clients.find((c) => c.id === selectedClientId) || data.clients[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold font-editorial">Client Portal &amp; Secure Document Vault</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage PAN/GSTIN/CIN records, share ITR/Audit/GST files, and track pending document
            checklists (live-synced with /client-portal).
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddClient(!showAddClient)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer self-start"
        >
          <Plus className="w-4 h-4 text-[#C99A3B]" /> Add Portal Client
        </button>
      </div>

      {showAddClient && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!clientForm.name.trim()) return;
            saveClient(clientForm);
            setShowAddClient(false);
            setClientForm({
              name: '',
              entityType: 'Private Limited',
              pan: '',
              gstin: '',
              cin: '',
              assignedPartner: 'CA Ashok Kumar Mehta',
              contactPerson: '',
              email: '',
              portalStatus: 'Active',
            });
          }}
          className={`rounded-2xl border p-5 grid grid-cols-1 md:grid-cols-3 gap-3 ${cardBg}`}
        >
          <input
            type="text"
            required
            placeholder="Client / Entity Name"
            value={clientForm.name}
            onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900"
          />
          <select
            value={clientForm.entityType}
            onChange={(e) => setClientForm({ ...clientForm, entityType: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white"
          >
            {['Private Limited', 'LLP', 'Partnership', 'Individual/HNI', 'Trust/NGO', 'Foreign Entity'].map(
              (t) => (
                <option key={t}>{t}</option>
              )
            )}
          </select>
          <input
            type="text"
            placeholder="PAN (e.g. AABCH4821K)"
            value={clientForm.pan}
            onChange={(e) => setClientForm({ ...clientForm, pan: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900"
          />
          <input
            type="text"
            placeholder="GSTIN"
            value={clientForm.gstin}
            onChange={(e) => setClientForm({ ...clientForm, gstin: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900"
          />
          <input
            type="text"
            placeholder="Contact Person"
            value={clientForm.contactPerson}
            onChange={(e) => setClientForm({ ...clientForm, contactPerson: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900"
          />
          <input
            type="email"
            placeholder="Portal Email"
            value={clientForm.email}
            onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900"
          />
          <div className="md:col-span-3 flex gap-2">
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer"
            >
              Create Client &amp; Enable Vault
            </button>
            <button
              type="button"
              onClick={() => setShowAddClient(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-bold cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Client Directory List */}
        <div className="lg:col-span-4 space-y-3">
          {data.clients.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedClientId(c.id)}
              className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer ${
                activeClient?.id === c.id
                  ? 'bg-[#0B1F3A] text-white border-[#C99A3B]'
                  : `${cardBg} hover:border-[#C99A3B]`
              }`}
            >
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="font-bold text-[#C99A3B]">{c.id}</span>
                <span className="opacity-80">{c.entityType}</span>
              </div>
              <div className="text-sm font-bold">{c.name}</div>
              <div className="text-[11px] opacity-75 mt-1">
                PAN: {c.pan} • {c.documents.length} Files
              </div>
            </button>
          ))}
        </div>

        {/* Selected Client Vault */}
        {activeClient && (
          <div className={`lg:col-span-8 rounded-2xl border p-6 space-y-6 ${cardBg}`}>
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200/60">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#C99A3B] uppercase">
                  <FolderLock className="w-3.5 h-3.5" /> {activeClient.entityType} • {activeClient.portalStatus}
                </div>
                <h2 className="text-xl font-bold mt-0.5">{activeClient.name}</h2>
                <p className="text-xs text-slate-500 mt-1">
                  PAN: <strong>{activeClient.pan}</strong> | GSTIN: <strong>{activeClient.gstin}</strong> |
                  Partner: <strong>{activeClient.assignedPartner}</strong>
                </p>
              </div>
            </div>

            {/* Upload / Share Document */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!docForm.name.trim()) return;
                addClientDocument(activeClient.id, docForm);
                setDocForm({ ...docForm, name: '' });
              }}
              className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-xl border border-slate-200/70"
            >
              <input
                type="text"
                required
                placeholder="File name (e.g. GSTR3B_Dec26.pdf)"
                value={docForm.name}
                onChange={(e) => setDocForm({ ...docForm, name: e.target.value })}
                className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white"
              />
              <select
                value={docForm.category}
                onChange={(e) => setDocForm({ ...docForm, category: e.target.value })}
                className="px-2.5 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white"
              >
                {[
                  'ITR & Computations',
                  'Audited Financials',
                  'GST Returns',
                  'TDS Returns',
                  'ROC Filings',
                  'Engagement Letters',
                ].map((cat) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-[#C99A3B]" /> Share File
              </button>
            </form>

            {/* Shared Files List */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Shared Vault Documents ({activeClient.documents.length})
              </h3>
              {activeClient.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-200/70 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-[#C99A3B]" />
                    <div>
                      <div className="font-bold">{doc.name}</div>
                      <div className="text-[11px] text-slate-500">
                        {doc.fy} • {doc.category} • {doc.uploadedAt}
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Pending Document Request Checklist */}
            <div className="space-y-3 pt-4 border-t border-slate-200/60">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Client Document Request Checklist
              </h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!reqInput.item.trim()) return;
                  addClientRequest(activeClient.id, reqInput);
                  setReqInput({ item: '', dueDate: '2026-12-15' });
                }}
                className="flex flex-col sm:flex-row gap-2"
              >
                <input
                  type="text"
                  placeholder="Request item (e.g. Nov 2026 Purchase Register)"
                  value={reqInput.item}
                  onChange={(e) => setReqInput({ ...reqInput, item: e.target.value })}
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white"
                />
                <input
                  type="date"
                  value={reqInput.dueDate}
                  onChange={(e) => setReqInput({ ...reqInput, dueDate: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#C99A3B] text-[#061325] text-xs font-bold cursor-pointer"
                >
                  + Request
                </button>
              </form>

              <div className="space-y-2">
                {activeClient.requests.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between p-3 rounded-xl border border-slate-200/70 text-xs"
                  >
                    <div>
                      <div className="font-semibold">{r.item}</div>
                      <div className="text-[11px] text-slate-500">Due: {r.dueDate}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleClientRequestStatus(activeClient.id, r.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                        r.status === 'Received'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {r.status === 'Received' ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <Clock className="w-3 h-3" />
                      )}
                      {r.status}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
