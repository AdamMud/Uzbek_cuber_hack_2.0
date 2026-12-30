
'use client';

import { useMemo, useState } from 'react';
import PlatformShell from '@/components/layout/PlatformShell';
import {
  Search,
  Newspaper,
  Globe2,
  ShieldAlert,
  Clock3,
  ExternalLink,
  Bookmark,
  Filter,
  ChevronDown,
  Radio,
} from 'lucide-react';

const news = [
  {
    id: 'NEWS-001',
    category: 'THREAT INTELLIGENCE',
    title: 'Growing Phishing Activity Targets Financial Institutions',
    summary:
      'A sample intelligence report describing phishing campaigns targeting financial services and customer credentials.',
    region: 'Central Asia',
    source: 'CYBER SHIELD Intelligence',
    time: '20 minutes ago',
    severity: 'HIGH',
  },
  {
    id: 'NEWS-002',
    category: 'MALWARE',
    title: 'New Malware Distribution Patterns Under Observation',
    summary:
      'An illustrative report covering changes in malware distribution methods and suspicious infrastructure.',
    region: 'Eastern Europe',
    source: 'CYBER SHIELD Research',
    time: '1 hour ago',
    severity: 'CRITICAL',
  },
  {
    id: 'NEWS-003',
    category: 'VULNERABILITY',
    title: 'Security Advisory: Review Exposed Network Services',
    summary:
      'A sample security advisory recommending asset discovery, patch management and exposure reviews.',
    region: 'Global',
    source: 'Security Advisory Desk',
    time: '3 hours ago',
    severity: 'MEDIUM',
  },
  {
    id: 'NEWS-004',
    category: 'REGIONAL SECURITY',
    title: 'Regional Cybersecurity Cooperation and Information Sharing',
    summary:
      'An illustrative overview of regional cooperation, incident reporting and cybersecurity coordination.',
    region: 'Central Asia',
    source: 'Regional Intelligence Desk',
    time: '5 hours ago',
    severity: 'LOW',
  },
  {
    id: 'NEWS-005',
    category: 'DATA BREACH',
    title: 'Organizations Urged to Review Account Security Controls',
    summary:
      'A sample publication about credential protection, multi-factor authentication and access monitoring.',
    region: 'Asia Pacific',
    source: 'CYBER SHIELD Research',
    time: '8 hours ago',
    severity: 'HIGH',
  },
  {
    id: 'NEWS-006',
    category: 'THREAT INTELLIGENCE',
    title: 'Suspicious Network Infrastructure: Monitoring Recommendations',
    summary:
      'An illustrative intelligence note on infrastructure monitoring, DNS analysis and threat validation.',
    region: 'Global',
    source: 'CYBER SHIELD Intelligence',
    time: 'Yesterday',
    severity: 'MEDIUM',
  },
];

const categories = [
  'ALL',
  'THREAT INTELLIGENCE',
  'MALWARE',
  'VULNERABILITY',
  'REGIONAL SECURITY',
  'DATA BREACH',
];

const severityStyles = {
  CRITICAL: 'text-red-400 bg-red-400/10 border-red-400/20',
  HIGH: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  MEDIUM: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  LOW: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
};

export default function CyberNewsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');
  const [severity, setSeverity] = useState('ALL');
  const [saved, setSaved] = useState([]);

  const filteredNews = useMemo(() => {
    return news.filter((item) => {
      const matchesSearch =
        `${item.title} ${item.summary} ${item.region} ${item.source}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === 'ALL' || item.category === category;

      const matchesSeverity =
        severity === 'ALL' || item.severity === severity;

      return matchesSearch && matchesCategory && matchesSeverity;
    });
  }, [search, category, severity]);

  const toggleSaved = (id) => {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <PlatformShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
              <Newspaper size={14} />
              INTELLIGENCE / NEWS MONITORING
            </div>
            <h1 className="text-2xl font-semibold text-white md:text-3xl">
              Cyber News
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Cybersecurity developments, threat intelligence and regional security updates.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs text-amber-300">
            <Radio size={15} />
            DEMO CONTENT — NOT LIVE
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Total Publications', value: '06', icon: Newspaper },
            { label: 'Threat Intelligence', value: '02', icon: ShieldAlert },
            { label: 'Regions Covered', value: '05', icon: Globe2 },
            { label: 'Saved Publications', value: String(saved.length).padStart(2, '0'), icon: Bookmark },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-xl border border-white/10 bg-[#101b29] p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <Icon size={18} className="text-teal-400" />
                </div>
                <p className="mt-4 text-3xl font-semibold text-white">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#101b29] p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search news, regions or sources..."
                className="w-full rounded-lg border border-white/10 bg-[#0b1420] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-teal-400/40"
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-white/10 bg-[#0b1420] px-4 py-3 pr-9 text-sm text-slate-300 outline-none sm:w-44"
                >
                  <option value="ALL">All severity</option>
                  <option value="CRITICAL">Critical</option>
                  <option value="HIGH">High</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="LOW">Low</option>
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
              </div>

              <button
                onClick={() => {
                  setSearch('');
                  setSeverity('ALL');
                  setCategory('ALL');
                }}
                className="rounded-lg border border-white/10 px-4 py-3 text-sm text-slate-400 hover:bg-white/5"
              >
                Reset filters
              </button>
            </div>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-lg border px-3 py-2 text-[10px] transition ${
                  category === item
                    ? 'border-teal-400/30 bg-teal-400/10 text-teal-300'
                    : 'border-white/10 text-slate-500 hover:text-slate-300'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-white">Latest Publications</h2>
            <p className="mt-1 text-xs text-slate-500">
              {filteredNews.length} publications found
            </p>
          </div>
          <span className="hidden items-center gap-2 text-xs text-slate-500 sm:flex">
            <Filter size={14} />
            Filtered intelligence feed
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {filteredNews.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-white/10 bg-[#101b29] p-5 transition hover:border-teal-400/20"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[10px] font-medium tracking-wider text-teal-400">
                  {item.category}
                </span>
                <span className={`rounded border px-2 py-1 text-[10px] ${severityStyles[item.severity]}`}>
                  {item.severity}
                </span>
              </div>

              <h3 className="mt-4 text-base font-semibold leading-6 text-white">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                {item.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/5 pt-4 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Globe2 size={13} />
                  {item.region}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock3 size={13} />
                  {item.time}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">{item.source}</span>
                <button
                  onClick={() => toggleSaved(item.id)}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs transition ${
                    saved.includes(item.id)
                      ? 'border-teal-400/30 bg-teal-400/10 text-teal-300'
                      : 'border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <Bookmark size={14} />
                  {saved.includes(item.id) ? 'Saved' : 'Save'}
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="rounded-xl border border-white/10 bg-[#101b29] p-12 text-center">
            <Search size={28} className="mx-auto text-slate-600" />
            <p className="mt-4 font-medium text-white">No publications found</p>
            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
          </div>
        )}

        <p className="text-center text-[11px] text-slate-600">
          CYBER SHIELD CA · News and intelligence module · Demonstration environment
        </p>
      </div>
    </PlatformShell>
  );
}
