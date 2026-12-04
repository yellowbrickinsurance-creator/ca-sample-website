import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  MessageSquare,
  FolderLock,
  CalendarClock,
  FileText,
  Download,
  ArrowRight,
  Clock,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
  CartesianGrid,
} from 'recharts';
import { useApp } from '../../context/AppContext';

const MONTHLY_TREND = [
  { month: 'Jul', leads: 18, visits: 920 },
  { month: 'Aug', leads: 24, visits: 1180 },
  { month: 'Sep', leads: 31, visits: 1540 },
  { month: 'Oct', leads: 29, visits: 1490 },
  { month: 'Nov', leads: 38, visits: 1820 },
  { month: 'Dec', leads: 44, visits: 2150 },
];

export default function AdminDashboard() {
  const { data, darkMode } = useApp();
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';

  const kpis = [
    { label: 'Total Leads & Inquiries', value: data.leads.length, trend: '+18% MoM', icon: Users },
    {
      label: 'Pending / New Queries',
      value: data.leads.filter((l) => l.status === 'New' || l.status === 'Contacted').length,
      trend: 'Needs follow-up',
      icon: MessageSquare,
    },
    { label: 'Active Portal Clients', value: data.clients.length, trend: '100% Verified', icon: FolderLock },
    {
      label: 'Upcoming Due Dates',
      value: data.dueDates.filter((d) => d.pinToTicker).length,
      trend: 'Pinned to ticker',
      icon: CalendarClock,
    },
    {
      label: 'Knowledge Articles',
      value: data.articles.filter((a) => a.status === 'Published').length,
      trend: `${data.regulatoryUpdates.length} circulars`,
      icon: FileText,
    },
    {
      label: 'Firm Profile Downloads',
      value: data.siteSettings.profileDownloadsCount,
      trend: '+12 this week',
      icon: Download,
    },
  ];

  // Aggregate inquiries by service with clean concise labels
  const labelMap = {
    'Audit & Assurance': 'Audit',
    'Virtual CFO & Startup Advisory': 'Virtual CFO',
    'Global (USA / UK / EU) Accounting': 'Global Desk',
    'GST & Indirect Taxation': 'GST',
    'Direct Taxation & International Tax': 'Direct Tax',
    'Accounting, Bookkeeping & Payroll': 'Accounting',
    'Corporate Law, ROC & Secretarial': 'ROC / Law',
    'Corporate Finance, Valuation & M&A': 'Valuation',
    'Risk Advisory & Corporate Governance': 'Risk',
  };
  const serviceCounts = {};
  data.leads.forEach((l) => {
    const short = labelMap[l.service] || l.service.split(' ')[0];
    serviceCounts[short] = (serviceCounts[short] || 0) + 1;
  });
  const serviceChartData = Object.entries(serviceCounts).map(([name, count]) => ({
    name,
    count,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold font-editorial">Executive Practice Dashboard</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time overview of leads, compliance calendar, client vault &amp; CMS activity.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/admin/compliance"
            className="px-3.5 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold hover:bg-[#132F56]"
          >
            + Add Due Date
          </Link>
          <Link
            to="/admin/leads"
            className="px-3.5 py-2 rounded-lg bg-[#C99A3B] text-[#061325] text-xs font-bold hover:bg-[#DDB55D]"
          >
            Open Leads CRM
          </Link>
        </div>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className={`rounded-2xl border p-5 shadow-2xs ${cardBg}`}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500">{k.label}</p>
                  <div className="text-3xl font-bold mt-1.5 font-editorial">{k.value}</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-[#C99A3B] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="text-[11px] font-semibold text-emerald-600 mt-3">{k.trend}</div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-7 rounded-2xl border p-5 ${cardBg}`}>
          <h3 className="text-sm font-bold mb-4 font-sans">Monthly Consultation Leads Trend</h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="leads"
                  stroke="#0B1F3A"
                  fill="#C99A3B"
                  fillOpacity={0.3}
                  strokeWidth={2.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`lg:col-span-5 rounded-2xl border p-5 ${cardBg}`}>
          <h3 className="text-sm font-bold mb-4 font-sans">Inquiries by Practice Area</h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={serviceChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" interval={0} tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#0B1F3A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Actionable Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-7 rounded-2xl border p-5 ${cardBg}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold font-sans">Recent Consultation Leads</h3>
            <Link
              to="/admin/leads"
              className="text-xs font-bold text-[#C99A3B] inline-flex items-center gap-1"
            >
              Manage All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-slate-200/60">
            {data.leads.slice(0, 5).map((l) => (
              <div key={l.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                <div>
                  <div className="font-bold">{l.name}</div>
                  <div className="text-slate-500">
                    {l.company} • {l.service}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#FBF4E4] text-[#0B1F3A] font-bold text-[11px] shrink-0">
                  {l.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className={`lg:col-span-5 rounded-2xl border p-5 ${cardBg}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold font-sans">Recent Audit Activity</h3>
            <Link to="/admin/settings" className="text-xs font-bold text-[#C99A3B]">
              Full Logs
            </Link>
          </div>
          <div className="space-y-3">
            {data.auditLogs.slice(0, 5).map((log) => (
              <div key={log.id} className="text-xs border-l-2 border-[#C99A3B] pl-3">
                <div className="font-bold">{log.action}</div>
                <div className="text-slate-500">{log.detail}</div>
                <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {log.timestamp} • {log.user}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
