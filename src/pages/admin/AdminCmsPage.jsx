import React, { useState } from 'react';
import { Plus, Trash2, Edit3, Save, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AdminCmsPage() {
  const {
    data,
    darkMode,
    updateSiteSettings,
    saveService,
    deleteService,
    saveTeamMember,
    deleteTeamMember,
  } = useApp();

  const [tab, setTab] = useState('homepage');
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';

  // Homepage Hero & Sections state
  const [heroForm, setHeroForm] = useState(data.siteSettings.hero);
  const [sections, setSections] = useState(data.siteSettings.sectionsVisible);

  // Service Editor state
  const [editingService, setEditingService] = useState(null);

  // Team Editor state
  const [editingTeam, setEditingTeam] = useState(null);

  const handleSaveHomepage = (e) => {
    e.preventDefault();
    updateSiteSettings({ hero: heroForm, sectionsVisible: sections });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-editorial">Website CMS Manager</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Edit Homepage hero, toggle sections, and manage Practice Areas &amp; Leadership profiles
          with instant live sync to the public website.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'homepage', label: 'Homepage & Visibility' },
          { id: 'services', label: `Practice Areas (${data.services.length})` },
          { id: 'team', label: `Leadership & Team (${data.team.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition ${
              tab === t.id
                ? 'bg-[#0B1F3A] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: HOMEPAGE */}
      {tab === 'homepage' && (
        <form onSubmit={handleSaveHomepage} className={`rounded-2xl border p-6 space-y-6 ${cardBg}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold mb-1">Hero Credential Badge</label>
              <input
                type="text"
                value={heroForm.badge}
                onChange={(e) => setHeroForm({ ...heroForm, badge: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold mb-1">Hero Headline</label>
              <input
                type="text"
                value={heroForm.headline}
                onChange={(e) => setHeroForm({ ...heroForm, headline: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold mb-1">Hero Subheadline</label>
              <textarea
                rows={3}
                value={heroForm.subheadline}
                onChange={(e) => setHeroForm({ ...heroForm, subheadline: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold mb-3 font-sans">Homepage Sections Visibility</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {Object.entries(sections).map(([key, val]) => (
                <label
                  key={key}
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-200 text-xs font-semibold cursor-pointer"
                >
                  <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                  <input
                    type="checkbox"
                    checked={val}
                    onChange={(e) => setSections({ ...sections, [key]: e.target.checked })}
                    className="accent-[#0B1F3A] w-4 h-4"
                  />
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold hover:bg-[#132F56] cursor-pointer"
          >
            <Save className="w-4 h-4 text-[#C99A3B]" /> Save &amp; Sync Homepage Live
          </button>
        </form>
      )}

      {/* TAB 2: SERVICES CRUD */}
      {tab === 'services' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setEditingService({
                  title: '',
                  slug: '',
                  category: 'Advisory',
                  shortDescription: '',
                  overview: '',
                  image:
                    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80',
                  active: true,
                  deliverables: ['Advisory & Structuring', 'Statutory Compliance & Filing'],
                  regulatoryFramework: ['Companies Act, 2013', 'Income-tax Act, 1961'],
                  whoNeedsIt: 'Corporates, SMEs & High-Growth Enterprises',
                  methodology: [
                    { step: '01', title: 'Assessment', desc: 'Initial diagnostic review.' },
                    { step: '02', title: 'Execution', desc: 'Partner-led implementation.' },
                  ],
                  faqs: [],
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#C99A3B]" /> Add New Practice Area
            </button>
          </div>

          {editingService && (
            <div className={`rounded-2xl border p-6 space-y-4 ${cardBg}`}>
              <h3 className="text-sm font-bold font-sans">
                {editingService.id ? 'Edit Practice Area' : 'New Practice Area'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Service Title"
                  value={editingService.title}
                  onChange={(e) =>
                    setEditingService({
                      ...editingService,
                      title: e.target.value,
                      slug:
                        editingService.id
                          ? editingService.slug
                          : e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                    })
                  }
                  className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
                />
                <input
                  type="text"
                  placeholder="Category (e.g. Taxation, Assurance)"
                  value={editingService.category}
                  onChange={(e) => setEditingService({ ...editingService, category: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
                />
                <input
                  type="text"
                  placeholder="Image URL"
                  value={editingService.image}
                  onChange={(e) => setEditingService({ ...editingService, image: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Short card summary"
                value={editingService.shortDescription}
                onChange={(e) =>
                  setEditingService({ ...editingService, shortDescription: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
              <textarea
                rows={3}
                placeholder="Detailed practice overview"
                value={editingService.overview}
                onChange={(e) => setEditingService({ ...editingService, overview: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (!editingService.title.trim()) return;
                    saveService(editingService);
                    setEditingService(null);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer"
                >
                  Save Practice Area
                </button>
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.services.map((s) => (
              <div
                key={s.id}
                className={`rounded-xl border p-4 flex items-start justify-between gap-4 ${cardBg}`}
              >
                <div className="flex gap-3">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <div className="text-sm font-bold">{s.title}</div>
                    <div className="text-[11px] text-[#C99A3B] font-semibold">{s.category}</div>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1">{s.shortDescription}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => saveService({ ...s, active: !s.active })}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer ${
                      s.active
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {s.active ? 'Live' : 'Draft'}
                  </button>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEditingService(s)}
                      className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteService(s.id)}
                      className="p-1.5 rounded-lg border border-slate-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: TEAM CRUD */}
      {tab === 'team' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setEditingTeam({
                  name: '',
                  designation: '',
                  qualifications: 'FCA',
                  experience: '10+ Years',
                  specialization: '',
                  bio: '',
                  image:
                    'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
                  linkedin: 'https://linkedin.com',
                  showOnHome: true,
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#C99A3B]" /> Add Partner / Expert
            </button>
          </div>

          {editingTeam && (
            <div className={`rounded-2xl border p-6 space-y-4 ${cardBg}`}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Full Name (e.g. CA Deepak Verma)"
                  value={editingTeam.name}
                  onChange={(e) => setEditingTeam({ ...editingTeam, name: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
                />
                <input
                  type="text"
                  placeholder="Designation"
                  value={editingTeam.designation}
                  onChange={(e) => setEditingTeam({ ...editingTeam, designation: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
                />
                <input
                  type="text"
                  placeholder="Qualifications (FCA, DISA, LL.B)"
                  value={editingTeam.qualifications}
                  onChange={(e) =>
                    setEditingTeam({ ...editingTeam, qualifications: e.target.value })
                  }
                  className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Short professional biography"
                value={editingTeam.bio}
                onChange={(e) => setEditingTeam({ ...editingTeam, bio: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
              />
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    if (!editingTeam.name.trim()) return;
                    saveTeamMember(editingTeam);
                    setEditingTeam(null);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer"
                >
                  Save Profile
                </button>
                <button
                  type="button"
                  onClick={() => setEditingTeam(null)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.team.map((m) => (
              <div key={m.id} className={`rounded-xl border p-4 flex items-center gap-3 ${cardBg}`}>
                <img
                  src={m.image}
                  alt={m.name}
                  className="w-14 h-14 rounded-full object-cover object-top shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold truncate">{m.name}</div>
                  <div className="text-[11px] text-[#C99A3B] font-semibold truncate">
                    {m.qualifications}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">{m.designation}</div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditingTeam(m)}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTeamMember(m.id)}
                    className="p-1.5 rounded-lg border border-slate-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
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
