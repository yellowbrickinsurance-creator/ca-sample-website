import React from 'react';
import { Rocket, CheckCircle2, Globe2, Layers, ShieldCheck } from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';

const ENTITIES = [
  {
    name: 'Private Limited Company',
    idealFor: 'Funded startups, SaaS & high-growth ventures',
    points: ['Eligible for VC/Angel equity funding', 'ESOP issuance & DPIIT Startup India benefits', 'Limited liability & perpetual succession', 'Higher investor & global client credibility'],
  },
  {
    name: 'Limited Liability Partnership (LLP)',
    idealFor: 'Bootstrapped agencies, consulting & family businesses',
    points: ['Lower annual ROC compliance cost', 'No mandatory statutory audit up to ₹40L turnover', 'Flexible profit-sharing ratio among partners', 'Limited liability protection'],
  },
  {
    name: 'Foreign Subsidiary (WOS) in India',
    idealFor: 'US / UK / EU companies entering the Indian market',
    points: ['100% FDI permitted under Automatic Route in most sectors', 'Complete RBI FC-GPR & FEMA structuring', 'Transfer Pricing & DTAA tax optimization', 'Turnkey Payroll, GST & Virtual CFO desk'],
  },
];

export default function StartupCornerPage() {
  return (
    <div>
      <section className="relative bg-[#0B1F3A] text-white py-16 lg:py-22 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
          alt="Startup founders strategy session"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#DDB55D]">
            <Rocket className="w-4 h-4" /> Startup Corner &amp; India Entry Desk
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold max-w-3xl">
            From Incorporation to Series B &amp; Foreign India Entry
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Dedicated CA, CS, and Virtual CFO pods built specifically for high-velocity founders and
            international corporations establishing operations in India.
          </p>
        </div>
      </section>

      {/* Entity Comparison */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C99A3B]">Entity Architecture</p>
            <h2 className="text-3xl font-bold text-[#0B1F3A] mt-2">Choose the Right Structure for Scale</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {ENTITIES.map((ent) => (
              <div
                key={ent.name}
                className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs flex flex-col"
              >
                <h3 className="text-xl font-bold text-[#0B1F3A]">{ent.name}</h3>
                <p className="text-xs font-semibold text-[#C99A3B] mt-1">{ent.idealFor}</p>
                <ul className="mt-5 space-y-2.5 flex-1">
                  {ent.points.map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-[#C99A3B] shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lifecycle + Form */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-3xl font-bold text-[#0B1F3A]">Startup Lifecycle Support</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Layers, title: 'DPIIT & Tax Exemptions', desc: 'Startup India registration, Sec 80-IAC holiday evaluation, and trademark/IP coordination.' },
                { icon: ShieldCheck, title: 'Virtual CFO & Investor MIS', desc: 'Monthly cohort metrics, runway forecasting, burn governance, and board packs.' },
                { icon: Rocket, title: 'Fundraising & ESOPs', desc: 'DCF Valuation certificates, SHA financial review, ESOP policy drafting, and data rooms.' },
                { icon: Globe2, title: 'FEMA / RBI India Entry', desc: 'Branch/Liaison/Subsidiary setup, FC-GPR filings, transfer pricing, and expat taxation.' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="p-5 rounded-xl bg-[#F5F7FA] border border-slate-200">
                    <Icon className="w-5 h-5 text-[#C99A3B] mb-2" />
                    <h4 className="text-base font-bold text-[#0B1F3A] font-sans">{item.title}</h4>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F5F7FA] rounded-2xl border border-slate-200 p-6 sm:p-7">
            <h3 className="text-xl font-bold text-[#0B1F3A] mb-1">Speak with Our Startup Partner</h3>
            <p className="text-xs text-slate-500 mb-5">
              Tell us your stage (Incorporation, Seed, Series A, or Foreign Subsidiary).
            </p>
            <ConsultationForm
              source="Startup Corner"
              defaultService="Virtual CFO & Startup Advisory"
              compact
            />
          </div>
        </div>
      </section>
    </div>
  );
}
