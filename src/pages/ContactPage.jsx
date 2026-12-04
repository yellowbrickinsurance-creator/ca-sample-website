import React from 'react';
import { MapPin, Phone, Mail, Clock, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ConsultationForm from '../components/ConsultationForm';

export default function ContactPage() {
  const { data } = useApp();
  const { siteSettings } = data;

  return (
    <div>
      <section className="bg-[#0B1F3A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A3B]">Contact Us</p>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">
            Connect with Our Multi-City Offices
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl">
            Reach out to our New Delhi HQ, Mumbai, Bengaluru, Gurugram, or Global US Desk for
            confidential advisory and statutory consultations.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#0B1F3A] text-white rounded-2xl p-6 space-y-2.5 border border-[#C99A3B]/40">
              <div className="text-xs font-bold uppercase tracking-widest text-[#DDB55D] flex items-center gap-2">
                <Globe className="w-4 h-4" /> International / US Accounting Desk
              </div>
              <div className="text-lg font-bold">{siteSettings.usPhone}</div>
              <div className="text-xs text-slate-300">
                Direct line for USA, UK &amp; European CPA firms and foreign subsidiaries entering India.
              </div>
            </div>

            {siteSettings.branches.map((b) => (
              <div key={b.id} className="bg-white rounded-2xl p-5 border border-slate-200 space-y-2">
                <h3 className="text-base font-bold text-[#0B1F3A] font-sans">{b.city}</h3>
                <p className="text-xs text-slate-600 flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#C99A3B] shrink-0 mt-0.5" />
                  <span>{b.address}</span>
                </p>
                <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-700 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#C99A3B]" /> {b.phone}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#C99A3B]" /> {b.email}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C99A3B]" /> {b.hours}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 h-fit">
            <h2 className="text-2xl font-bold text-[#0B1F3A] mb-1">Send a Direct Query</h2>
            <p className="text-xs text-slate-500 mb-6">
              Our assigned practice partner will respond within one working day.
            </p>
            <ConsultationForm source="Contact Page" />
          </div>
        </div>
      </section>
    </div>
  );
}
