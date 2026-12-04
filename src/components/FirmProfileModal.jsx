import React from 'react';
import { X, Download, Building2, Award, CheckCircle2, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function FirmProfileModal({ open, onClose }) {
  const { data, incrementProfileDownload, addToast } = useApp();
  if (!open) return null;

  const { siteSettings, services, team } = data;

  const handleDownload = () => {
    incrementProfileDownload();
    const content = [
      `${siteSettings.firmName.toUpperCase()} — ${siteSettings.firmSubtitle.toUpperCase()}`,
      `Established: ${siteSettings.estYear}`,
      `Tagline: ${siteSettings.tagline}`,
      `India HQ: ${siteSettings.branches[0]?.address}`,
      `Phone (India): ${siteSettings.indiaPhone} | US Desk: ${siteSettings.usPhone}`,
      `Email: ${siteSettings.email}`,
      '',
      'INSTITUTIONAL CREDENTIALS:',
      ...siteSettings.empanelments.map((e) => `• ${e.title} — ${e.subtitle}`),
      '',
      'CORE PRACTICE AREAS:',
      ...services.filter((s) => s.active).map((s, idx) => `${idx + 1}. ${s.title}: ${s.shortDescription}`),
      '',
      'SENIOR LEADERSHIP:',
      ...team.slice(0, 4).map((t) => `• ${t.name} (${t.qualifications}) — ${t.designation}`),
      '',
      'MULTI-CITY PRESENCE:',
      ...siteSettings.branches.map((b) => `• ${b.city}: ${b.address} | ${b.phone}`),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${siteSettings.firmName.replace(/[^a-z0-9]/gi, '_')}_Firm_Profile.txt`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Firm Profile downloaded successfully');
  };

  return (
    <div className="fixed inset-0 z-[85] flex items-center justify-center bg-[#061325]/75 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
        <div className="bg-[#0B1F3A] text-white px-6 py-5 flex items-center justify-between border-b-2 border-[#C99A3B]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C99A3B] font-semibold">
              Corporate Credentials Brochure
            </p>
            <h3 className="text-xl font-bold mt-0.5">{siteSettings.firmName}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-sm text-slate-700">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {siteSettings.stats.map((st) => (
              <div key={st.id} className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                <div className="text-xl font-bold text-[#0B1F3A] font-editorial">{st.value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{st.label}</div>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-semibold text-[#0B1F3A] flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-[#C99A3B]" /> Institutional Empanelments
            </h4>
            <div className="flex flex-wrap gap-2">
              {siteSettings.empanelments.map((e) => (
                <span
                  key={e.id}
                  className="px-3 py-1 rounded-full bg-[#FBF4E4] text-[#0B1F3A] border border-[#C99A3B]/40 text-xs font-semibold"
                >
                  {e.title}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-[#0B1F3A] flex items-center gap-2 mb-2">
              <Building2 className="w-4 h-4 text-[#C99A3B]" /> Practice Areas
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {services
                .filter((s) => s.active)
                .map((s) => (
                  <div key={s.id} className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C99A3B] shrink-0" />
                    <span>{s.title}</span>
                  </div>
                ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-[#0B1F3A] flex items-center gap-2 mb-2">
              <Globe className="w-4 h-4 text-[#C99A3B]" /> Multi-City Presence
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {siteSettings.branches.map((b) => b.city).join(' • ')} | Global Desk: {siteSettings.usPhone}
            </p>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            Downloaded {siteSettings.profileDownloadsCount} times
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-100 cursor-pointer"
            >
              Print Summary
            </button>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#132F56] cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#C99A3B]" /> Download Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
