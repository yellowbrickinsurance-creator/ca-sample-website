import React, { useState } from 'react';
import { Save, RotateCcw, Download, ShieldCheck, History, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AdminSettingsPage() {
  const { data, darkMode, updateSiteSettings, resetDemoData } = useApp();
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';

  const [form, setForm] = useState(data.siteSettings);

  const handleSave = (e) => {
    e.preventDefault();
    updateSiteSettings(form);
  };

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CA_Portal_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold font-editorial">
            White-Label Branding, ICAI Compliance &amp; Audit Logs
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Rebrand the entire website for any CA client in 2 minutes, manage ICAI disclaimer
            compliance, and review security audit logs.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={exportBackup}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#C99A3B]" /> Backup JSON
          </button>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-rose-300 text-rose-600 text-xs font-bold hover:bg-rose-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
          </button>
        </div>
      </div>

      {/* White-Label & ICAI Form */}
      <form onSubmit={handleSave} className={`rounded-2xl border p-6 space-y-6 ${cardBg}`}>
        <div>
          <h2 className="text-sm font-bold font-sans uppercase tracking-wider text-[#C99A3B] mb-4">
            White-Label Firm Identity (Live Synced)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">Firm Name</label>
              <input
                type="text"
                value={form.firmName}
                onChange={(e) => setForm({ ...form, firmName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Subtitle</label>
              <input
                type="text"
                value={form.firmSubtitle}
                onChange={(e) => setForm({ ...form, firmSubtitle: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Established Year</label>
              <input
                type="text"
                value={form.estYear}
                onChange={(e) => setForm({ ...form, estYear: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">India HQ Phone</label>
              <input
                type="text"
                value={form.indiaPhone}
                onChange={(e) => setForm({ ...form, indiaPhone: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Global / US Desk Phone</label>
              <input
                type="text"
                value={form.usPhone}
                onChange={(e) => setForm({ ...form, usPhone: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Official Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
          </div>
        </div>

        {/* ICAI Compliance Section */}
        <div className="pt-4 border-t border-slate-200/60 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold font-sans flex items-center gap-2 text-[#0B1F3A] dark:text-white">
              <ShieldCheck className="w-4 h-4 text-[#C99A3B]" /> ICAI Website Guidelines Disclaimer Modal
            </h2>
            <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={form.icaiDisclaimerEnabled}
                onChange={(e) => setForm({ ...form, icaiDisclaimerEnabled: e.target.checked })}
                className="accent-[#0B1F3A]"
              />
              Enable Mandatory First-Visit Modal
            </label>
          </div>
          <textarea
            rows={3}
            value={form.icaiDisclaimerText}
            onChange={(e) => setForm({ ...form, icaiDisclaimerText: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900"
          />
        </div>

        {/* Widget Toggles */}
        <div className="flex flex-wrap gap-6 text-xs font-semibold">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.showWhatsappWidget}
              onChange={(e) => setForm({ ...form, showWhatsappWidget: e.target.checked })}
              className="accent-[#0B1F3A]"
            />
            Show Floating WhatsApp Desk Button
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.showProfileTab}
              onChange={(e) => setForm({ ...form, showProfileTab: e.target.checked })}
              className="accent-[#0B1F3A]"
            />
            Show Right-Edge "Download Firm Profile" Tab
          </label>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold hover:bg-[#132F56] cursor-pointer"
        >
          <Save className="w-4 h-4 text-[#C99A3B]" /> Save Global Settings &amp; Sync Website
        </button>
      </form>

      {/* Admin Users & RBAC */}
      <div className={`rounded-2xl border p-6 space-y-4 ${cardBg}`}>
        <h2 className="text-sm font-bold font-sans flex items-center gap-2">
          <Users className="w-4 h-4 text-[#C99A3B]" /> Admin Team &amp; Role-Based Access (RBAC)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-slate-800 uppercase">
              <tr>
                <th className="py-2.5 px-3">User</th>
                <th className="py-2.5 px-3">Role</th>
                <th className="py-2.5 px-3">Department</th>
                <th className="py-2.5 px-3">Last Login</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60">
              {data.adminUsers.map((u) => (
                <tr key={u.id}>
                  <td className="py-2.5 px-3 font-bold">
                    {u.name}
                    <div className="text-[11px] font-normal text-slate-500">{u.email}</div>
                  </td>
                  <td className="py-2.5 px-3 font-bold text-[#C99A3B]">{u.role}</td>
                  <td className="py-2.5 px-3">{u.department}</td>
                  <td className="py-2.5 px-3 text-slate-500">{u.lastLogin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Trail */}
      <div className={`rounded-2xl border p-6 space-y-4 ${cardBg}`}>
        <h2 className="text-sm font-bold font-sans flex items-center gap-2">
          <History className="w-4 h-4 text-[#C99A3B]" /> Security &amp; Activity Audit Trail
        </h2>
        <div className="space-y-2.5 max-h-72 overflow-y-auto">
          {data.auditLogs.map((log) => (
            <div
              key={log.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl border border-slate-200/60 text-xs"
            >
              <div>
                <span className="font-bold text-[#C99A3B]">{log.module}</span> —{' '}
                <strong>{log.action}</strong>: {log.detail}
              </div>
              <div className="text-[11px] text-slate-500 whitespace-nowrap">
                {log.user} ({log.role}) • {log.timestamp}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
