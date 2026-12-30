
'use client';

import { useMemo, useState } from 'react';
import PlatformShell from '@/components/layout/PlatformShell';
import {
  Globe2,
  MapPin,
  ShieldAlert,
  Activity,
  Search,
  TrendingUp,
  ChevronRight,
  Building2,
  Network,
  AlertTriangle,
} from 'lucide-react';

const countries = [
  { name: 'Kazakhstan', code: 'KZ', region: 'Central Asia', incidents: 48, risk: 'HIGH', trend: '+12%', capital: 'Astana' },
  { name: 'Uzbekistan', code: 'UZ', region: 'Central Asia', incidents: 37, risk: 'MEDIUM', trend: '+8%', capital: 'Tashkent' },
  { name: 'Tajikistan', code: 'TJ', region: 'Central Asia', incidents: 24, risk: 'MEDIUM', trend: '+5%', capital: 'Dushanbe' },
  { name: 'Kyrgyzstan', code: 'KG', region: 'Central Asia', incidents: 19, risk: 'LOW', trend: '-3%', capital: 'Bishkek' },
  { name: 'Turkmenistan', code: 'TM', region: 'Central Asia', incidents: 13, risk: 'LOW', trend: '+2%', capital: 'Ashgabat' },
  { name: 'Azerbaijan', code: 'AZ', region: 'Caucasus', incidents: 29, risk: 'HIGH', trend: '+9%', capital: 'Baku' },
];

const threatTypes = [
  { name: 'Phishing', value: 36 },
  { name: 'Malware', value: 25 },
  { name: 'Credential Attacks', value: 19 },
  { name: 'Network Intrusions', value: 12 },
  { name: 'Other', value: 8 },
];

const events = [
  { country: 'Kazakhstan', title: 'Financial sector phishing activity', type: 'Phishing', level: 'HIGH', time: '35 min ago' },
  { country: 'Tajikistan', title: 'Suspicious network traffic pattern', type: 'Network Activity', level: 'MEDIUM', time: '1 hour ago' },
  { country: 'Uzbekistan', title: 'Malware-related indicator reported', type: 'Malware', level: 'HIGH', time: '2 hours ago' },
  { country: 'Azerbaijan', title: 'Unusual authentication activity', type: 'Credential Attack', level: 'MEDIUM', time: '4 hours ago' },
];

const riskStyles = {
  HIGH: 'border-orange-400/20 bg-orange-400/10 text-orange-400',
  MEDIUM: 'border-yellow-400/20 bg-yellow-400/10 text-yellow-400',
  LOW: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-400',
  CRITICAL: 'border-red-400/20 bg-red-400/10 text-red-400',
};

export default function RegionalIntelligencePage() {
  const [search, setSearch] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [riskFilter, setRiskFilter] = useState('ALL');

  const filteredCountries = useMemo(() => {
    return countries.filter((country) => {
      const matchesSearch = country.name.toLowerCase().includes(search.toLowerCase());
      const matchesRisk = riskFilter === 'ALL' || country.risk === riskFilter;
      return matchesSearch && matchesRisk;
    });
  }, [search, riskFilter]);

  const totalIncidents = countries.reduce((sum, country) => sum + country.incidents, 0);

  return (
    <PlatformShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
              <Globe2 size={14} />
              INTELLIGENCE / REGIONAL MONITORING
            </div>
            <h1 className="text-2xl font-semibold text-white md:text-3xl">
              Regional Intelligence
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Regional cyber threat overview, country risk indicators and security activity.
            </p>
          </div>

          <span className="w-fit rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs text-amber-300">
            DEMO DATA — NOT VERIFIED
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Countries Monitored', value: '06', icon: Globe2 },
            { label: 'Illustrative Incidents', value: String(totalIncidents), icon: ShieldAlert },
            { label: 'High Risk Countries', value: '02', icon: AlertTriangle },
            { label: 'Regions Covered', value: '02', icon: Network },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-xl border border-white/10 bg-[#101b29] p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <Icon size={18} className="text-teal-400" />
                </div>
                <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <section className="rounded-xl border border-white/10 bg-[#101b29] p-5 xl:col-span-2">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-white">Country Intelligence Overview</h2>
                <p className="mt-1 text-xs text-slate-500">Select a country to inspect its profile</p>
              </div>
              <div className="relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search countries..."
                  className="w-full rounded-lg border border-white/10 bg-[#0b1420] py-2.5 pl-9 pr-3 text-sm text-white outline-none focus:border-teal-400/40 sm:w-52"
                />
              </div>
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
              {['ALL', 'HIGH', 'MEDIUM', 'LOW'].map((risk) => (
                <button
                  key={risk}
                  onClick={() => setRiskFilter(risk)}
                  className={`rounded-lg border px-3 py-2 text-[10px] ${
                    riskFilter === risk
                      ? 'border-teal-400/30 bg-teal-400/10 text-teal-300'
                      : 'border-white/10 text-slate-500'
                  }`}
                >
                  {risk}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              {filteredCountries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => setSelectedCountry(country)}
                  className={`flex w-full flex-col gap-3 rounded-lg border p-4 text-left transition sm:flex-row sm:items-center sm:justify-between ${
                    selectedCountry.code === country.code
                      ? 'border-teal-400/30 bg-teal-400/5'
                      : 'border-white/5 bg-[#0b1420] hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-xs font-semibold text-teal-300">
                      {country.code}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{country.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{country.region} · {country.capital}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="text-left sm:text-right">
                      <p className="text-lg font-semibold text-white">{country.incidents}</p>
                      <p className="text-[10px] text-slate-500">Sample incidents</p>
                    </div>
                    <span className={`rounded border px-2 py-1 text-[10px] ${riskStyles[country.risk]}`}>
                      {country.risk}
                    </span>
                    <span className="w-12 text-right text-xs text-slate-400">{country.trend}</span>
                    <ChevronRight size={15} className="text-slate-600" />
                  </div>
                </button>
              ))}
              {filteredCountries.length === 0 && (
                <p className="py-8 text-center text-sm text-slate-500">No countries found.</p>
              )}
            </div>
          </section>

          <section className="rounded-xl border border-white/10 bg-[#101b29] p-5">
            <div className="flex items-center gap-2">
              <Building2 size={17} className="text-teal-400" />
              <h2 className="font-semibold text-white">Country Profile</h2>
            </div>
            <div className="mt-5 rounded-lg border border-teal-400/20 bg-teal-400/5 p-4">
              <p className="text-xs text-slate-500">SELECTED COUNTRY</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{selectedCountry.name}</h3>
              <p className="mt-1 text-xs text-slate-400">{selectedCountry.region}</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-slate-500">Capital</p>
                  <p className="mt-1 text-sm text-white">{selectedCountry.capital}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Country Code</p>
                  <p className="mt-1 text-sm text-white">{selectedCountry.code}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Sample Incidents</p>
                  <p className="mt-1 text-xl font-semibold text-white">{selectedCountry.incidents}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Trend</p>
                  <p className="mt-1 text-sm text-white">{selectedCountry.trend}</p>
                </div>
              </div>
              <span className={`mt-5 inline-block rounded border px-2 py-1 text-[10px] ${riskStyles[selectedCountry.risk]}`}>
                {selectedCountry.risk} RISK
              </span>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              This profile uses illustrative indicators. It does not represent a verified assessment of this country.
            </p>
          </section>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <section className="rounded-xl border border-white/10 bg-[#101b29] p-5">
            <h2 className="font-semibold text-white">Threat Category Distribution</h2>
            <p className="mt-1 text-xs text-slate-500">Illustrative distribution, not measured data</p>
            <div className="mt-6 space-y-5">
              {threatTypes.map((threat) => (
                <div key={threat.name}>
                  <div className="mb-2 flex justify-between gap-3 text-sm">
                    <span className="text-slate-300">{threat.name}</span>
                    <span className="text-slate-400">{threat.value}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full rounded-full bg-teal-400" style={{ width: `${threat.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-white/10 bg-[#101b29] p-5">
            <div className="flex items-center gap-2">
              <Activity size={17} className="text-teal-400" />
              <h2 className="font-semibold text-white">Regional Intelligence Feed</h2>
            </div>
            <div className="mt-5 space-y-4">
              {events.map((event, index) => (
                <div key={index} className="flex gap-3 border-b border-white/5 pb-4 last:border-0 last:pb-0">
                  <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-teal-400" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-white">{event.title}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {event.country} · {event.type} · {event.time}
                    </p>
                    <span className={`mt-2 inline-block rounded border px-2 py-1 text-[10px] ${riskStyles[event.level]}`}>
                      {event.level}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <p className="text-center text-[11px] text-slate-600">
          CYBER SHIELD CA · Regional intelligence module · Demonstration environment
        </p>
      </div>
    </PlatformShell>
  );
}
