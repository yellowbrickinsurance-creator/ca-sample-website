import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, FileText, ExternalLink, BookOpen, Search, ArrowLeft, Tag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import TaxCalculators from '../components/TaxCalculators';

export default function KnowledgeBankPage() {
  const { slug } = useParams();
  const { data } = useApp();
  const { dueDates, regulatoryUpdates, articles, statutoryResources } = data;

  const [catFilter, setCatFilter] = useState('All');
  const [articleCat, setArticleCat] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const publishedArticles = articles.filter((a) => a.status === 'Published');

  // Dedicated Article Detail View (/knowledge-bank/:slug)
  if (slug) {
    const article = publishedArticles.find((a) => a.slug === slug || a.id === slug);
    if (!article) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="text-3xl font-bold text-[#10233D]">Article Not Found</h1>
          <Link to="/knowledge-bank" className="text-sm font-bold text-[#C4A66A] underline">
            Return to Knowledge Centre
          </Link>
        </div>
      );
    }

    return (
      <div>
        <section className="bg-[#10233D] text-white py-14 border-b-2 border-[#C4A66A]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <Link
              to="/knowledge-bank"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4A66A] hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Knowledge Centre
            </Link>
            <div className="text-xs font-bold uppercase tracking-wider text-[#C4A66A]">
              {article.category} • {article.date} • {article.readTime}
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold leading-tight">{article.title}</h1>
            <p className="text-xs text-slate-300">
              Authored by <strong className="text-white">{article.author}</strong>
            </p>
          </div>
        </section>

        <article className="py-12 bg-[#F5F1E8]/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-64 sm:h-80 object-cover"
              />
              <div className="p-6 sm:p-10 space-y-6">
                <p className="text-base font-semibold text-[#10233D] leading-relaxed border-l-4 border-[#C4A66A] pl-4">
                  {article.excerpt}
                </p>
                <div className="text-sm sm:text-base text-[#202936] leading-relaxed whitespace-pre-line">
                  {article.content}
                </div>

                {article.tags?.length > 0 && (
                  <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center gap-2">
                    <Tag className="w-4 h-4 text-[#C4A66A]" />
                    {article.tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-[#F5F1E8] text-[#10233D] text-xs font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="p-4 rounded-xl bg-[#F4F5F7] border border-slate-200 text-xs text-slate-600">
                  <strong>Informational Disclaimer:</strong> This educational article is for general
                  awareness only and does not constitute formal professional advice. Please verify
                  applicable statutory provisions before acting.
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  const dueCategories = ['All', ...Array.from(new Set(dueDates.map((d) => d.category)))];
  const filteredDates =
    catFilter === 'All' ? dueDates : dueDates.filter((d) => d.category === catFilter);

  const articleCategories = ['All', ...Array.from(new Set(publishedArticles.map((a) => a.category)))];
  const filteredArticles = publishedArticles.filter((a) => {
    const matchCat = articleCat === 'All' || a.category === articleCat;
    const q = searchQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const filteredUpdates = regulatoryUpdates.filter((u) => {
    const q = searchQuery.trim().toLowerCase();
    return (
      !q ||
      u.title.toLowerCase().includes(q) ||
      u.summary.toLowerCase().includes(q) ||
      u.authority.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#10233D] text-white py-16 border-b-2 border-[#C4A66A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C4A66A]">
              Knowledge Centre &amp; Educational Resources
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold mt-2">
              Calculators, Statutory Calendar &amp; Regulatory Updates
            </h1>
            <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl">
              Informational tax calculators, statutory due dates (FY 2026-27 / AY 2027-28),
              regulatory notifications, and technical briefs for general awareness.
            </p>
          </div>

          {/* Search Knowledge Centre */}
          <div className="relative max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, GST/Income Tax circulars, MCA updates..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-sm text-[#202936] focus:outline-none focus:ring-2 focus:ring-[#C4A66A]"
            />
          </div>
        </div>
      </section>

      {/* 1. Interactive Calculators */}
      <section id="calculators" className="py-14 bg-[#F5F1E8]/60 border-b border-[#C4A66A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#10233D]">
            Informational Tax &amp; Financial Calculators
          </h2>
          <TaxCalculators />
        </div>
      </section>

      {/* 2. Statutory Compliance Calendar */}
      <section id="calendar" className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded bg-[#F5F1E8] text-[#10233D] border border-[#C4A66A]/40 text-[11px] font-bold mb-1.5">
                Applicable Period: FY 2026-27 | AY 2027-28
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10233D] flex items-center gap-2">
                <Calendar className="w-6 h-6 text-[#C4A66A]" /> Statutory Due Date Calendar
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Informational schedule of recurring Indian statutory compliance dates. Always check
                official government notifications for extensions.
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
                      ? 'bg-[#10233D] text-white border-[#C4A66A]'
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
              <thead className="bg-[#10233D] text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Due Date</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Compliance Obligation</th>
                  <th className="py-3 px-4">Applicable To</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {filteredDates.map((d) => (
                  <tr key={d.id} className="hover:bg-[#F5F1E8]/40">
                    <td className="py-3.5 px-4 font-bold text-[#10233D] whitespace-nowrap">
                      {d.dueDate}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F5F1E8] text-[#10233D] border border-[#C4A66A]/40 text-xs font-bold">
                        {d.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#10233D]">{d.title}</div>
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

      {/* 3. Articles & Regulatory Updates */}
      <section id="articles" className="py-14 bg-[#F5F1E8]/60 border-b border-[#C4A66A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10233D]">
                Taxation Articles &amp; Technical Briefs
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {articleCategories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setArticleCat(c)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      articleCat === c
                        ? 'bg-[#10233D] text-white border-[#C4A66A]'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {filteredArticles.length === 0 ? (
              <p className="text-sm text-slate-500 bg-white p-6 rounded-xl border border-slate-200">
                No articles matched your search filter.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredArticles.map((art) => (
                  <Link
                    key={art.id}
                    to={`/knowledge-bank/${art.slug || art.id}`}
                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col"
                  >
                    <img src={art.image} alt={art.title} className="w-full h-48 object-cover" />
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="text-[11px] font-bold uppercase text-[#C4A66A]">
                        {art.category} • {art.date} • {art.readTime}
                      </div>
                      <h3 className="text-lg font-bold text-[#10233D] group-hover:text-[#C4A66A] mt-1 transition">
                        {art.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 flex-1 leading-relaxed">
                        {art.excerpt}
                      </p>
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#10233D]">
                        <span>By {art.author}</span>
                        <span className="text-[#C4A66A]">Read Article →</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div id="updates">
            <h2 className="text-2xl font-bold text-[#10233D] mb-5">
              Regulatory Updates &amp; Departmental Circulars
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredUpdates.map((u) => (
                <div key={u.id} className="bg-white p-5 rounded-xl border border-slate-200">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="px-2.5 py-0.5 rounded bg-[#10233D] text-[#C4A66A] font-bold">
                      {u.authority}
                    </span>
                    <span className="text-slate-500">{u.date}</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#10233D]">{u.title}</h4>
                  <p className="text-xs text-slate-600 mt-1.5">{u.summary}</p>
                  <a
                    href={u.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#C4A66A] mt-2 hover:underline"
                  >
                    Official Department Portal <ExternalLink className="w-3 h-3" />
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
          <div className="p-6 rounded-2xl bg-[#F4F5F7] border border-slate-200">
            <h3 className="text-lg font-bold text-[#10233D] flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-[#C4A66A]" /> Key Statutory Acts
            </h3>
            <ul className="space-y-2.5 text-xs">
              {statutoryResources.acts.map((a) => (
                <li key={a.name}>
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between text-slate-700 hover:text-[#C4A66A] font-medium"
                  >
                    <span>{a.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-[#F4F5F7] border border-slate-200">
            <h3 className="text-lg font-bold text-[#10233D] flex items-center gap-2 mb-4">
              <FileText className="w-4 h-4 text-[#C4A66A]" /> Reference Forms &amp; Formats
            </h3>
            <ul className="space-y-2.5 text-xs">
              {statutoryResources.forms.map((f) => (
                <li key={f.code}>
                  <div className="font-bold text-[#10233D]">{f.code}</div>
                  <div className="text-slate-600">{f.desc}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-[#F4F5F7] border border-slate-200">
            <h3 className="text-lg font-bold text-[#10233D] flex items-center gap-2 mb-4">
              <ExternalLink className="w-4 h-4 text-[#C4A66A]" /> Verified Government Portals
            </h3>
            <ul className="space-y-2.5 text-xs">
              {statutoryResources.portals.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between text-slate-700 hover:text-[#C4A66A] font-medium"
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
