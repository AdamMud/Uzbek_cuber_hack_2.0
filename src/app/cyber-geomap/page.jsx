'use client';

import { useState } from 'react';
import PlatformShell from '@/components/layout/PlatformShell';
import {
  Globe2,
  MapPin,
  Activity,
  ShieldAlert,
  Search,
  Filter,
  ChevronDown,
  Crosshair,
} from 'lucide-react';

const regions = [
  { name: 'Central Asia', incidents: 128, level: 'HIGH', x: 57, y: 43 },
  { name: 'Eastern Europe', incidents: 96, level: 'CRITICAL', x: 53, y: 28 },
  { name: 'East Asia', incidents: 84, level: 'MEDIUM', x: 76, y: 38 },
  { name: 'Middle East', incidents: 72, level: 'HIGH', x: 59, y: 52 },
  { name: 'North America', incidents: 65, level: 'MEDIUM', x: 23, y: 35 },
  { name: 'Western Europe', incidents: 54, level: 'LOW', x: 48, y: 30 },
];

const incidents = [
  { id: 'GEO-001', region: 'Central Asia', threat: 'Phishing Campaign', level: 'HIGH', time: '12 min ago' },
  { id: 'GEO-002', region: 'Eastern Europe', threat: 'Malware Distribution', level: 'CRITICAL', time: '28 min ago' },
  { id: 'GEO-003', region: 'East Asia', threat: 'Suspicious Network Activity', level: 'MEDIUM', time: '46 min ago' },
  { id: 'GEO-004', region: 'Middle East', threat: 'Credential Attack', level: 'HIGH', time: '1 hour ago' },
];

const levelStyles = {
  CRITICAL: 'text-red-400 bg-red-400/10 border-red-400/20',
  HIGH: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  MEDIUM: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  LOW: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
};

export default function CyberGeomapPage() {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [filter, setFilter] = useState('ALL');

  const filteredIncidents =
    filter === 'ALL'
      ? incidents
      : incidents.filter((incident) => incident.level === filter);

  return (
    <PlatformShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
              <Globe2 size={14} />
              INTELLIGENCE / GEOGRAPHIC MONITORING
            </div>
            <h1 className="text-2xl font-semibold text-white md:text-3xl">
              Cyber Geomap
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Geographic overview of cyber threat activity across monitored regions.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs text-amber-300">
            <Activity size={15} />
            DEMO DATA — NOT LIVE
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Monitored Regions', value: '06', icon: Globe2 },
            { label: 'Reported Incidents', value: '499', icon: ShieldAlert },
            { label: 'High Risk Regions', value: '03', icon: Crosshair },
            { label: 'Active Threat Levels', value: '04', icon: Activity },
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
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#101b29] xl:col-span-2">
            <div className="flex flex-col gap-3 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-white">Global Threat Map</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Select a marker to inspect regional activity
                </p>
              </div>
              <button className="flex items-center gap-2 self-start rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300">
                <Filter size={14} />
                Map Layers
                <ChevronDown size={14} />
              </button>
            </div>

            <div className="relative min-h-[360px] overflow-hidden bg-[#0b1420] p-4 sm:min-h-[460px]">
              <div
                className="absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(148,163,184,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.25) 1px, transparent 1px)',
                  backgroundSize: '35px 35px',
                }}
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <Globe2
                  size="min(75vw, 430px)"
                  strokeWidth={0.45}
                  className="text-slate-600 opacity-40"
                />
              </div>

              <div className="absolute left-4 top-4 rounded-lg border border-white/10 bg-[#101b29]/90 px-3 py-2 text-xs text-slate-400">
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-teal-400" />
                Geographic intelligence view
              </div>

              {regions.map((region) => (
                <button
                  key={region.name}
                  onClick={() => setSelectedRegion(region)}
                  style={{ left: `${region.x}%`, top: `${region.y}%` }}
                  className="absolute z-10 -translate-x-1/2 -translate-y-1/2 group"
                  title={region.name}
                >
                  <span
                    className={`absolute inset-0 animate-ping rounded-full opacity-30 ${
                      region.level === 'CRITICAL'
                        ? 'bg-red-500'
                        : region.level === 'HIGH'
                        ? 'bg-orange-400'
                        : 'bg-teal-400'
                    }`}
                  />
                  <span
                    className={`relative block h-3 w-3 rounded-full border-2 border-white shadow-lg ${
                      region.level === 'CRITICAL'
                        ? 'bg-red-500'
                        : region.level === 'HIGH'
                        ? 'bg-orange-400'
                        : region.level === 'MEDIUM'
                        ? 'bg-yellow-400'
                        : 'bg-teal-400'
                    }`}
                  />
                  <span className="absolute left-4 top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded bg-[#101b29] px-2 py-1 text-[10px] text-white group-hover:block">
                    {region.name}
                  </span>
                </button>
              ))}

              {selectedRegion && (
                <div className="absolute bottom-4 left-4 right-4 z-20 rounded-lg border border-teal-400/20 bg-[#101b29] p-4 shadow-xl sm:left-auto sm:w-64">
                  <button
                    onClick={() => setSelectedRegion(null)}
                    className="float-right text-slate-500 hover:text-white"
                  >
                    ×
                  </button>
                  <p className="text-xs text-slate-500">SELECTED REGION</p>
                  <h3 className="mt-1 font-semibold text-white">{selectedRegion.name}</h3>
                  <p className="mt-3 text-2xl font-semibold text-teal-400">
                    {selectedRegion.incidents}
                  </p>
                  <p className="text-xs text-slate-400">Illustrative incidents</p>
                  <span className={`mt-3 inline-block rounded border px-2 py-1 text-[10px] ${levelStyles[selectedRegion.level]}`}>
                    {selectedRegion.level} RISK
                  </span>
                </div>
              )}

              <div className="absolute bottom-4 right-4 hidden rounded-lg border border-white/10 bg-[#101b29]/90 p-3 sm:block">
                <p className="mb-2 text-[10px] text-slate-500">THREAT LEVEL</p>
                {['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((level) => (
                  <div key={level} className="mb-1 flex items-center gap-2 text-[10px] text-slate-400">
                    <span className={`h-2 w-2 rounded-full ${level === 'CRITICAL' ? 'bg-red-500' : level === 'HIGH' ? 'bg-orange-400' : level === 'MEDIUM' ? 'bg-yellow-400' : 'bg-emerald-400'}`} />
                    {level}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#101b29] p-5">
            <h2 className="font-semibold text-white">Regional Overview</h2>
            <p className="mt-1 text-xs text-slate-500">Illustrative regional indicators</p>

            <div className="mt-5 space-y-4">
              {regions.map((region) => (
                <button
                  key={region.name}
                  onClick={() => setSelectedRegion(region)}
                  className="w-full text-left"
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-sm text-slate-300">{region.name}</span>
                    <span className="text-sm font-medium text-white">{region.incidents}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full ${region.level === 'CRITICAL' ? 'bg-red-500' : region.level === 'HIGH' ? 'bg-orange-400' : region.level === 'MEDIUM' ? 'bg-yellow-400' : 'bg-teal-400'}`}
                      style={{ width: `${(region.incidents / 128) * 100}%` }}
                    />
                  </div>
                  <p className="mt-1 text-right text-[10px] text-slate-500">{region.level} RISK</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#101b29]">
          <div className="flex flex-col gap-3 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-white">Geographic Incident Feed</h2>
              <p className="mt-1 text-xs text-slate-500">Sample records for interface demonstration</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM'].map((level) => (
                <button
                  key={level}
                  onClick={() => setFilter(level)}
                  className={`rounded-lg px-3 py-2 text-[10px] ${
                    filter === level
                      ? 'bg-teal-400/10 text-teal-300 border border-teal-400/20'
                      : 'border border-white/10 text-slate-400'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-white/5">
            {filteredIncidents.map((incident) => (
              <div key={incident.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-slate-800 p-2 text-teal-400">
                    <MapPin size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{incident.threat}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {incident.id} · {incident.region} · {incident.time}
                    </p>
                  </div>
                </div>
                <span className={`w-fit rounded border px-2 py-1 text-[10px] ${levelStyles[incident.level]}`}>
                  {incident.level}
                </span>
              </div>
            ))}
            {filteredIncidents.length === 0 && (
              <p className="p-6 text-center text-sm text-slate-500">No incidents in this category.</p>
            )}
          </div>
        </div>

        <p className="text-center text-[11px] text-slate-600">
          CYBER SHIELD CA · Geographic intelligence module · Demonstration environment
        </p>
      </div>
    </PlatformShell>
  );
}