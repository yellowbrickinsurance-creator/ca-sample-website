import React from 'react';
import { Award, Briefcase } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function TeamPage() {
  const { data } = useApp();

  return (
    <div>
      <section className="bg-[#0B1F3A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A3B]">
            Leadership &amp; Practice Heads
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">
            Our Partners &amp; Senior Professionals
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl">
            Every engagement at {data.siteSettings.firmName} is led directly by a senior partner
            supported by specialized CAs, CS, LL.Bs, and valuation experts.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.team.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-xl transition flex flex-col"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-72 object-cover object-top"
              />
              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-xl font-bold text-[#0B1F3A]">{member.name}</h2>
                <p className="text-xs font-bold text-[#C99A3B] mt-0.5">{member.qualifications}</p>
                <p className="text-xs font-semibold text-slate-500 mt-1">{member.designation}</p>

                <div className="flex flex-wrap gap-2 mt-3 text-[11px]">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F5F7FA] text-[#0B1F3A] font-semibold">
                    <Briefcase className="w-3 h-3 text-[#C99A3B]" /> {member.experience}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#FBF4E4] text-[#0B1F3A] font-semibold">
                    <Award className="w-3 h-3 text-[#C99A3B]" /> {member.specialization.split(',')[0]}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 mt-4 leading-relaxed flex-1">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
