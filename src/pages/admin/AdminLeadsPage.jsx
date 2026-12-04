import React, { useState } from 'react';
import { Download, Mail, MessageCircle, X, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const STATUSES = ['All', 'New', 'Contacted', 'Consultation Scheduled', 'Proposal Sent', 'Converted', 'Archived'];

export default function AdminLeadsPage() {
  const { data, darkMode, updateLead, deleteLead } = useApp();
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';

  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [noteInput, setNoteInput] = useState('');

  const selectedLead = data.leads.find((l) => l.id === selectedLeadId);

  const filtered = data.leads.filter((l) => {
    const matchStatus = statusFilter === 'All' || l.status === statusFilter;
    const matchSearch =
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.company.toLowerCase().includes(search.toLowerCase()) ||
      l.service.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const exportCsv = () => {
    const rows = [
      ['ID', 'Date', 'Name', 'Company', 'Email', 'Phone', 'Service', 'Status', 'Assigned To'],
      ...filtered.map((l) => [
        l.id,
        l.createdAt,
        l.name,
        l.company,
        l.email,
        l.phone,
        l.service,
        l.status,
        l.assignedTo,
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CA_Firm_Leads_CRM.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold font-editorial">Leads, Consultations &amp; Query CRM</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Every form submitted on the public website appears here immediately.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer self-start"
        >
          <Download className="w-3.5 h-3.5 text-[#C99A3B]" /> Export Leads CSV
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-white border border-slate-200 text-slate-700'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, company, service..."
          className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white w-full md:w-64"
        />
      </div>

      {/* Table */}
      <div className={`rounded-2xl border overflow-hidden ${cardBg}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0B1F3A] text-white uppercase">
              <tr>
                <th className="py-3 px-4">Lead ID</th>
                <th className="py-3 px-4">Client / Entity</th>
                <th className="py-3 px-4">Practice Area</th>
                <th className="py-3 px-4">Assigned Partner</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60">
              {filtered.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50/60">
                  <td className="py-3.5 px-4 font-bold text-[#C99A3B] whitespace-nowrap">
                    {l.id}
                    <div className="text-[10px] text-slate-400 font-normal">{l.createdAt}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-bold">{l.name}</div>
                    <div className="text-slate-500">{l.company}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold">{l.service}</div>
                    <div className="text-[10px] text-slate-500">{l.source}</div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{l.assignedTo}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-[#FBF4E4] text-[#0B1F3A] font-bold text-[11px]">
                      {l.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => setSelectedLeadId(l.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#0B1F3A] text-white text-[11px] font-bold mr-1.5 cursor-pointer"
                    >
                      Manage
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteLead(l.id)}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer align-middle"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over Lead Detail Drawer */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="bg-white text-slate-900 w-full max-w-lg h-full shadow-2xl flex flex-col">
            <div className="bg-[#0B1F3A] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#C99A3B]">
              <div>
                <div className="text-xs text-[#DDB55D] font-bold">{selectedLead.id}</div>
                <h3 className="text-lg font-bold">{selectedLead.name}</h3>
              </div>
              <button
                onClick={() => setSelectedLeadId(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 space-y-5 text-sm">
              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <span className="text-slate-500 block">Company</span>
                  <strong>{selectedLead.company}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Source</span>
                  <strong>{selectedLead.source}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Email</span>
                  <strong>{selectedLead.email}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Phone</span>
                  <strong>{selectedLead.phone}</strong>
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-500 uppercase mb-1">Requirement</div>
                <p className="text-xs text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200 leading-relaxed">
                  {selectedLead.message}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Pipeline Status</label>
                  <select
                    value={selectedLead.status}
                    onChange={(e) => updateLead({ ...selectedLead, status: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                  >
                    {STATUSES.filter((s) => s !== 'All').map((st) => (
                      <option key={st}>{st}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Assign Partner</label>
                  <select
                    value={selectedLead.assignedTo}
                    onChange={(e) => updateLead({ ...selectedLead, assignedTo: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                  >
                    {data.team.map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-2">
                <a
                  href={`mailto:${selectedLead.email}?subject=Re: ${encodeURIComponent(
                    selectedLead.service
                  )} Consultation`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C99A3B]" /> Email Client
                </a>
                <a
                  href={`https://wa.me/${selectedLead.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-emerald-700 text-white text-xs font-bold"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </div>

              {/* Internal Notes */}
              <div className="space-y-2.5 pt-2 border-t border-slate-200">
                <div className="text-xs font-bold text-[#0B1F3A]">Internal Partner Notes</div>
                <div className="space-y-2">
                  {selectedLead.notes.map((n, idx) => (
                    <div
                      key={idx}
                      className="text-xs bg-[#FBF4E4]/60 border border-[#C99A3B]/30 p-2.5 rounded-lg"
                    >
                      {n}
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="Add internal follow-up note..."
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!noteInput.trim()) return;
                      updateLead({
                        ...selectedLead,
                        notes: [...selectedLead.notes, noteInput.trim()],
                      });
                      setNoteInput('');
                    }}
                    className="px-3 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
