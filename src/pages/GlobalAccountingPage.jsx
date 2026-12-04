import React from 'react';
import { Globe, ShieldCheck, CheckCircle2, Clock, Lock } from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';

const SOFTWARE_STACK = [
  'QuickBooks Online',
  'Xero Accounting',
  'Zoho Books',
  'Sage Intacct / 50',
  'SAP Business One',
  'Oracle NetSuite',
  'Deltek Vision',
  'Bill.com & Gusto',
];

export default function GlobalAccountingPage() {
  return (
    <div>
      <section className="relative bg-[#0B1F3A] text-white py-16 lg:py-22 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
          alt="Global financial headquarters"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#DDB55D]">
            <Globe className="w-4 h-4" /> Global Accounting &amp; CPA Back-Office Desk
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold max-w-3xl">
            USA, UK &amp; Europe Outsourced Accounting Pods
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Dedicated, CA-supervised offshore accounting teams delivering US GAAP &amp; IFRS
            bookkeeping, month-end closes, AP/AR, and tax workpaper preparation with 50%+ cost
            efficiency.
          </p>
        </div>
      </section>

      {/* Software Stack */}
      <section className="py-12 bg-[#FBF4E4] border-b border-[#C99A3B]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0B1F3A] text-center mb-5">
            Cloud Accounting &amp; ERP Platforms We Master
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {SOFTWARE_STACK.map((sw) => (
              <span
                key={sw}
                className="px-4 py-2 rounded-lg bg-white border border-[#C99A3B]/40 text-xs sm:text-sm font-bold text-[#0B1F3A] shadow-2xs"
              >
                {sw}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services & Security */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-[#0B1F3A]">Core Offshore Capabilities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                {[
                  'Full-Charge Bookkeeping & Ledger Maintenance',
                  'Month-End Close & Financial Reporting (US GAAP / IFRS)',
                  'Accounts Payable (Bill.com) & Accounts Receivable',
                  'Multi-Currency Bank, Stripe & PayPal Reconciliations',
                  'US Tax Workpapers (1040, 1120, 1120S, 1065)',
                  'UK VAT (MTD) & Year-End Statutory Accounts',
                  'Fixed Asset Register & Depreciation Schedules',
                  'Dedicated CPA Firm Seasonal Surge Support',
                ].map((cap, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F5F7FA] border border-slate-200 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C99A3B] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Lock, title: 'Zero-Download Security', desc: 'Work strictly inside your secure VPN/VDI cloud workspace with signed NDAs.' },
                { icon: Clock, title: 'Time-Zone Overlap', desc: 'Dedicated daily overlap with US EST/PST and UK GMT teams.' },
                { icon: ShieldCheck, title: 'Two-Tier CA Review', desc: 'Every deliverable reviewed by a senior Chartered Accountant before handoff.' },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.title} className="p-5 rounded-xl bg-[#0B1F3A] text-white space-y-2">
                    <Icon className="w-5 h-5 text-[#C99A3B]" />
                    <h4 className="text-sm font-bold font-sans">{b.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{b.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F5F7FA] rounded-2xl border border-slate-200 p-6 sm:p-7">
            <h3 className="text-xl font-bold text-[#0B1F3A] mb-1">Request a 2-Week Pilot Pod</h3>
            <p className="text-xs text-slate-500 mb-5">
              Connect with our Global Desk Partner (India &amp; US Desk: +1 914-555-0192).
            </p>
            <ConsultationForm
              source="Global Accounting Desk"
              defaultService="Global (USA / UK / EU) Accounting"
              compact
            />
          </div>
        </div>
      </section>
    </div>
  );
}
