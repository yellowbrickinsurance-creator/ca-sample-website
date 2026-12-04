import React, { useState } from 'react';
import { Calendar, FileText, ExternalLink, BookOpen, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import TaxCalculators from '../components/TaxCalculators';

export default function KnowledgeBankPage() {
  const { data } = useApp();
  const { dueDates, regulatoryUpdates, articles, statutoryResources } = data;

  const [catFilter, setCatFilter] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const dueCategories = ['All', ...Array.from(new Set(dueDates.map((d) => d.category)))];
  const filteredDates =
    catFilter === 'All' ? dueDates : dueDates.filter((d) => d.category === catFilter);
  const publishedArticles = articles.filter((a) => a.status === 'Published');

  return (
    <div>
      {/* Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-[85] flex items-center justify-center bg-[#061325]/80 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="relative h-52 shrink-0">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#0B1F3A]/85 text-white hover:bg-[#0B1F3A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#061325]/95 to-transparent p-6 text-white">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#DDB55D]">
                  {selectedArticle.category} • {selectedArticle.date}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold mt-1">{selectedArticle.title}</h2>
              </div>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="text-xs font-semibold text-slate-500">
                Authored by <strong className="text-[#0B1F3A]">{selectedArticle.author}</strong> •{' '}
                {selectedArticle.readTime}
              </div>
              <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {selectedArticle.content}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="bg-[#0B1F3A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A3B]">
            Knowledge Bank &amp; Utilities
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">
            Calculators, Compliance Calendar &amp; Technical Briefs
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl">
            Practical tax utilities, statutory due dates, daily regulatory circulars, and partner
            insights—curated to keep finance teams ahead of compliance.
          </p>
        </div>
      </section>

      {/* 1. Interactive Calculators */}
      <section id="calculators" className="py-14 bg-[#F5F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
            Interactive Tax &amp; Financial Calculators
          </h2>
          <TaxCalculators />
        </div>
      </section>

      {/* 2. Statutory Compliance Calendar */}
      <section id="calendar" className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] flex items-center gap-2">
                <Calendar className="w-6 h-6 text-[#C99A3B]" /> Statutory Due Date Calendar
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Live-synced with our Compliance Desk. Filter by statutory act below.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {dueCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCatFilter(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                    catFilter === c
                      ? 'bg-[#0B1F3A] text-white border-[#C99A3B]'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Due Date</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Compliance Obligation</th>
                  <th className="py-3 px-4">Applicable To</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {filteredDates.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-[#0B1F3A] whitespace-nowrap">
                      {d.dueDate}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FBF4E4] text-[#0B1F3A] border border-[#C99A3B]/40 text-xs font-bold">
                        {d.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#0B1F3A]">{d.title}</div>
                      <div className="text-xs text-slate-500">{d.notes}</div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600">{d.applicableTo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Regulatory Updates & Newsletters */}
      <section id="articles" className="py-14 bg-[#F5F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] mb-6">
              Newsletters &amp; Technical Publications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {publishedArticles.map((art) => (
                <div
                  key={art.id}
                  onClick={() => setSelectedArticle(art)}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition cursor-pointer flex flex-col"
                >
                  <img src={art.image} alt={art.title} className="w-full h-48 object-cover" />
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-[11px] font-bold uppercase text-[#C99A3B]">
                      {art.category} • {art.date} • {art.readTime}
                    </div>
                    <h3 className="text-lg font-bold text-[#0B1F3A] mt-1">{art.title}</h3>
                    <p className="text-xs text-slate-600 mt-2 flex-1 leading-relaxed">
                      {art.excerpt}
                    </p>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0B1F3A]">
                      <span>By {art.author}</span>
                      <span className="text-[#C99A3B]">Read Full Article →</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="updates">
            <h2 className="text-2xl font-bold text-[#0B1F3A] mb-5">
              What&apos;s New — Regulatory Circulars &amp; Notifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {regulatoryUpdates.map((u) => (
                <div key={u.id} className="bg-white p-5 rounded-xl border border-slate-200">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="px-2.5 py-0.5 rounded bg-[#0B1F3A] text-[#DDB55D] font-bold">
                      {u.authority}
                    </span>
                    <span className="text-slate-500">{u.date}</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#0B1F3A]">{u.title}</h4>
                  <p className="text-xs text-slate-600 mt-1.5">{u.summary}</p>
                  <a
                    href={u.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#C99A3B] mt-2 hover:underline"
                  >
                    Read Official Portal <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Acts, Forms & Portals */}
      <section id="resources" className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-7">
          <div className="p-6 rounded-2xl bg-[#F5F7FA] border border-slate-200">
            <h3 className="text-lg font-bold text-[#0B1F3A] flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-[#C99A3B]" /> Key Statutory Acts
            </h3>
            <ul className="space-y-2.5 text-xs">
              {statutoryResources.acts.map((a) => (
                <li key={a.name}>
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between text-slate-700 hover:text-[#C99A3B] font-medium"
                  >
                    <span>{a.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-[#F5F7FA] border border-slate-200">
            <h3 className="text-lg font-bold text-[#0B1F3A] flex items-center gap-2 mb-4">
              <FileText className="w-4 h-4 text-[#C99A3B]" /> Essential Forms &amp; Formats
            </h3>
            <ul className="space-y-2.5 text-xs">
              {statutoryResources.forms.map((f) => (
                <li key={f.code}>
                  <div className="font-bold text-[#0B1F3A]">{f.code}</div>
                  <div className="text-slate-600">{f.desc}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-[#F5F7FA] border border-slate-200">
            <h3 className="text-lg font-bold text-[#0B1F3A] flex items-center gap-2 mb-4">
              <ExternalLink className="w-4 h-4 text-[#C99A3B]" /> Official Government Portals
            </h3>
            <ul className="space-y-2.5 text-xs">
              {statutoryResources.portals.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between text-slate-700 hover:text-[#C99A3B] font-medium"
                  >
                    <span>{p.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
