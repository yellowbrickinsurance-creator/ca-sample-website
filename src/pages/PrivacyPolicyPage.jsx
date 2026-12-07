import React from 'react';
import { Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function PrivacyPolicyPage() {
  const { data } = useApp();
  const { firmName, email, branches } = data.siteSettings;

  return (
    <div>
      <section className="bg-[#10233D] text-white py-14 border-b-2 border-[#C4A66A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C4A66A]">
            <Shield className="w-4 h-4" /> Legal &amp; Data Governance
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mt-2">Privacy Policy</h1>
          <p className="text-xs text-slate-300 mt-2">
            Applicable to informational visitors and portal users of {firmName}
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F5F1E8]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 space-y-6 text-sm text-[#202936] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-[#10233D] mb-2">1. Purpose &amp; Scope</h2>
            <p>
              {firmName} respects the privacy of individuals accessing this informational website.
              This Privacy Policy outlines how voluntarily submitted contact details and technical
              browsing information are handled in alignment with applicable Indian data protection
              principles, including the Digital Personal Data Protection (DPDP) Act framework.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#10233D] mb-2">2. Information Voluntarily Provided</h2>
            <p>
              We do not collect personal information unless you voluntarily submit it through an
              office enquiry form, career application, or authorized client portal login. Such
              information (such as name, email address, telephone number, or entity reference) is
              used strictly to respond to your specific request or deliver authorized professional
              services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#10233D] mb-2">3. Confidentiality &amp; Non-Disclosure</h2>
            <p>
              In accordance with the ICAI Code of Ethics, all client records, financial documents,
              and communications are maintained under strict professional confidentiality. We do
              not sell, rent, or trade personal information to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#10233D] mb-2">4. Cookies &amp; Session Storage</h2>
            <p>
              This website uses essential browser session storage to remember your acknowledgement
              of the ICAI Website Guidelines Disclaimer and user interface preferences. Optional
              analytics tools, where enabled by the firm, operate subject to applicable consent
              requirements.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#10233D] mb-2">5. Contact for Privacy Queries</h2>
            <p>
              For questions or data deletion requests, please contact our Head Office at{' '}
              <strong>{email}</strong> or write to: {branches[0]?.address}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
