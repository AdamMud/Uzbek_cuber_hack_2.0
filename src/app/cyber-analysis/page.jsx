
import {
  ChartNoAxesCombined,
  TrendingUp,
  ShieldAlert,
  Globe2,
  Activity,
  BarChart3,
  PieChart,
  ArrowUpRight,
  Info,
  Target,
  Layers3,
} from 'lucide-react';

import PlatformShell from '@/components/layout/PlatformShell';

const threatCategories = [
  { name: 'Phishing', value: 34, color: 'bg-teal-400' },
  { name: 'Investment Scam', value: 25, color: 'bg-cyan-400' },
  { name: 'Malicious APK', value: 18, color: 'bg-blue-400' },
  { name: 'Account Takeover', value: 13, color: 'bg-indigo-400' },
  { name: 'Deepfake / Voice Clone', value: 10, color: 'bg-violet-400' },
];

const countries = [
  { name: 'Uzbekistan', value: 38 },
  { name: 'Kazakhstan', value: 29 },
  { name: 'Tajikistan', value: 16 },
  { name: 'Kyrgyzstan', value: 11 },
  { name: 'Turkmenistan', value: 6 },
];

const monthlyData = [
  { month: 'Jan', value: 24 },
  { month: 'Feb', value: 38 },
  { month: 'Mar', value: 30 },
  { month: 'Apr', value: 52 },
  { month: 'May', value: 43 },
  { month: 'Jun', value: 65 },
  { month: 'Jul', value: 49 },
  { month: 'Aug', value: 76 },
  { month: 'Sep', value: 59 },
  { month: 'Oct', value: 85 },
  { month: 'Nov', value: 68 },
  { month: 'Dec', value: 92 },
];

function MetricCard({ icon: Icon, label, value, note }) {
  return (
    <div className="min-w-0 rounded-xl border border-white/[0.07] bg-[#101b29] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-medium tracking-wide text-slate-500">
          {label}
        </span>
        <Icon className="h-4 w-4 shrink-0 text-teal-400" />
      </div>
      <div className="mt-3 text-2xl font-semibold text-white">{value}</div>
      <p className="mt-1 text-[10px] text-slate-500">{note}</p>
    </div>
  );
}

export default function CyberAnalysisPage() {
  return (
    <PlatformShell
      activePath="/cyber-analysis"
      title="Cyber Analysis"
      section="INTELLIGENCE / ANALYTICS"
    >
      <div className="mx-auto max-w-[1400px] space-y-6">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
              <span className="text-[10px] font-semibold tracking-[0.2em] text-teal-400">
                THREAT INTELLIGENCE
              </span>
            </div>
            <h2 className="text-2xl font-semibold text-white">
              Cyber Analysis
            </h2>
            <p className="mt-2 max-w-xl text-[13px] leading-6 text-slate-400">
              Analyze cybersecurity trends, regional threat distribution
              and incident patterns across Central Asia.
            </p>
          </div>

          <span className="flex w-fit items-center gap-2 rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-3 py-2 text-[10px] text-amber-300">
            <Activity className="h-3.5 w-3.5" />
            Demo analytics
          </span>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <MetricCard
            icon={ShieldAlert}
            label="TOTAL INCIDENTS"
            value="1,284"
            note="Illustrative dataset"
          />
          <MetricCard
            icon={TrendingUp}
            label="HIGH RISK CASES"
            value="186"
            note="Illustrative dataset"
          />
          <MetricCard
            icon={Globe2}
            label="COUNTRIES"
            value="05"
            note="Central Asian coverage"
          />
          <MetricCard
            icon={Target}
            label="THREAT CATEGORIES"
            value="08"
            note="Configured categories"
          />
        </div>

        {/* Main charts */}
        <div className="grid min-w-0 gap-5 xl:grid-cols-2">

          {/* Monthly activity */}
          <div className="min-w-0 rounded-xl border border-white/[0.07] bg-[#101b29] p-5 sm:p-6">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-teal-400" />
                  <h3 className="text-[13px] font-semibold text-white">
                    Incident Activity
                  </h3>
                </div>
                <p className="mt-1 text-[10px] text-slate-500">
                  Illustrative monthly distribution
                </p>
              </div>
              <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[9px] text-slate-500">
                JAN — DEC
              </span>
            </div>

            <div className="flex h-[210px] min-w-0 items-end gap-1.5 border-b border-l border-white/[0.07] px-2 pb-0 sm:gap-3 sm:px-3">
              {monthlyData.map((item) => (
                <div
                  key={item.month}
                  className="flex h-full min-w-0 flex-1 flex-col justify-end"
                >
                  <div className="flex h-full items-end">
                    <div
                      className="w-full rounded-t-sm bg-teal-400/70 transition-colors hover:bg-teal-300"
                      style={{ height: `${item.value}%` }}
                      title={`${item.month}: illustrative value ${item.value}`}
                    />
                  </div>
                  <span className="mt-2 -mb-5 text-center text-[8px] text-slate-500 sm:text-[9px]">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex items-center gap-2">
              <span className="h-2 w-2 rounded-sm bg-teal-400" />
              <span className="text-[10px] text-slate-500">
                Illustrative incident activity index
              </span>
            </div>
          </div>

          {/* Category distribution */}
          <div className="min-w-0 rounded-xl border border-white/[0.07] bg-[#101b29] p-5 sm:p-6">
            <div className="mb-6">
              <div className="flex items-center gap-2">
                <PieChart className="h-4 w-4 text-teal-400" />
                <h3 className="text-[13px] font-semibold text-white">
                  Threat Distribution
                </h3>
              </div>
              <p className="mt-1 text-[10px] text-slate-500">
                Example breakdown by threat category
              </p>
            </div>

            <div className="space-y-5">
              {threatCategories.map((item) => (
                <div key={item.name}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-[10px] text-slate-400">
                      {item.name}
                    </span>
                    <span className="text-[10px] font-semibold tabular-nums text-slate-300">
                      {item.value}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#080e17]">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 border-t border-white/[0.06] pt-4 text-[9px] text-slate-600">
              Percentages are illustrative and do not represent verified incidents.
            </p>
          </div>
        </div>

        {/* Regional and intelligence panels */}
        <div className="grid min-w-0 gap-5 lg:grid-cols-2">

          <div className="min-w-0 rounded-xl border border-white/[0.07] bg-[#101b29] p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-teal-400" />
              <h3 className="text-[13px] font-semibold text-white">
                Regional Distribution
              </h3>
            </div>

            <div className="space-y-5">
              {countries.map((country, index) => (
                <div key={country.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] text-slate-600">
                        0{index + 1}
                      </span>
                      <span className="text-[11px] text-slate-300">
                        {country.name}
                      </span>
                    </div>
                    <span className="text-[10px] tabular-nums text-slate-400">
                      {country.value}%
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#080e17]">
                    <div
                      className="h-full rounded-full bg-teal-400/70"
                      style={{ width: `${country.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 rounded-xl border border-white/[0.07] bg-[#101b29] p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <Layers3 className="h-4 w-4 text-teal-400" />
              <h3 className="text-[13px] font-semibold text-white">
                Analytical Insights
              </h3>
            </div>

            <div className="space-y-3">
              {[
                {
                  title: 'Phishing Activity',
                  description: 'Phishing is included as a major category in the illustrative dataset.',
                  tag: 'CATEGORY',
                },
                {
                  title: 'Regional Monitoring',
                  description: 'The platform structure covers all five Central Asian countries.',
                  tag: 'REGIONAL',
                },
                {
                  title: 'Threat Classification',
                  description: 'Incidents can be grouped by category, channel and severity.',
                  tag: 'ANALYTICS',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-white/[0.05] bg-[#080e17]/60 p-4"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-[11px] font-semibold text-slate-200">
                      {item.title}
                    </h4>
                    <span className="text-[8px] tracking-wider text-teal-400">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-[10px] leading-5 text-slate-500">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notice */}
        <div className="flex items-start gap-3 rounded-xl border border-amber-400/10 bg-amber-400/[0.035] p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <div>
            <h4 className="text-[11px] font-semibold text-amber-300">
              Analytics data notice
            </h4>
            <p className="mt-1 text-[10px] leading-5 text-slate-400">
              All charts, percentages and numerical indicators on this page
              are demonstration values. Production analytics will be
              calculated from verified platform reports and database records.
            </p>
          </div>
        </div>

      </div>
    </PlatformShell>
  );
}
