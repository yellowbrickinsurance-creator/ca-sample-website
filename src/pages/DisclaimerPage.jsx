import React from 'react';
import { Scale, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function DisclaimerPage() {
  const { data } = useApp();
  const { firmName, icaiDisclaimerText } = data.siteSettings;

  return (
    <div>
      <section className="bg-[#10233D] text-white py-14 border-b-2 border-[#C4A66A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C4A66A]">
            <Scale className="w-4 h-4" /> ICAI Regulatory Notice
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mt-2">Website Disclaimer</h1>
          <p className="text-xs text-slate-300 mt-2">
            Informational Notice &amp; Limitation of Liability — {firmName}
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F5F1E8]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 space-y-6 text-sm text-[#202936] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-[#10233D] mb-2">
              1. ICAI Code of Ethics &amp; Website Guidelines Acknowledgement
            </h2>
            <p>{icaiDisclaimerText}</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#10233D] mb-2">
              2. No Professional Advice or Client Relationship
            </h2>
            <p>
              All articles, statutory due date calendars, tax calculators, regulatory summaries,
              and reference links published on this website are intended strictly for general
              educational and informational purposes. They do not constitute formal accounting,
              audit, taxation, or legal advice, and accessing this website does not create a
              Chartered Accountant–client relationship.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#10233D] mb-2">
              3. Accuracy of Tax Calculators &amp; Statutory Dates
            </h2>
            <p>
              While reasonable care is taken to keep statutory due dates and calculator logic
              aligned with prevailing Finance Act provisions, tax laws and departmental notifications
              are subject to periodic amendments and extensions. Users must verify exact figures
              against official government notifications and consult a qualified professional before
              making compliance or financial decisions.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#10233D] mb-2">
              4. External Government &amp; Regulatory Links
            </h2>
            <p>
              Links to external portals (such as Income Tax India, GST Portal, MCA, RBI, and ICAI)
              are provided solely for user convenience. {firmName} does not control or endorse the
              availability or content of third-party websites.
            </p>
            <a
              href="https://www.icai.org/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#10233D] hover:text-[#C4A66A] mt-3 underline"
            >
              Official ICAI Website (www.icai.org) <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
