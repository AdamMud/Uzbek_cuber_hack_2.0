
import {
  Search,
  Globe2,
  ShieldCheck,
  Link2,
  Clock3,
  ArrowUpRight,
  Info,
  ScanSearch,
  ShieldAlert,
  Activity,
} from 'lucide-react';

import PlatformShell from '@/components/layout/PlatformShell';

const recentChecks = [
  {
    target: 'example.com',
    type: 'Domain',
    status: 'Demo record',
    date: 'Sample',
    icon: Globe2,
  },
  {
    target: 'https://example.org/login',
    type: 'URL',
    status: 'Demo record',
    date: 'Sample',
    icon: Link2,
  },
  {
    target: 'sample-mail.net',
    type: 'Domain',
    status: 'Demo record',
    date: 'Sample',
    icon: Globe2,
  },
];

export default function CyberCheckPage() {
  return (
    <PlatformShell
      activePath="/cyber-check"
      title="Cyber Check"
      section="THREAT DETECTION / ANALYSIS"
    >
      <div className="mx-auto max-w-[1400px] space-y-6">

        {/* Page heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
              <span className="text-[10px] font-semibold tracking-[0.2em] text-teal-400">
                SECURITY OPERATIONS
              </span>
            </div>

            <h2 className="text-2xl font-semibold tracking-tight text-white">
              Cyber Check
            </h2>

            <p className="mt-2 max-w-xl text-[13px] leading-6 text-slate-400">
              Analyze suspicious URLs, domains and digital indicators
              to identify potential cybersecurity threats.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-3 py-2">
            <Activity className="h-3.5 w-3.5 text-amber-400" />
            <span className="text-[10px] font-medium text-amber-300">
              Analysis engine not connected
            </span>
          </div>
        </div>

        {/* Main scanner */}
        <div className="rounded-xl border border-white/[0.07] bg-[#101b29] p-5 sm:p-7">
          <div className="mb-6 flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-teal-400/15 bg-teal-400/[0.08]">
              <ScanSearch className="h-5 w-5 text-teal-400" />
            </div>

            <div>
              <h3 className="text-[15px] font-semibold text-white">
                Indicator Analysis
              </h3>
              <p className="mt-1 text-[11px] text-slate-500">
                Submit a digital indicator for security analysis.
              </p>
            </div>
          </div>

          <div className="mb-3 text-[11px] font-medium text-slate-300">
            Target URL or Domain
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex min-h-[48px] flex-1 items-center gap-3 rounded-lg border border-white/[0.08] bg-[#080e17] px-4">
              <Globe2 className="h-4 w-4 shrink-0 text-slate-500" />
              <input
                type="text"
                disabled
                placeholder="Enter URL or domain (e.g. example.com)"
                className="w-full bg-transparent text-[12px] text-slate-300 outline-none placeholder:text-slate-600 disabled:cursor-not-allowed"
              />
            </div>

            <button
              type="button"
              disabled
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-teal-400/20 bg-teal-400/10 px-6 text-[12px] font-semibold text-teal-300 opacity-50"
            >
              <Search className="h-4 w-4" />
              Start Analysis
            </button>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-400/10 bg-amber-400/[0.04] p-3">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
            <p className="text-[10px] leading-5 text-slate-400">
              The scanning service will be activated during backend integration.
              This interface does not currently perform real security checks.
            </p>
          </div>

          <div className="mt-6 grid gap-3 border-t border-white/[0.06] pt-5 sm:grid-cols-3">
            <div>
              <div className="mb-1 text-[10px] text-slate-500">SUPPORTED INDICATORS</div>
              <div className="text-[12px] font-medium text-slate-300">URLs · Domains · IP addresses</div>
            </div>
            <div>
              <div className="mb-1 text-[10px] text-slate-500">ANALYSIS MODE</div>
              <div className="text-[12px] font-medium text-slate-300">Threat intelligence</div>
            </div>
            <div>
              <div className="mb-1 text-[10px] text-slate-500">SERVICE STATUS</div>
              <div className="flex items-center gap-2 text-[12px] font-medium text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                Not connected
              </div>
            </div>
          </div>
        </div>

        {/* Analysis capabilities */}
        <div>
          <div className="mb-4">
            <h3 className="text-[14px] font-semibold text-white">
              Analysis Capabilities
            </h3>
            <p className="mt-1 text-[11px] text-slate-500">
              Security checks planned for the analysis engine.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: 'Reputation Check',
                description: 'Check indicator reputation against threat intelligence sources.',
              },
              {
                icon: Globe2,
                title: 'Domain Intelligence',
                description: 'Review domain information and registration indicators.',
              },
              {
                icon: ShieldAlert,
                title: 'Threat Detection',
                description: 'Identify suspicious patterns and known malicious indicators.',
              },
              {
                icon: Activity,
                title: 'Risk Assessment',
                description: 'Generate a risk assessment based on available evidence.',
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/[0.06] bg-[#101b29] p-5"
                >
                  <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-teal-400/[0.08]">
                    <Icon className="h-4 w-4 text-teal-400" />
                  </div>
                  <h4 className="text-[12px] font-semibold text-slate-200">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-[11px] leading-5 text-slate-500">
                    {item.description}
                  </p>
                  <div className="mt-4 text-[9px] font-medium tracking-wider text-slate-600">
                    PLANNED
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent checks */}
        <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#101b29]">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
            <div>
              <h3 className="text-[13px] font-semibold text-white">
                Recent Checks
              </h3>
              <p className="mt-1 text-[10px] text-slate-500">
                Illustrative interface records — not real scan results
              </p>
            </div>

            <button
              type="button"
              disabled
              className="flex items-center gap-1 text-[10px] text-slate-500"
            >
              View all <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          <div className="divide-y divide-white/[0.05]">
            {recentChecks.map((check) => {
              const Icon = check.icon;

              return (
                <div
                  key={check.target}
                  className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#080e17]">
                      <Icon className="h-4 w-4 text-slate-400" />
                    </div>

                    <div>
                      <div className="text-[12px] font-medium text-slate-300">
                        {check.target}
                      </div>
                      <div className="mt-1 text-[10px] text-slate-500">
                        {check.type}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-5 sm:justify-end">
                    <span className="text-[10px] text-slate-500">
                      {check.date}
                    </span>
                    <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[9px] text-slate-400">
                      {check.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer note */}
        <div className="flex items-center gap-2 pb-2 text-[10px] text-slate-600">
          <Clock3 className="h-3.5 w-3.5" />
          Cyber Check module · Interface preview
        </div>
      </div>
    </PlatformShell>
  );
}
