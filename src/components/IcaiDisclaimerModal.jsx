import React, { useState, useEffect } from 'react';
import { ShieldCheck, Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function IcaiDisclaimerModal() {
  const { data } = useApp();
  const { icaiDisclaimerEnabled, icaiDisclaimerTitle, icaiDisclaimerText, firmName } =
    data.siteSettings;
  const [open, setOpen] = useState(false);
  const [declined, setDeclined] = useState(false);

  useEffect(() => {
    if (!icaiDisclaimerEnabled) return;
    const accepted = sessionStorage.getItem('akmehta_icai_accepted');
    if (!accepted) {
      setOpen(true);
    }
  }, [icaiDisclaimerEnabled]);

  if (!open || !icaiDisclaimerEnabled) return null;

  const handleAgree = () => {
    sessionStorage.setItem('akmehta_icai_accepted', 'true');
    setOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#061325]/80 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full shadow-2xl border border-[#C99A3B]/40 overflow-hidden">
        <div className="bg-[#0B1F3A] px-6 py-5 flex items-center gap-3.5 border-b-2 border-[#C99A3B]">
          <div className="w-11 h-11 rounded-lg bg-[#C99A3B]/15 border border-[#C99A3B]/40 flex items-center justify-center shrink-0">
            <Scale className="w-6 h-6 text-[#C99A3B]" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#C99A3B] font-semibold">
              ICAI Regulatory Compliance Notice
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-white leading-tight">
              {icaiDisclaimerTitle}
            </h2>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {declined ? (
            <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-sm">
              You have declined the ICAI user acknowledgement. To access informational materials of{' '}
              <strong>{firmName}</strong>, please click <strong>"I Agree &amp; Enter"</strong> below.
            </div>
          ) : null}

          <p className="text-sm text-slate-700 leading-relaxed">{icaiDisclaimerText}</p>

          <div className="flex items-start gap-2.5 bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-600">
            <ShieldCheck className="w-4 h-4 text-[#0B1F3A] shrink-0 mt-0.5" />
            <span>
              The contents of this website are for general informational purposes only and should not
              be construed as formal professional advice or opinion.
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setDeclined(true)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-100 transition cursor-pointer"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={handleAgree}
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132F56] border border-[#C99A3B]/60 shadow-md transition cursor-pointer"
            >
              I Agree &amp; Enter Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
