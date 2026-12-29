// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
//       <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
//         <Image
//           className="dark:invert"
//           src="https://nextjs.org/icons/next.svg"
//           alt="Next.js logo"
//           width={180}
//           height={38}
//           priority
//         />
//         <ol className="list-inside list-decimal text-sm text-center sm:text-left font-[family-name:var(--font-geist-mono)]">
//           <li className="mb-2">
//             Get started by editing{" "}
//             <code className="bg-black/[.05] dark:bg-white/[.06] px-1 py-0.5 rounded font-semibold">
//               src/app/page.js
//             </code>
//             .
//           </li>
//           <li>Save and see your changes instantly.</li>
//         </ol>

//         <div className="flex gap-4 items-center flex-col sm:flex-row">
//           <a
//             className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="https://nextjs.org/icons/vercel.svg"
//               alt="Vercel logomark"
//               width={20}
//               height={20}
//             />
//             Deploy now
//           </a>
//           <a
//             className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:min-w-44"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Read our docs
//           </a>
//         </div>
//       </main>
//       <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
//         <a
//           className="flex items-center gap-2 hover:underline hover:underline-offset-4"
//           href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <Image
//             aria-hidden
//             src="https://nextjs.org/icons/file.svg"
//             alt="File icon"
//             width={16}
//             height={16}
//           />
//           Learn
//         </a>
//         <a
//           className="flex items-center gap-2 hover:underline hover:underline-offset-4"
//           href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <Image
//             aria-hidden
//             src="https://nextjs.org/icons/window.svg"
//             alt="Window icon"
//             width={16}
//             height={16}
//           />
//           Examples
//         </a>
//         <a
//           className="flex items-center gap-2 hover:underline hover:underline-offset-4"
//           href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <Image
//             aria-hidden
//             src="https://nextjs.org/icons/globe.svg"
//             alt="Globe icon"
//             width={16}
//             height={16}
//           />
//           Go to nextjs.org →
//         </a>
//       </footer>
//     </div>
//   );
// }





import {
  Activity, Shield, LayoutDashboard, Search, FileText,
  Bell, ChartNoAxesCombined, Map, Newspaper, GraduationCap,
  Database, Settings, UserRound, ChevronDown, ArrowUpRight,
  AlertTriangle, Globe2, Radio, Clock3, ShieldCheck, Zap
} from 'lucide-react';

const navigation = [
  { title: 'Command Center', icon: LayoutDashboard, active: true },
  { title: 'Cyber Check', icon: Search },
  { title: 'Cyber Report', icon: FileText },
  { title: 'Cyber Alert', icon: Bell },
  { title: 'Cyber Analysis', icon: ChartNoAxesCombined },
  { title: 'Cyber Geomap', icon: Map },
  { title: 'Cyber News', icon: Newspaper },
  { title: 'Regional Intelligence', icon: Globe2 },
  { title: 'Cyber Academy', icon: GraduationCap },
  { title: 'Cyber Registry', icon: Database },
  { title: 'Administration', icon: Settings },
  { title: 'Settings', icon: Settings },
  { title: 'Profile', icon: UserRound },
];

const countries = [
  { name: 'Uzbekistan', code: 'UZ', risk: 'HIGH', value: 82, color: 'bg-rose-400' },
  { name: 'Kazakhstan', code: 'KZ', risk: 'MEDIUM', value: 64, color: 'bg-amber-400' },
  { name: 'Kyrgyzstan', code: 'KG', risk: 'MEDIUM', value: 57, color: 'bg-amber-400' },
  { name: 'Tajikistan', code: 'TJ', risk: 'LOW', value: 38, color: 'bg-emerald-400' },
  { name: 'Turkmenistan', code: 'TM', risk: 'LOW', value: 29, color: 'bg-emerald-400' },
];

const alerts = [
  { type: 'PHISHING', title: 'Suspicious banking messages detected', country: 'Uzbekistan', time: '12 min ago', level: 'HIGH' },
  { type: 'MALWARE', title: 'Potentially malicious APK activity', country: 'Kazakhstan', time: '38 min ago', level: 'HIGH' },
  { type: 'FRAUD', title: 'Investment scam campaign reported', country: 'Kyrgyzstan', time: '1 hour ago', level: 'MEDIUM' },
  { type: 'SOCIAL ENGINEERING', title: 'Suspicious impersonation attempts', country: 'Tajikistan', time: '2 hours ago', level: 'MEDIUM' },
];

function MetricCard({ label, value, change, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#101b29] p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400">{label}</span>
        <div className={`rounded-lg p-2 ${color}`}>
          <Icon size={18} />
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <span className="text-3xl font-bold tracking-tight text-slate-100">{value}</span>
        <span className="mb-1 text-[11px] text-slate-500">{change}</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#080e17] text-slate-200">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[250px] flex-col border-r border-white/[0.07] bg-[#0b1420] lg:flex">
        <div className="flex h-[76px] items-center gap-3 border-b border-white/[0.07] px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-400/10 text-teal-400">
            <ShieldCheck size={23} />
          </div>
          <div>
            <div className="text-[13px] font-extrabold tracking-[0.13em] text-white">CYBER SHIELD</div>
            <div className="mt-0.5 text-[9px] tracking-[0.3em] text-teal-400">CENTRAL ASIA</div>
          </div>
        </div>

        <div className="px-5 pb-2 pt-7 text-[9px] font-semibold tracking-[0.2em] text-slate-500">
          PLATFORM NAVIGATION
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3">
          {navigation.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.title}>
                {(index === 4 || index === 10) && (
                  <div className="mb-2 mt-6 px-3 text-[9px] font-semibold tracking-[0.18em] text-slate-600">
                    {index === 4 ? 'INTELLIGENCE' : 'SYSTEM'}
                  </div>
                )}
                {index === 0 && (
                  <div className="mb-2 px-3 text-[9px] font-semibold tracking-[0.18em] text-slate-600">
                    OPERATIONS
                  </div>
                )}
                <div className={`flex items-center gap-3 rounded-lg px-3 py-[10px] text-[11px] font-medium ${
                  item.active
                    ? 'border border-teal-400/15 bg-teal-400/[0.09] text-teal-300'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                }`}>
                  <Icon size={16} />
                  {item.title}
                  {item.active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-teal-400" />}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="m-4 rounded-xl border border-teal-400/10 bg-teal-400/[0.04] p-4">
          <div className="flex items-center gap-2 text-[10px] font-semibold text-teal-300">
            <Radio size={14} /> SYSTEM STATUS
          </div>
          <div className="mt-3 flex items-center gap-2 text-[10px] text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Interface operational
          </div>
          <div className="mt-2 text-[9px] text-slate-600">Demo environment · 2026</div>
        </div>
      </aside>

      <main className="lg:ml-[250px]">
        <header className="sticky top-0 z-10 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#0b1420]/95 px-5 backdrop-blur-xl md:px-8">
          <div>
            <div className="text-[10px] text-slate-500">Platform / Operations</div>
            <div className="mt-1 text-sm font-semibold text-slate-100">Command Center</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-[10px] text-slate-500 sm:flex">
              <Search size={14} /> Search platform...
              <span className="ml-4 rounded border border-white/10 px-1.5 py-0.5">⌘ K</span>
            </div>
            <button className="relative rounded-lg border border-white/[0.08] p-2.5 text-slate-400">
              <Bell size={17} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-400" />
            </button>
            <div className="flex items-center gap-2 border-l border-white/10 pl-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-400/10 text-xs font-bold text-teal-300">A</div>
              <div className="hidden sm:block">
                <div className="text-[10px] font-semibold text-slate-200">Administrator</div>
                <div className="text-[9px] text-slate-500">Platform access</div>
              </div>
              <ChevronDown size={13} className="text-slate-500" />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-7 p-5 md:p-8">
          <section className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-2 flex items-center gap-2 text-[9px] font-semibold tracking-[0.2em] text-teal-400">
                <Activity size={13} /> CENTRAL ASIA INTELLIGENCE
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-white md:text-[28px]">Regional Command Center</h1>
              <p className="mt-2 text-xs text-slate-500">Cybersecurity overview across five Central Asian countries.</p>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#101b29] px-3 py-2 text-[10px] text-slate-400">
              <Clock3 size={13} /> Demo data · December 2026
            </div>
          </section>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard label="Monitored countries" value="05" change="Central Asia" icon={Globe2} color="bg-blue-400/10 text-blue-400" />
            <MetricCard label="Sample threat alerts" value="128" change="Demo statistic" icon={AlertTriangle} color="bg-rose-400/10 text-rose-400" />
            <MetricCard label="Analysis categories" value="08" change="Threat categories" icon={ChartNoAxesCombined} color="bg-violet-400/10 text-violet-400" />
            <MetricCard label="Platform modules" value="13" change="Application modules" icon={Zap} color="bg-teal-400/10 text-teal-400" />
          </section>

          <section className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
            <div className="rounded-xl border border-white/[0.08] bg-[#101b29] p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-slate-100">Regional Risk Overview</div>
                  <div className="mt-1 text-[10px] text-slate-500">Illustrative risk indicators by country</div>
                </div>
                <span className="rounded-md border border-white/[0.08] px-2.5 py-1.5 text-[9px] text-slate-400">5 COUNTRIES</span>
              </div>
              <div className="mt-7 space-y-6">
                {countries.map((country) => (
                  <div key={country.code}>
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-9 items-center justify-center rounded bg-white/[0.04] font-mono text-[10px] text-slate-400">{country.code}</span>
                        <span className="text-xs font-medium text-slate-200">{country.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`text-[9px] font-semibold ${country.risk === 'HIGH' ? 'text-rose-400' : country.risk === 'MEDIUM' ? 'text-amber-400' : 'text-emerald-400'}`}>{country.risk}</span>
                        <span className="w-7 text-right font-mono text-[10px] text-slate-400">{country.value}</span>
                      </div>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className={`h-full rounded-full ${country.color}`} style={{ width: `${country.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-4 border-t border-white/[0.07] pt-4 text-[9px] text-slate-500">
                <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-rose-400" /> High risk</span>
                <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-amber-400" /> Medium risk</span>
                <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-emerald-400" /> Low risk</span>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#101b29] p-5 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-slate-100">Intelligence Snapshot</div>
                  <div className="mt-1 text-[10px] text-slate-500">Platform information</div>
                </div>
                <Activity size={17} className="text-teal-400" />
              </div>
              <div className="mt-6 rounded-lg border border-teal-400/10 bg-teal-400/[0.04] p-4">
                <div className="flex items-center gap-2 text-[10px] font-semibold text-teal-300">
                  <ShieldCheck size={15} /> PLATFORM OVERVIEW
                </div>
                <p className="mt-3 text-[11px] leading-6 text-slate-400">
                  CYBER SHIELD CA is designed to organize cybersecurity intelligence, incident reporting and regional threat awareness across Central Asia.
                </p>
              </div>
              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Geographic coverage</span>
                  <span className="font-semibold text-slate-200">5 countries</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Available modules</span>
                  <span className="font-semibold text-slate-200">13 modules</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Interface languages</span>
                  <span className="font-semibold text-slate-200">4 languages</span>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-2 border-t border-white/[0.07] pt-4 text-[9px] text-amber-300/80">
                <AlertTriangle size={13} /> Statistics are illustrative demo data.
              </div>
            </div>
          </section>

          <section className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#101b29]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-5 md:px-6">
              <div>
                <div className="text-sm font-semibold text-slate-100">Recent Threat Alerts</div>
                <div className="mt-1 text-[10px] text-slate-500">Illustrative incident records for interface preview</div>
              </div>
              <button className="flex items-center gap-2 text-[10px] font-semibold text-teal-400">
                View all alerts <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="divide-y divide-white/[0.06]">
              {alerts.map((alert) => (
                <div key={alert.title} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition hover:bg-white/[0.02] md:px-6">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-400/10 text-rose-400">
                      <AlertTriangle size={16} />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-semibold text-slate-200">{alert.title}</div>
                      <div className="mt-1 text-[9px] text-slate-500">{alert.type} <span className="mx-1.5">·</span> {alert.country}</div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <span className={`rounded px-2 py-1 text-[8px] font-bold ${alert.level === 'HIGH' ? 'bg-rose-400/10 text-rose-400' : 'bg-amber-400/10 text-amber-400'}`}>{alert.level}</span>
                    <span className="w-[75px] text-right text-[9px] text-slate-500">{alert.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <footer className="flex flex-wrap justify-between gap-2 border-t border-white/[0.07] py-5 text-[9px] text-slate-600">
            <span>CYBER SHIELD CA · Central Asian Cybersecurity Intelligence Platform</span>
            <span>Prototype interface · Demo data only</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
