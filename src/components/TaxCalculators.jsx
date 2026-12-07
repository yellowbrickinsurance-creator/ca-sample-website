import React, { useState } from 'react';
import { Calculator, Percent, Home, Landmark, Search } from 'lucide-react';

const formatINR = (num) =>
  '₹' +
  Math.round(num || 0)
    .toLocaleString('en-IN');

function calcOldRegimeTax(taxable) {
  let tax = 0;
  if (taxable > 1000000) tax += (taxable - 1000000) * 0.3;
  if (taxable > 500000) tax += (Math.min(taxable, 1000000) - 500000) * 0.2;
  if (taxable > 250000) tax += (Math.min(taxable, 500000) - 250000) * 0.05;
  if (taxable <= 500000) tax = 0; // Sec 87A rebate
  return tax * 1.04; // 4% Health & Education Cess
}

function calcNewRegimeTax(gross) {
  const stdDed = 75000;
  const taxable = Math.max(0, gross - stdDed);
  let tax = 0;
  const slabs = [
    [400000, 0],
    [800000, 0.05],
    [1200000, 0.1],
    [1600000, 0.15],
    [2000000, 0.2],
    [2400000, 0.25],
    [Infinity, 0.3],
  ];
  let prev = 0;
  for (const [limit, rate] of slabs) {
    if (taxable > prev) {
      tax += (Math.min(taxable, limit) - prev) * rate;
      prev = limit;
    }
  }
  if (taxable <= 1200000) tax = 0; // Rebate u/s 87A
  return tax * 1.04;
}

const TDS_RATES = [
  { section: '192', nature: 'Salary Payments', threshold: 'Basic Exemption Limit', rate: 'Slab Rate' },
  { section: '194A', nature: 'Interest other than Securities (Banks)', threshold: '₹40,000 / ₹50,000 (Sr. Citizen)', rate: '10%' },
  { section: '194C', nature: 'Payment to Contractors (Individual/HUF)', threshold: '₹30,000 single / ₹1,00,000 agg.', rate: '1%' },
  { section: '194C', nature: 'Payment to Contractors (Company/Firm)', threshold: '₹30,000 single / ₹1,00,000 agg.', rate: '2%' },
  { section: '194H', nature: 'Commission or Brokerage', threshold: '₹15,000', rate: '2%' },
  { section: '194I(a)', nature: 'Rent — Plant & Machinery', threshold: '₹2,40,000', rate: '2%' },
  { section: '194I(b)', nature: 'Rent — Land, Building or Furniture', threshold: '₹2,40,000', rate: '10%' },
  { section: '194J(a)', nature: 'Fees for Technical Services / Call Centre', threshold: '₹30,000', rate: '2%' },
  { section: '194J(b)', nature: 'Fees for Professional Services (CA/Lawyer)', threshold: '₹30,000', rate: '10%' },
  { section: '194Q', nature: 'Purchase of Goods (Buyer Turnover > ₹10 Cr)', threshold: '₹50,00,000', rate: '0.1%' },
];

export default function TaxCalculators({ compact = false }) {
  const [tab, setTab] = useState('incomeTax');

  // Income Tax State
  const [fy, setFy] = useState('FY 2026-27 (AY 2027-28)');
  const [income, setIncome] = useState(1800000);
  const [ded80C, setDed80C] = useState(150000);
  const [ded80D, setDed80D] = useState(25000);
  const [hraDed, setHraDed] = useState(180000);

  // GST State
  const [gstAmount, setGstAmount] = useState(100000);
  const [gstRate, setGstRate] = useState(18);
  const [gstMode, setGstMode] = useState('exclusive');

  // HRA State
  const [basicSalary, setBasicSalary] = useState(900000);
  const [hraReceived, setHraReceived] = useState(360000);
  const [rentPaid, setRentPaid] = useState(300000);
  const [isMetro, setIsMetro] = useState(true);

  // EMI State
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(9.2);
  const [tenureYears, setTenureYears] = useState(10);

  // TDS State
  const [tdsSearch, setTdsSearch] = useState('');

  // Income Tax Computation
  const oldTaxable = Math.max(0, income - 50000 - ded80C - ded80D - hraDed);
  const oldTax = calcOldRegimeTax(oldTaxable);
  const newTax = calcNewRegimeTax(income);
  const savings = Math.abs(oldTax - newTax);
  const betterRegime = newTax <= oldTax ? 'New Tax Regime' : 'Old Tax Regime';

  // GST Computation
  const gstBase =
    gstMode === 'exclusive' ? gstAmount : gstAmount / (1 + gstRate / 100);
  const gstTax =
    gstMode === 'exclusive' ? gstAmount * (gstRate / 100) : gstAmount - gstBase;
  const gstTotal = gstBase + gstTax;

  // HRA Computation
  const hra1 = hraReceived;
  const hra2 = Math.max(0, rentPaid - basicSalary * 0.1);
  const hra3 = basicSalary * (isMetro ? 0.5 : 0.4);
  const exemptHra = Math.min(hra1, hra2, hra3);
  const taxableHra = Math.max(0, hraReceived - exemptHra);

  // EMI Computation
  const monthlyRate = interestRate / 12 / 100;
  const months = tenureYears * 12;
  const emi =
    monthlyRate > 0
      ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1)
      : loanAmount / months;
  const totalPayable = emi * months;
  const totalInterest = totalPayable - loanAmount;

  const tabs = [
    { id: 'incomeTax', label: 'Income Tax (Old vs New)', icon: Calculator },
    { id: 'gst', label: 'GST Calculator', icon: Percent },
    { id: 'hra', label: 'HRA Exemption', icon: Home },
    ...(!compact
      ? [
          { id: 'emi', label: 'Business / Loan EMI', icon: Landmark },
          { id: 'tds', label: 'TDS Rate Finder', icon: Search },
        ]
      : []),
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Tabs */}
      <div className="bg-[#0B1F3A] px-4 pt-3 flex flex-wrap gap-1.5 border-b border-[#C99A3B]/40">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-t-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                active
                  ? 'bg-white text-[#0B1F3A]'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4 text-[#C99A3B]" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Body */}
      <div className="p-6">
        {tab === 'incomeTax' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-[#10233D] uppercase tracking-wider">
                  Applicable Financial Year
                </span>
                <select
                  value={fy}
                  onChange={(e) => setFy(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-[#10233D] bg-[#F5F1E8]"
                >
                  <option>FY 2026-27 (AY 2027-28)</option>
                  <option>FY 2025-26 (AY 2026-27)</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Annual Gross Income (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="50000"
                    value={income}
                    onChange={(e) => setIncome(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-[#0B1F3A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Sec 80C Investments (Max ₹1.5L)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="150000"
                    step="10000"
                    value={ded80C}
                    onChange={(e) => setDed80C(Math.min(150000, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-[#0B1F3A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Sec 80D Medical Insurance (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100000"
                    step="5000"
                    value={ded80D}
                    onChange={(e) => setDed80D(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-[#0B1F3A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    HRA / Home Loan Interest (Old Regime)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="10000"
                    value={hraDed}
                    onChange={(e) => setHraDed(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-[#0B1F3A]"
                  />
                </div>
              </div>
              <p className="text-[11px] text-slate-500">
                *Includes Standard Deduction (₹50,000 Old / ₹75,000 New), Section 87A rebate, and 4%
                Health &amp; Education Cess for resident individuals (indicative computation).
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#F5F7FA] rounded-xl p-5 border border-slate-200 space-y-3">
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-200">
                <span className="text-xs font-semibold text-slate-600">Old Regime Tax</span>
                <span className="text-base font-bold text-[#0B1F3A]">{formatINR(oldTax)}</span>
              </div>
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-200">
                <span className="text-xs font-semibold text-slate-600">New Regime Tax</span>
                <span className="text-base font-bold text-[#0B1F3A]">{formatINR(newTax)}</span>
              </div>
              <div className="bg-[#0B1F3A] text-white rounded-lg p-3.5 border border-[#C99A3B]/60">
                <div className="text-[11px] uppercase tracking-wider text-[#C99A3B] font-semibold">
                  Recommended Option
                </div>
                <div className="text-base font-bold mt-0.5">{betterRegime}</div>
                <div className="text-xs text-slate-300 mt-1">
                  Estimated Tax Savings:{' '}
                  <strong className="text-[#DDB55D]">{formatINR(savings)}</strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'gst' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Amount (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={gstAmount}
                    onChange={(e) => setGstAmount(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-[#0B1F3A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Calculation Mode
                  </label>
                  <select
                    value={gstMode}
                    onChange={(e) => setGstMode(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-[#0B1F3A] bg-white"
                  >
                    <option value="exclusive">GST Exclusive (Add GST)</option>
                    <option value="inclusive">GST Inclusive (Extract GST)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  GST Rate Slab
                </label>
                <div className="flex flex-wrap gap-2">
                  {[5, 12, 18, 28].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setGstRate(r)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold border transition cursor-pointer ${
                        gstRate === r
                          ? 'bg-[#0B1F3A] text-white border-[#C99A3B]'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {r}% GST
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F5F7FA] rounded-xl p-5 border border-slate-200 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Taxable Value</span>
                <span className="font-bold text-[#0B1F3A]">{formatINR(gstBase)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">CGST ({gstRate / 2}%)</span>
                <span className="font-semibold text-slate-800">{formatINR(gstTax / 2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">SGST ({gstRate / 2}%)</span>
                <span className="font-semibold text-slate-800">{formatINR(gstTax / 2)}</span>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-slate-300 text-base">
                <span className="font-bold text-[#0B1F3A]">Total Invoice Value</span>
                <span className="font-bold text-[#C99A3B]">{formatINR(gstTotal)}</span>
              </div>
            </div>
          </div>
        )}

        {tab === 'hra' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Annual Basic Salary + DA (₹)
                </label>
                <input
                  type="number"
                  value={basicSalary}
                  onChange={(e) => setBasicSalary(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Annual HRA Received (₹)
                </label>
                <input
                  type="number"
                  value={hraReceived}
                  onChange={(e) => setHraReceived(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Annual Rent Paid (₹)
                </label>
                <input
                  type="number"
                  value={rentPaid}
                  onChange={(e) => setRentPaid(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold"
                />
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-3 w-full cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isMetro}
                    onChange={(e) => setIsMetro(e.target.checked)}
                    className="accent-[#0B1F3A]"
                  />
                  Metro City (Delhi / Mumbai / Kolkata / Chennai)
                </label>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F5F7FA] rounded-xl p-5 border border-slate-200 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Exempt HRA u/s 10(13A)</span>
                <span className="font-bold text-emerald-700">{formatINR(exemptHra)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200">
                <span className="text-slate-600">Taxable HRA</span>
                <span className="font-bold text-[#0B1F3A]">{formatINR(taxableHra)}</span>
              </div>
            </div>
          </div>
        )}

        {tab === 'emi' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Loan Amount (₹)
                </label>
                <input
                  type="number"
                  step="100000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Interest Rate (% p.a.)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tenure (Years)
                </label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold"
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F5F7FA] rounded-xl p-5 border border-slate-200 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Monthly EMI</span>
                <span className="text-lg font-bold text-[#0B1F3A]">{formatINR(emi)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Total Interest Payable</span>
                <span className="font-semibold text-slate-800">{formatINR(totalInterest)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200">
                <span className="font-bold text-[#0B1F3A]">Total Repayment</span>
                <span className="font-bold text-[#C99A3B]">{formatINR(totalPayable)}</span>
              </div>
            </div>
          </div>
        )}

        {tab === 'tds' && (
          <div className="space-y-4">
            <input
              type="text"
              value={tdsSearch}
              onChange={(e) => setTdsSearch(e.target.value)}
              placeholder="Search TDS section or nature of payment (e.g. 194J, Rent, Contractor, Commission)..."
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B1F3A]"
            />
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-[#0B1F3A]">
                    <th className="py-2.5 px-3 font-bold">Section</th>
                    <th className="py-2.5 px-3 font-bold">Nature of Payment</th>
                    <th className="py-2.5 px-3 font-bold">Threshold Limit</th>
                    <th className="py-2.5 px-3 font-bold">TDS Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {TDS_RATES.filter(
                    (r) =>
                      r.section.toLowerCase().includes(tdsSearch.toLowerCase()) ||
                      r.nature.toLowerCase().includes(tdsSearch.toLowerCase())
                  ).map((r, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-bold text-[#0B1F3A]">{r.section}</td>
                      <td className="py-2.5 px-3 text-slate-700">{r.nature}</td>
                      <td className="py-2.5 px-3 text-slate-600">{r.threshold}</td>
                      <td className="py-2.5 px-3 font-bold text-[#C99A3B]">{r.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Statutory Assumptions & Educational Disclaimer */}
      <div className="bg-[#F5F1E8] border-t border-[#C4A66A]/30 px-6 py-3 text-[11px] text-slate-600 leading-relaxed">
        <strong className="text-[#10233D]">Educational Calculator Disclaimer ({fy}):</strong> Results
        are indicative estimates for resident individuals below 60 years based on standard statutory
        assumptions (excl. surcharge/special-rate capital gains). Verify applicable Finance Act
        provisions at{' '}
        <a
          href="https://www.incometax.gov.in/"
          target="_blank"
          rel="noreferrer"
          className="underline font-semibold text-[#10233D]"
        >
          incometax.gov.in
        </a>{' '}
        before filing.
      </div>
    </div>
  );
}
