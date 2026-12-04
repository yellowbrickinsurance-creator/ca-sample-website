import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown, ArrowLeft, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ConsultationForm from '../components/ConsultationForm';

export default function ServicesPage() {
  const { slug } = useParams();
  const { data } = useApp();
  const activeServices = data.services.filter((s) => s.active);
  const [selectedCat, setSelectedCat] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);

  // Dynamic Service Detail View
  if (slug) {
    const service = activeServices.find((s) => s.slug === slug);
    if (!service) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="text-3xl font-bold text-[#0B1F3A]">Practice Area Not Found</h1>
          <Link to="/services" className="text-sm font-bold text-[#C99A3B] underline">
            Return to All Practice Areas
          </Link>
        </div>
      );
    }

    return (
      <div>
        <section className="relative bg-[#0B1F3A] text-white py-16 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DDB55D] hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Practice Areas
            </Link>
            <div className="inline-block ml-4 px-2.5 py-0.5 rounded bg-white/10 border border-[#C99A3B]/40 text-[11px] font-semibold text-[#DDB55D]">
              {service.category}
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold max-w-3xl">{service.title}</h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
              {service.shortDescription}
            </p>
          </div>
        </section>

        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-10">
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-3">Practice Overview</h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {service.overview}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">Key Deliverables &amp; Scope</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F5F7FA] border border-slate-200 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C99A3B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-[#FBF4E4]/60 border border-[#C99A3B]/30">
                  <h3 className="text-base font-bold text-[#0B1F3A] flex items-center gap-2 mb-3 font-sans">
                    <Shield className="w-4 h-4 text-[#C99A3B]" /> Regulatory Framework Covered
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {service.regulatoryFramework.map((r, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-white border border-[#C99A3B]/40 text-xs font-semibold text-[#0B1F3A]"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#F5F7FA] border border-slate-200">
                  <h3 className="text-base font-bold text-[#0B1F3A] mb-2 font-sans">
                    Who Needs This Service
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {service.whoNeedsIt}
                  </p>
                </div>
              </div>

              {/* 4-Step Methodology */}
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">
                  Our 4-Step Engagement Methodology
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.methodology.map((m) => (
                    <div key={m.step} className="p-5 rounded-xl border border-slate-200 bg-white">
                      <span className="text-xs font-extrabold text-[#C99A3B] tracking-widest">
                        STEP {m.step}
                      </span>
                      <h4 className="text-base font-bold text-[#0B1F3A] mt-1 font-sans">
                        {m.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              {service.faqs?.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-3">
                    {service.faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="border border-slate-200 rounded-xl overflow-hidden bg-white"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                          className="w-full px-5 py-4 flex items-center justify-between text-left font-semibold text-sm text-[#0B1F3A] cursor-pointer"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#C99A3B] transition-transform ${
                              openFaq === idx ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {openFaq === idx && (
                          <div className="px-5 pb-4 text-sm text-slate-600 border-t border-slate-100 pt-3">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Consult Partner Form */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="sticky top-24 bg-[#F5F7FA] rounded-2xl border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-[#0B1F3A]">Consult a Specialist Partner</h3>
                <p className="text-xs text-slate-600 mt-1 mb-5">
                  Share your requirement regarding <strong>{service.title}</strong> and receive a
                  tailored engagement scope.
                </p>
                <ConsultationForm
                  source={`Service Detail: ${service.title}`}
                  defaultService={service.title}
                  compact
                />
              </div>
            </aside>
          </div>
        </section>
      </div>
    );
  }

  // Overview Page
  const categories = ['All', ...Array.from(new Set(activeServices.map((s) => s.category)))];
  const filtered =
    selectedCat === 'All'
      ? activeServices
      : activeServices.filter((s) => s.category === selectedCat);

  return (
    <div>
      <section className="bg-[#0B1F3A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A3B]">
            Practice Areas
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">
            Multidisciplinary Chartered Accountancy Services
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl">
            Explore our nine specialized practice verticals spanning statutory assurance, direct &amp;
            indirect tax, Virtual CFO, corporate law, and global accounting.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-bold border transition cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#0B1F3A] text-white border-[#C99A3B]'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((srv) => (
              <Link
                key={srv.id}
                to={`/services/${srv.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-xl transition flex flex-col"
              >
                <img
                  src={srv.image}
                  alt={srv.title}
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C99A3B]">
                    {srv.category}
                  </span>
                  <h2 className="text-xl font-bold text-[#0B1F3A] mt-1 group-hover:text-[#C99A3B]">
                    {srv.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 flex-1 leading-relaxed">
                    {srv.shortDescription}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F3A]">
                    View Full Scope &amp; FAQs <ArrowRight className="w-3.5 h-3.5 text-[#C99A3B]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
