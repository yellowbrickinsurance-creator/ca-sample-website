import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Award,
  CheckCircle2,
  Rocket,
  Globe,
  Cpu,
  Factory,
  HeartPulse,
  Building2,
  ShoppingBag,
  Landmark,
  HandHeart,
  Truck,
  MapPin,
  Phone,
  Mail,
  Clock,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import TaxCalculators from '../components/TaxCalculators';
import ConsultationForm from '../components/ConsultationForm';

const ICON_MAP = {
  Cpu,
  Factory,
  HeartPulse,
  Building2,
  ShoppingBag,
  Landmark,
  HandHeart,
  Truck,
};

export default function HomePage() {
  const { data } = useApp();
  const { siteSettings, services, industries, team, dueDates, regulatoryUpdates, articles } = data;
  const activeServices = services.filter((s) => s.active);
  const tickerDates = dueDates.filter((d) => d.pinToTicker);
  const homeTeam = team.filter((t) => t.showOnHome).slice(0, 4);
  const publishedArticles = articles.filter((a) => a.status === 'Published').slice(0, 3);
  const [selectedBranch, setSelectedBranch] = useState(siteSettings.branches[0]);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden">
        <img
          src={siteSettings.hero.image}
          alt="Corporate financial district skyline"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061325]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/60" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#C99A3B]/50 text-[#DDB55D] text-xs font-semibold tracking-wide">
              <Award className="w-3.5 h-3.5" />
              <span>{siteSettings.hero.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.12] tracking-tight text-white">
              {siteSettings.hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {siteSettings.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C99A3B] text-[#061325] font-bold text-sm hover:bg-[#DDB55D] shadow-lg transition"
              >
                {siteSettings.hero.primaryCta} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 text-white font-semibold text-sm hover:bg-white/20 border border-white/25 backdrop-blur-xs transition"
              >
                {siteSettings.hero.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIVE STATUTORY COMPLIANCE DUE-DATE TICKER */}
      {siteSettings.sectionsVisible.complianceTicker && tickerDates.length > 0 && (
        <section className="bg-[#F5F1E8] border-y border-[#C4A66A]/40 py-2.5 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4">
            <div className="inline-flex items-center gap-2 bg-[#0B1F3A] text-white px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider shrink-0">
              <Calendar className="w-3.5 h-3.5 text-[#C99A3B]" />
              <span>Important Due Dates</span>
            </div>

            <div className="overflow-hidden flex-1 relative">
              <div className="animate-marquee gap-8 items-center">
                {[...tickerDates, ...tickerDates].map((d, idx) => (
                  <div key={`${d.id}-${idx}`} className="inline-flex items-center gap-2 text-xs whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded bg-[#0B1F3A]/10 text-[#0B1F3A] font-bold">
                      {d.dueDate}
                    </span>
                    <span className="font-semibold text-[#0B1F3A]">{d.title}</span>
                    <span className="text-slate-500">({d.category})</span>
                    <span className="text-[#C99A3B] mx-2">•</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/knowledge-bank"
              className="hidden md:inline-flex items-center gap-1 text-xs font-bold text-[#0B1F3A] hover:text-[#C99A3B] shrink-0"
            >
              Full Calendar <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      )}

      {/* 3. ABOUT SNAPSHOT & TRUST METRICS */}
      {siteSettings.sectionsVisible.aboutMetrics && (
        <section className="py-16 lg:py-22 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A3B]">
                  About {siteSettings.firmName}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] leading-tight">
                  Institutional Rigour Paired with Partner-Led Commercial Insight
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Founded in {siteSettings.estYear}, {siteSettings.firmName} is a multidisciplinary
                  Indian Chartered Accountancy firm uniting Chartered Accountants, Company
                  Secretaries, Corporate Lawyers, and Registered Valuers under one roof. We serve
                  listed &amp; unlisted corporates, venture-backed startups, PSU banks, and
                  international enterprises entering India.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {siteSettings.stats.map((st) => (
                    <div
                      key={st.id}
                      className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200 text-center"
                    >
                      <div className="text-2xl font-bold text-[#0B1F3A] font-editorial">
                        {st.value}
                      </div>
                      <div className="text-xs font-semibold text-slate-700 mt-1">{st.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {siteSettings.empanelments.map((emp) => (
                    <span
                      key={emp.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FBF4E4] border border-[#C99A3B]/40 text-xs font-semibold text-[#0B1F3A]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C99A3B]" />
                      {emp.title}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                  <img
                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1100&q=80"
                    alt="Chartered Accountants partner advisory boardroom"
                    className="w-full h-[380px] object-cover"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#10233D]/90 to-transparent p-6 text-white">
                    <p className="text-xs uppercase tracking-widest text-[#C4A66A] font-semibold">
                      Professional Ethics &amp; Independence
                    </p>
                    <p className="text-sm font-medium mt-1">
                      Practising in alignment with ICAI Auditing Standards, Accounting Standards, and
                      the Code of Ethics.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. PRACTICE AREAS (3x3 GRID) */}
      {siteSettings.sectionsVisible.practiceAreas && (
        <section className="py-16 lg:py-22 bg-[#F5F1E8]/60 border-y border-[#C4A66A]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A3B]">
                  Our Practice Areas
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] mt-2">
                  Comprehensive Financial, Tax &amp; Regulatory Solutions
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1F3A] hover:text-[#C99A3B] transition"
              >
                View All Services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {activeServices.slice(0, 9).map((srv) => (
                <Link
                  key={srv.id}
                  to={`/services/${srv.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0B1F3A]/90 text-[#DDB55D] text-[11px] font-semibold">
                      {srv.category}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-[#0B1F3A] group-hover:text-[#C99A3B] transition">
                      {srv.title}
                    </h3>
                    <div className="w-10 h-0.5 bg-[#C99A3B] my-3" />
                    <p className="text-sm text-slate-600 leading-relaxed flex-1">
                      {srv.shortDescription}
                    </p>
                    <div className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F3A] group-hover:text-[#C99A3B]">
                      Explore Deliverables <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. STARTUP CORNER & GLOBAL ACCOUNTING DESK BANNER */}
      {siteSettings.sectionsVisible.startupBanner && (
        <section className="py-16 bg-[#0B1F3A] text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl bg-white/5 border border-[#C99A3B]/40 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#DDB55D]">
                <Rocket className="w-4 h-4" /> Startup Corner &amp; India Entry Desk
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold">
                Helping High-Growth Startups &amp; Foreign Entities Scale in India
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                From Private Limited incorporation, DPIIT recognition, ESOP pools, and Virtual CFO
                dashboards to Wholly Owned Subsidiaries and RBI FEMA/FDI reporting—we build
                investor-ready financial foundations.
              </p>
              <Link
                to="/startup-corner"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C99A3B] text-[#061325] text-xs font-bold hover:bg-[#DDB55D] transition"
              >
                Explore Startup Corner <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="p-8 rounded-2xl bg-white/5 border border-white/15 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#DDB55D]">
                <Globe className="w-4 h-4" /> USA / UK / Europe Outsourced Accounting
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold">
                Dedicated Offshore Accounting Pods for Global CPA Firms
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Scale your accounting &amp; tax capacity seamlessly on QuickBooks Online, Xero,
                Zoho Books, Sage, SAP, and NetSuite with CA-reviewed workpapers, US/UK time-zone
                overlap, and ISO-aligned data security.
              </p>
              <Link
                to="/global-accounting"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#0B1F3A] text-xs font-bold hover:bg-slate-100 transition"
              >
                Explore Global Desk <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 6. INDUSTRIES WE SERVE */}
      {siteSettings.sectionsVisible.industries && (
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A3B]">
                Domain Specialization
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] mt-2">
                Industries We Serve
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {industries.map((ind) => {
                const Icon = ICON_MAP[ind.icon] || Building2;
                return (
                  <div
                    key={ind.id}
                    className="p-5 rounded-xl bg-[#F5F7FA] border border-slate-200 hover:border-[#C99A3B] hover:bg-white hover:shadow-md transition"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#0B1F3A] text-[#C99A3B] flex items-center justify-center mb-3.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0B1F3A] font-sans">{ind.name}</h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{ind.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 7. LEADERSHIP & PARTNERS */}
      {siteSettings.sectionsVisible.leadership && (
        <section className="py-16 lg:py-20 bg-[#F5F7FA] border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A3B]">
                  Our Leadership
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] mt-2">
                  Partner-Led Expertise You Can Rely On
                </h2>
              </div>
              <Link
                to="/team"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1F3A] hover:text-[#C99A3B]"
              >
                Meet Full Leadership Team <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {homeTeam.map((member) => (
                <div
                  key={member.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-lg transition"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-60 object-cover object-top"
                  />
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-[#0B1F3A]">{member.name}</h3>
                    <p className="text-xs font-bold text-[#C99A3B] mt-0.5">{member.qualifications}</p>
                    <p className="text-xs text-slate-500 mt-1">{member.designation}</p>
                    <p className="text-xs text-slate-600 mt-3 line-clamp-3 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. KNOWLEDGE BANK, CALCULATORS & REGULATORY UPDATES */}
      {siteSettings.sectionsVisible.knowledgePreview && (
        <section className="py-16 lg:py-22 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A3B]">
                  Knowledge Bank &amp; Interactive Tools
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] mt-2">
                  Tax Calculators, Regulatory Updates &amp; Insights
                </h2>
              </div>
              <Link
                to="/knowledge-bank"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1F3A] hover:text-[#C99A3B]"
              >
                Open Full Knowledge Bank <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <TaxCalculators compact />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* What's New Regulatory Feed */}
              <div className="lg:col-span-5 bg-[#F5F7FA] rounded-2xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-[#0B1F3A]">What&apos;s New — Regulatory Feed</h3>
                  <Link
                    to="/knowledge-bank"
                    className="text-xs font-bold text-[#C99A3B] hover:underline"
                  >
                    View All
                  </Link>
                </div>
                <div className="space-y-4">
                  {regulatoryUpdates.slice(0, 4).map((u) => (
                    <div
                      key={u.id}
                      className="bg-white p-4 rounded-xl border border-slate-200 hover:border-[#C99A3B] transition"
                    >
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="px-2 py-0.5 rounded bg-[#0B1F3A] text-[#DDB55D] font-semibold">
                          {u.authority}
                        </span>
                        <span className="text-slate-500">{u.date}</span>
                      </div>
                      <h4 className="text-sm font-bold text-[#0B1F3A] leading-snug">{u.title}</h4>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">{u.summary}</p>
                      <a
                        href={u.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#C99A3B] mt-2 hover:underline"
                      >
                        Official Portal <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Latest Newsletters & Articles */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#0B1F3A]">Latest Newsletters &amp; Briefs</h3>
                  <Link
                    to="/knowledge-bank"
                    className="text-xs font-bold text-[#C99A3B] hover:underline"
                  >
                    All Publications
                  </Link>
                </div>
                <div className="space-y-4">
                  {publishedArticles.map((art) => (
                    <Link
                      key={art.id}
                      to={`/knowledge-bank/${art.slug || art.id}`}
                      className="group flex flex-col sm:flex-row gap-4 bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition p-3"
                    >
                      <img
                        src={art.image}
                        alt={art.title}
                        className="w-full sm:w-44 h-36 object-cover rounded-xl shrink-0"
                      />
                      <div className="flex flex-col justify-between py-1">
                        <div>
                          <div className="flex items-center gap-2 text-[11px] text-slate-500">
                            <span className="font-bold text-[#C99A3B] uppercase">{art.category}</span>
                            <span>•</span>
                            <span>{art.date}</span>
                            <span>•</span>
                            <span>{art.readTime}</span>
                          </div>
                          <h4 className="text-base font-bold text-[#0B1F3A] group-hover:text-[#C99A3B] mt-1 leading-snug">
                            {art.title}
                          </h4>
                          <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{art.excerpt}</p>
                        </div>
                        <div className="text-xs font-semibold text-[#0B1F3A] mt-2 inline-flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 text-[#C99A3B]" /> By {art.author}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 9. MULTI-CITY OFFICES & INFORMATION ENQUIRY */}
      {siteSettings.sectionsVisible.consultation && (
        <section className="py-16 lg:py-22 bg-[#F5F1E8]/60 border-t border-[#C4A66A]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C4A66A]">
                  Office Directory
                </p>
                <h2 className="text-3xl font-bold text-[#10233D] mt-2">
                  Office Locations &amp; Contact Information
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Select an office branch below for verified contact details or submit a specific
                  informational enquiry.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {siteSettings.branches.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBranch(b)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition cursor-pointer ${
                      selectedBranch.id === b.id
                        ? 'bg-[#0B1F3A] text-white border-[#C99A3B]'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {b.city}
                  </button>
                ))}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 text-sm">
                <h3 className="text-lg font-bold text-[#0B1F3A]">{selectedBranch.city}</h3>
                <p className="flex items-start gap-2.5 text-slate-600 text-xs leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#C99A3B] shrink-0 mt-0.5" />
                  <span>{selectedBranch.address}</span>
                </p>
                <p className="flex items-center gap-2.5 text-slate-700 text-xs font-medium">
                  <Phone className="w-4 h-4 text-[#C99A3B] shrink-0" />
                  <span>{selectedBranch.phone}</span>
                </p>
                <p className="flex items-center gap-2.5 text-slate-700 text-xs font-medium">
                  <Mail className="w-4 h-4 text-[#C99A3B] shrink-0" />
                  <span>{selectedBranch.email}</span>
                </p>
                <p className="flex items-center gap-2.5 text-slate-500 text-xs">
                  <Clock className="w-4 h-4 text-[#C99A3B] shrink-0" />
                  <span>{selectedBranch.hours}</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-[#10233D] mb-1">
                Office Enquiry &amp; Information Request
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                For informational enquiries only. Submitting this form does not establish a
                client-professional relationship.
              </p>
              <ConsultationForm source="Homepage Information Enquiry" />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
