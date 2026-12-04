import React, { useState } from 'react';
import { Plus, Trash2, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const STAGES = ['New', 'Shortlisted', 'Interview Scheduled', 'Offered', 'Rejected'];

export default function AdminCareersPage() {
  const { data, darkMode, saveJobOpening, deleteJobOpening, updateApplication } = useApp();
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';
  const [tab, setTab] = useState('applications');

  const [newJob, setNewJob] = useState({
    title: '',
    department: 'Audit & Assurance',
    location: 'New Delhi',
    experience: '1 – 3 Years',
    type: 'Full-Time',
    status: 'Open',
    description: '',
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-editorial">Careers &amp; Articleship ATS</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Manage live job &amp; articleship openings and review incoming candidate applications.
        </p>
      </div>

      <div className="flex gap-2 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setTab('applications')}
          className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
            tab === 'applications'
              ? 'bg-[#0B1F3A] text-white'
              : 'bg-white border border-slate-200 text-slate-700'
          }`}
        >
          Applications Inbox ({data.applications.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('openings')}
          className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
            tab === 'openings'
              ? 'bg-[#0B1F3A] text-white'
              : 'bg-white border border-slate-200 text-slate-700'
          }`}
        >
          Job &amp; Articleship Openings ({data.jobOpenings.length})
        </button>
      </div>

      {tab === 'applications' && (
        <div className={`rounded-2xl border overflow-hidden ${cardBg}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0B1F3A] text-white uppercase">
                <tr>
                  <th className="py-3 px-4">Candidate</th>
                  <th className="py-3 px-4">Applied Role</th>
                  <th className="py-3 px-4">Experience</th>
                  <th className="py-3 px-4">Resume</th>
                  <th className="py-3 px-4">Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60">
                {data.applications.map((app) => (
                  <tr key={app.id}>
                    <td className="py-3.5 px-4">
                      <div className="font-bold">{app.name}</div>
                      <div className="text-slate-500">
                        {app.email} • {app.phone}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold">{app.role}</td>
                    <td className="py-3.5 px-4 text-slate-600">{app.experience}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 text-[#C99A3B] font-semibold">
                        <FileText className="w-3.5 h-3.5" /> {app.resumeName}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={app.stage}
                        onChange={(e) => updateApplication({ ...app, stage: e.target.value })}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900 bg-white"
                      >
                        {STAGES.map((st) => (
                          <option key={st}>{st}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'openings' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newJob.title.trim()) return;
              saveJobOpening(newJob);
              setNewJob({ ...newJob, title: '', description: '' });
            }}
            className={`rounded-2xl border p-5 space-y-3 ${cardBg}`}
          >
            <h3 className="text-sm font-bold font-sans">Post New Opening</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Role Title"
                value={newJob.title}
                onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900"
              />
              <input
                type="text"
                placeholder="Location"
                value={newJob.location}
                onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900"
              />
              <input
                type="text"
                placeholder="Experience Required"
                value={newJob.experience}
                onChange={(e) => setNewJob({ ...newJob, experience: e.target.value })}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Role responsibilities..."
              value={newJob.description}
              onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#C99A3B]" /> Publish Opening
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.jobOpenings.map((job) => (
              <div
                key={job.id}
                className={`rounded-xl border p-4 flex items-start justify-between gap-3 ${cardBg}`}
              >
                <div>
                  <div className="text-sm font-bold">{job.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {job.location} • {job.experience}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteJobOpening(job.id)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
