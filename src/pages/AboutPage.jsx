import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, HeartHandshake, ShieldCheck, ArrowRight, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

const MILESTONES = [
  { year: '1998', title: 'Foundation in New Delhi', desc: 'Established by CA Ashok Kumar Mehta as a boutique statutory audit and direct taxation practice in Connaught Place.' },
  { year: '2006', title: 'CAG & PSU Bank Empanelment', desc: 'Expanded into public sector bank audits, concurrent assurance, and corporate restructuring with Mumbai branch launch.' },
  { year: '2015', title: 'ISO 9001:2015 & ICAI Peer Review', desc: 'Achieved ISO quality certification and ICAI Peer Review accreditation; launched dedicated GST & Indirect Tax practice.' },
  { year: '2020', title: 'Startup Corner & Global Accounting Desk', desc: 'Opened Bengaluru & Gurugram offices and launched offshore accounting pods for USA, UK, and European CPA firms.' },
];

export default function AboutPage() {
  const { data } = useApp();
  const { siteSettings } = data;

  return (
    <div>
      {/* Page Hero */}
      <section className="relative bg-[#0B1F3A] text-white py-16 lg:py-22 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
          alt="Corporate office interior"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A3B]">About The Firm</p>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2 max-w-3xl">
            Nearly Three Decades of Independence, Integrity &amp; Financial Precision
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-4 max-w-2xl leading-relaxed">
            {siteSettings.firmName} combines deep regulatory mastery with modern cloud technology to
            guide Indian corporates, venture-backed startups, and international subsidiaries.
          </p>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-7">
          {[
            {
              title: 'Our Vision',
              text: 'To be the most trusted multidisciplinary Chartered Accountancy advisory firm for Indian and global enterprises seeking uncompromising governance and sustainable growth.',
            },
            {
              title: 'Our Mission',
              text: 'Deliver timely, partner-led assurance, tax, and CFO solutions powered by rigorous quality standards, technical depth, and transparent client communication.',
            },
            {
              title: 'Core Values',
              text: 'Independence in assurance, strict client confidentiality, continuous technical excellence, and ethical stewardship aligned with ICAI’s Code of Ethics.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="p-7 rounded-2xl bg-[#F5F7FA] border border-slate-200 border-t-4 border-t-[#C99A3B]"
            >
              <h2 className="text-xl font-bold text-[#0B1F3A]">{card.title}</h2>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-16 bg-[#F5F7FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A3B]">Our Heritage</p>
            <h2 className="text-3xl font-bold text-[#0B1F3A] mt-2">Milestones Since {siteSettings.estYear}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MILESTONES.map((m) => (
              <div key={m.year} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
                <div className="text-2xl font-bold text-[#C99A3B] font-editorial">{m.year}</div>
                <h3 className="text-base font-bold text-[#0B1F3A] mt-2 font-sans">{m.title}</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Empanelments & CSR */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="p-8 rounded-2xl bg-[#0B1F3A] text-white space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#DDB55D]">
              <Award className="w-4 h-4" /> Institutional Credentials &amp; Empanelments
            </div>
            <h3 className="text-2xl font-bold">Recognized Quality &amp; Governance Standards</h3>
            <div className="space-y-3">
              {siteSettings.empanelments.map((e) => (
                <div key={e.id} className="flex items-start gap-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#C99A3B] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-white">{e.title}</div>
                    <div className="text-xs text-slate-300">{e.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-7 rounded-2xl bg-[#F5F7FA] border border-slate-200 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C99A3B]">
                <HeartHandshake className="w-4 h-4" /> Corporate Social Responsibility (CSR)
              </div>
              <h3 className="text-2xl font-bold text-[#0B1F3A]">Mehta Financial Literacy Foundation</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Through our firm-supported foundation, our partners and article trainees conduct free
                pro-bono GST and tax literacy workshops for rural artisans, women-led MSMEs, and
                charitable NGOs across Delhi NCR, Maharashtra, and Karnataka.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-slate-200 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C99A3B]">
                <ShieldCheck className="w-4 h-4" /> ICAI Guidelines Notice
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {siteSettings.icaiDisclaimerText}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F3A] hover:text-[#C99A3B]"
              >
                Connect with Our Offices <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-City Strip */}
      <section className="py-14 bg-[#F5F7FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">Our Multi-City Offices</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {siteSettings.branches.map((b) => (
              <div key={b.id} className="bg-white rounded-xl p-5 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#0B1F3A] text-sm">
                  <MapPin className="w-4 h-4 text-[#C99A3B]" /> {b.city}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{b.address}</p>
                <p className="text-xs font-semibold text-[#0B1F3A]">{b.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
