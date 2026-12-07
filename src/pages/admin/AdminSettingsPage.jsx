import React, { useState } from 'react';
import {
  Save,
  RotateCcw,
  Download,
  ShieldCheck,
  History,
  Users,
  Plus,
  Trash2,
  Copy,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const ROLES_LIST = ['Super Admin', 'Partner', 'Staff / Article', 'Content Editor'];

export default function AdminSettingsPage() {
  const {
    data,
    darkMode,
    updateSiteSettings,
    saveAdminUser,
    deleteAdminUser,
    resetDemoData,
    addToast,
  } = useApp();
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';

  const [form, setForm] = useState(data.siteSettings);
  const [showPasswords, setShowPasswords] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Staff / Article',
    department: 'Audit & Tax',
  });

  const copyDedicatedLink = (userEmail) => {
    const base = window.location.href.split('#')[0];
    const link = `${base}#/admin/login?email=${encodeURIComponent(userEmail)}`;
    navigator.clipboard?.writeText(link);
    addToast(`Copied dedicated login link for ${userEmail}`);
  };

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
      <div className={`rounded-2xl border p-6 space-y-5 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold font-sans flex items-center gap-2">
              <Users className="w-4 h-4 text-[#C4A66A]" /> Admin Team, Fixed Passwords &amp; Dedicated Links (RBAC)
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Assign a fixed password to each Partner/Staff (they cannot change it). Use the{' '}
              <strong>Copy Link</strong> button to share their dedicated locked-email login URL.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPasswords(!showPasswords)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold cursor-pointer"
          >
            {showPasswords ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showPasswords ? 'Hide Passwords' : 'Show Passwords'}
          </button>
        </div>

        {/* Add New Admin Team Member with Fixed Password */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!newUser.name.trim() || !newUser.email.trim() || !newUser.password.trim()) return;
            saveAdminUser(newUser);
            setNewUser({ name: '', email: '', password: '', role: 'Staff / Article', department: 'Audit & Tax' });
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-xl border border-slate-200/70"
        >
          <input
            type="text"
            required
            placeholder="Full Name *"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white"
          />
          <input
            type="email"
            required
            placeholder="Assigned Email *"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white"
          />
          <input
            type="text"
            required
            placeholder="Fixed Password *"
            value={newUser.password}
            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white"
          />
          <select
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white"
          >
            {ROLES_LIST.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Department"
            value={newUser.department}
            onChange={(e) => setNewUser({ ...newUser, department: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#10233D] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#C4A66A]" /> Add Member
          </button>
        </form>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-slate-800 uppercase">
              <tr>
                <th className="py-2.5 px-3">User &amp; Login Email</th>
                <th className="py-2.5 px-3">Fixed Password</th>
                <th className="py-2.5 px-3">Assigned Role</th>
                <th className="py-2.5 px-3">Last Login</th>
                <th className="py-2.5 px-3 text-right">Dedicated Link / Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60">
              {data.adminUsers.map((u) => (
                <tr key={u.id}>
                  <td className="py-2.5 px-3 font-bold">
                    {u.name}
                    <div className="text-[11px] font-normal text-slate-500">{u.email}</div>
                  </td>
                  <td className="py-2.5 px-3 font-mono text-xs text-slate-700 dark:text-slate-300">
                    {showPasswords ? u.password || 'Staff@123' : '••••••••'}
                  </td>
                  <td className="py-2.5 px-3">
                    <select
                      value={u.role}
                      onChange={(e) => saveAdminUser({ ...u, role: e.target.value })}
                      className="px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-bold text-[#10233D] bg-white"
                    >
                      {ROLES_LIST.map((r) => (
                        <option key={r}>{r}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-2.5 px-3 text-slate-500 whitespace-nowrap">{u.lastLogin}</td>
                  <td className="py-2.5 px-3 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => copyDedicatedLink(u.email)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F5F1E8] text-[#10233D] border border-[#C4A66A]/50 text-[11px] font-bold hover:bg-[#C4A66A]/20 mr-1.5 cursor-pointer"
                      title="Copy dedicated locked-email login URL"
                    >
                      <Copy className="w-3 h-3" /> Copy Link
                    </button>
                    {u.role !== 'Super Admin' && (
                      <button
                        type="button"
                        onClick={() => deleteAdminUser(u.id)}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer align-middle"
                        title="Remove user"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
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
