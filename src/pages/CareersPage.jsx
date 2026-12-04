import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, X, Upload, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CareersPage() {
  const { data, addApplication } = useApp();
  const openJobs = data.jobOpenings.filter((j) => j.status === 'Open');

  const [applyJob, setApplyJob] = useState(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    resumeName: 'Candidate_Resume.pdf',
  });

  const handleApply = (e) => {
    e.preventDefault();
    if (!applyJob) return;
    addApplication({
      ...form,
      role: applyJob.title,
    });
    setApplyJob(null);
    setForm({ name: '', email: '', phone: '', experience: '', resumeName: 'Candidate_Resume.pdf' });
  };

  return (
    <div>
      {/* Apply Modal */}
      {applyJob && (
        <div className="fixed inset-0 z-[85] flex items-center justify-center bg-[#061325]/80 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
            <div className="bg-[#0B1F3A] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#C99A3B]">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#DDB55D] font-bold">
                  Apply for Role
                </p>
                <h3 className="text-base font-bold mt-0.5">{applyJob.title}</h3>
              </div>
              <button
                onClick={() => setApplyJob(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleApply} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. CA Aditya Sharma"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Qualification &amp; Experience *
                </label>
                <input
                  type="text"
                  required
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  placeholder="e.g. Qualified CA, 2 Years Audit / CA Inter Both Groups"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Attach Resume (PDF/DOCX)
                </label>
                <label className="flex items-center justify-center gap-2 border-2 border-dashed border-slate-300 rounded-xl p-4 text-xs text-slate-600 cursor-pointer hover:border-[#C99A3B]">
                  <Upload className="w-4 h-4 text-[#C99A3B]" />
                  <span>{form.resumeName}</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) =>
                      setForm({
                        ...form,
                        resumeName: e.target.files?.[0]?.name || 'Candidate_Resume.pdf',
                      })
                    }
                  />
                </label>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#0B1F3A] text-white text-sm font-bold hover:bg-[#132F56] cursor-pointer"
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="relative bg-[#0B1F3A] text-white py-16 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=80"
          alt="Finance team collaboration"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A3B]">
            Careers &amp; Articleship
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2 max-w-3xl">
            Build an Institutional Career in Assurance, Tax &amp; Advisory
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl">
            We mentor Qualified CAs, Semi-Qualifieds, Global Accounting Executives, and ICAI
            Article Trainees with real multi-domain exposure and direct partner mentorship.
          </p>
        </div>
      </section>

      {/* Benefits Strip */}
      <section className="py-10 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            'Structured Rotational Exposure (Audit, GST, Direct Tax & VCFO)',
            'Dedicated ICAI Exam Study Leave & Technical Training Sessions',
            'Global Client Exposure across India, USA, UK & European Desks',
          ].map((perk, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-sm font-semibold text-[#0B1F3A]">
              <CheckCircle2 className="w-5 h-5 text-[#C99A3B] shrink-0" />
              <span>{perk}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Openings */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">Current Openings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {openJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <span className="inline-block px-2.5 py-1 rounded bg-[#FBF4E4] text-[#0B1F3A] text-xs font-bold">
                    {job.department}
                  </span>
                  <h3 className="text-xl font-bold text-[#0B1F3A]">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#C99A3B]" /> {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5 text-[#C99A3B]" /> {job.experience}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#C99A3B]" /> {job.type}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed pt-1">{job.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setApplyJob(job)}
                  className="w-full sm:w-auto self-start px-5 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold hover:bg-[#132F56] border border-[#C99A3B]/50 transition cursor-pointer"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
