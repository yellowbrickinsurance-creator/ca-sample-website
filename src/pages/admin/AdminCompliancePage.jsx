import React, { useState } from 'react';
import { Plus, Trash2, Pin, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AdminCompliancePage() {
  const {
    data,
    darkMode,
    saveDueDate,
    deleteDueDate,
    saveRegulatoryUpdate,
    deleteRegulatoryUpdate,
    saveArticle,
    deleteArticle,
  } = useApp();

  const [tab, setTab] = useState('dueDates');
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';

  // New Due Date form
  const [newDue, setNewDue] = useState({
    title: '',
    category: 'GST',
    dueDate: '2026-12-20',
    applicableTo: 'Monthly Taxpayers',
    notes: '',
    pinToTicker: true,
  });

  // New Regulatory Update form
  const [newUpdate, setNewUpdate] = useState({
    date: new Date().toISOString().slice(0, 10),
    authority: 'CBIC / GST',
    title: '',
    summary: '',
    link: 'https://www.gst.gov.in/',
    pinned: true,
  });

  // New Article form
  const [newArticle, setNewArticle] = useState({
    title: '',
    category: 'Direct Tax',
    author: 'CA Priya Deshmukh',
    date: new Date().toISOString().slice(0, 10),
    readTime: '5 min read',
    status: 'Published',
    image:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=80',
    tags: ['Taxation'],
    excerpt: '',
    content: '',
  });

  const exportDueDatesCsv = () => {
    const rows = [
      ['Due Date', 'Category', 'Title', 'Applicable To', 'Pinned'],
      ...data.dueDates.map((d) => [d.dueDate, d.category, d.title, d.applicableTo, d.pinToTicker]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Statutory_Compliance_Calendar.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-editorial">Compliance &amp; Knowledge Bank Manager</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Control the live Homepage Compliance Ticker, statutory calendar, regulatory circulars, and
          firm newsletters.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'dueDates', label: `Statutory Due Dates (${data.dueDates.length})` },
          { id: 'updates', label: `Regulatory Updates (${data.regulatoryUpdates.length})` },
          { id: 'articles', label: `Newsletters & Articles (${data.articles.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
              tab === t.id
                ? 'bg-[#0B1F3A] text-white'
                : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* DUE DATES TAB */}
      {tab === 'dueDates' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newDue.title.trim()) return;
              saveDueDate(newDue);
              setNewDue({ ...newDue, title: '', notes: '' });
            }}
            className={`rounded-2xl border p-5 space-y-4 ${cardBg}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold font-sans">Add Statutory Compliance Deadline</h3>
              <button
                type="button"
                onClick={exportDueDatesCsv}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C99A3B] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Export CSV
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <input
                type="text"
                required
                placeholder="Compliance Title (e.g. GSTR-3B Monthly)"
                value={newDue.title}
                onChange={(e) => setNewDue({ ...newDue, title: e.target.value })}
                className="md:col-span-2 px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
              <select
                value={newDue.category}
                onChange={(e) => setNewDue({ ...newDue, category: e.target.value })}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white"
              >
                {['GST', 'Income Tax', 'TDS/TCS', 'ROC/MCA', 'PF/ESI', 'FEMA'].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <input
                type="date"
                value={newDue.dueDate}
                onChange={(e) => setNewDue({ ...newDue, dueDate: e.target.value })}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={newDue.pinToTicker}
                  onChange={(e) => setNewDue({ ...newDue, pinToTicker: e.target.checked })}
                  className="accent-[#0B1F3A]"
                />
                Pin to Live Homepage Important Dates Ticker
              </label>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#C99A3B]" /> Add Due Date
              </button>
            </div>
          </form>

          <div className={`rounded-2xl border overflow-hidden ${cardBg}`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0B1F3A] text-white uppercase">
                  <tr>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Obligation</th>
                    <th className="py-3 px-4">Homepage Ticker</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/60">
                  {data.dueDates.map((d) => (
                    <tr key={d.id}>
                      <td className="py-3 px-4 font-bold whitespace-nowrap">{d.dueDate}</td>
                      <td className="py-3 px-4 font-semibold text-[#C99A3B]">{d.category}</td>
                      <td className="py-3 px-4">
                        <div className="font-bold">{d.title}</div>
                        <div className="text-slate-500">{d.applicableTo}</div>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => saveDueDate({ ...d, pinToTicker: !d.pinToTicker })}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                            d.pinToTicker
                              ? 'bg-[#FBF4E4] text-[#0B1F3A] border border-[#C99A3B]'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <Pin className="w-3 h-3" /> {d.pinToTicker ? 'Pinned Live' : 'Hidden'}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => deleteDueDate(d.id)}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* REGULATORY UPDATES TAB */}
      {tab === 'updates' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newUpdate.title.trim()) return;
              saveRegulatoryUpdate(newUpdate);
              setNewUpdate({ ...newUpdate, title: '', summary: '' });
            }}
            className={`rounded-2xl border p-5 space-y-3 ${cardBg}`}
          >
            <h3 className="text-sm font-bold font-sans">Publish Regulatory Circular ("What's New")</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <select
                value={newUpdate.authority}
                onChange={(e) => setNewUpdate({ ...newUpdate, authority: e.target.value })}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white"
              >
                {['CBIC / GST', 'CBDT', 'MCA', 'RBI / FEMA', 'ICAI', 'SEBI'].map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
              <input
                type="date"
                value={newUpdate.date}
                onChange={(e) => setNewUpdate({ ...newUpdate, date: e.target.value })}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
              <input
                type="url"
                placeholder="Official Circular URL"
                value={newUpdate.link}
                onChange={(e) => setNewUpdate({ ...newUpdate, link: e.target.value })}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Circular Headline"
              value={newUpdate.title}
              onChange={(e) => setNewUpdate({ ...newUpdate, title: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
            <textarea
              rows={2}
              placeholder="Concise summary for clients"
              value={newUpdate.summary}
              onChange={(e) => setNewUpdate({ ...newUpdate, summary: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer"
            >
              Publish Regulatory Update
            </button>
          </form>

          <div className="space-y-3">
            {data.regulatoryUpdates.map((u) => (
              <div
                key={u.id}
                className={`rounded-xl border p-4 flex items-start justify-between gap-4 ${cardBg}`}
              >
                <div>
                  <div className="text-[11px] font-bold text-[#C99A3B]">
                    {u.authority} • {u.date}
                  </div>
                  <div className="text-sm font-bold mt-0.5">{u.title}</div>
                  <p className="text-xs text-slate-500 mt-1">{u.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteRegulatoryUpdate(u.id)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ARTICLES / NEWSLETTERS TAB */}
      {tab === 'articles' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newArticle.title.trim()) return;
              saveArticle(newArticle);
              setNewArticle({ ...newArticle, title: '', excerpt: '', content: '' });
            }}
            className={`rounded-2xl border p-5 space-y-3 ${cardBg}`}
          >
            <h3 className="text-sm font-bold font-sans">Publish Newsletter / Technical Article</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Article Title"
                value={newArticle.title}
                onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
                className="md:col-span-2 px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
              <select
                value={newArticle.category}
                onChange={(e) => setNewArticle({ ...newArticle, category: e.target.value })}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white"
              >
                {['Direct Tax', 'GST & Indirect Tax', 'Startup & VCFO', 'Audit & Corporate Law'].map(
                  (c) => (
                    <option key={c}>{c}</option>
                  )
                )}
              </select>
            </div>
            <input
              type="text"
              placeholder="Short Excerpt"
              value={newArticle.excerpt}
              onChange={(e) => setNewArticle({ ...newArticle, excerpt: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
            <textarea
              rows={3}
              placeholder="Full article body content..."
              value={newArticle.content}
              onChange={(e) => setNewArticle({ ...newArticle, content: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer"
            >
              Publish Article Live
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.articles.map((a) => (
              <div
                key={a.id}
                className={`rounded-xl border p-4 flex items-start justify-between gap-3 ${cardBg}`}
              >
                <div>
                  <span className="text-[11px] font-bold text-[#C99A3B]">
                    {a.category} • {a.date}
                  </span>
                  <div className="text-sm font-bold mt-0.5">{a.title}</div>
                  <div className="text-xs text-slate-500 mt-1">By {a.author}</div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      saveArticle({
                        ...a,
                        status: a.status === 'Published' ? 'Draft' : 'Published',
                      })
                    }
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer ${
                      a.status === 'Published'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {a.status}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteArticle(a.id)}
                    className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
