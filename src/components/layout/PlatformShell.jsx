
// import Link from 'next/link';
// import {
//   Activity,
//   Shield,
//   LayoutDashboard,
//   Search,
//   FileText,
//   Bell,
//   ChartNoAxesCombined,
//   Map,
//   Newspaper,
//   GraduationCap,
//   Database,
//   Settings,
//   UserRound,
//   ChevronDown,
//   ArrowUpRight,
//   Radio,
// } from 'lucide-react';

// const navigation = [
//   {
//     section: 'OPERATIONS',
//     items: [
//       { name: 'Command Center', path: '/dashboard', icon: LayoutDashboard },
//       { name: 'Cyber Check', path: '/cyber-check', icon: Search },
//       { name: 'Cyber Report', path: '/cyber-report', icon: FileText },
//       { name: 'Cyber Alert', path: '/cyber-alert', icon: Bell },
//     ],
//   },
//   {
//     section: 'INTELLIGENCE',
//     items: [
//       { name: 'Cyber Analysis', path: '/cyber-analysis', icon: ChartNoAxesCombined },
//       { name: 'Cyber Geomap', path: '/cyber-geomap', icon: Map },
//       { name: 'Cyber News', path: '/cyber-news', icon: Newspaper },
//       { name: 'Regional Intelligence', path: '/regional-intelligence', icon: Radio },
//       { name: 'Cyber Academy', path: '/cyber-academy', icon: GraduationCap },
//       { name: 'Cyber Registry', path: '/cyber-registry', icon: Database },
//     ],
//   },
//   {
//     section: 'SYSTEM',
//     items: [
//       { name: 'Administration', path: '/administration', icon: Shield },
//       { name: 'Settings', path: '/settings', icon: Settings },
//       { name: 'Profile', path: '/profile', icon: UserRound },
//     ],
//   },
// ];

// export default function PlatformShell({
//   children,
//   activePath,
//   title,
//   section = 'PLATFORM',
// }) {
//   return (
//     <div className="min-h-screen bg-[#080e17] text-slate-200">
//       <aside className="fixed inset-y-0 left-0 z-40 hidden w-[250px] flex-col border-r border-white/[0.06] bg-[#0b1420] lg:flex">
//         <div className="flex h-[76px] items-center gap-3 border-b border-white/[0.06] px-6">
//           <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-400/10">
//             <Shield className="h-5 w-5 text-teal-400" />
//           </div>
//           <div>
//             <div className="text-[14px] font-bold tracking-[0.12em] text-white">
//               CYBER SHIELD
//             </div>
//             <div className="text-[10px] tracking-[0.2em] text-slate-500">
//               CENTRAL ASIA
//             </div>
//           </div>
//         </div>

//         <div className="flex-1 overflow-y-auto px-3 py-6">
//           {navigation.map((group) => (
//             <div key={group.section} className="mb-7">
//               <div className="mb-3 px-3 text-[10px] font-semibold tracking-[0.18em] text-slate-500">
//                 {group.section}
//               </div>

//               <div className="space-y-1">
//                 {group.items.map((item) => {
//                   const Icon = item.icon;
//                   const active = activePath === item.path;

//                   return (
//                     <Link
//                       key={item.path}
//                       href={item.path}
//                       className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[12px] transition-colors ${
//                         active
//                           ? 'border border-teal-400/10 bg-teal-400/[0.09] text-teal-400'
//                           : 'border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
//                       }`}
//                     >
//                       <Icon className="h-[17px] w-[17px]" />
//                       <span className="flex-1">{item.name}</span>
//                       {active && (
//                         <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
//                       )}
//                     </Link>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="border-t border-white/[0.06] p-4">
//           <div className="flex items-center gap-2.5 rounded-lg bg-[#101b29] p-3">
//             <div className="relative">
//               <span className="block h-2 w-2 rounded-full bg-emerald-400" />
//               <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/40" />
//             </div>
//             <div>
//               <div className="text-[11px] font-medium text-slate-300">
//                 System Status
//               </div>
//               <div className="text-[10px] text-slate-500">
//                 Demo environment
//               </div>
//             </div>
//           </div>
//           <div className="mt-3 text-center text-[10px] text-slate-600">
//             CYBER SHIELD CA · 2026
//           </div>
//         </div>
//       </aside>

//       <div className="lg:ml-[250px]">
//         <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/[0.06] bg-[#080e17]/95 px-5 backdrop-blur-xl sm:px-8">
//           <div>
//             <div className="mb-1 text-[10px] font-medium tracking-[0.16em] text-slate-500">
//               {section}
//             </div>
//             <h1 className="text-[16px] font-semibold text-white">
//               {title}
//             </h1>
//           </div>

//           <div className="flex items-center gap-4">
//             <div className="hidden items-center gap-2 rounded-lg border border-white/[0.07] bg-[#101b29] px-3 py-2 md:flex">
//               <Search className="h-3.5 w-3.5 text-slate-500" />
//               <span className="text-[11px] text-slate-500">
//                 Search platform...
//               </span>
//               <span className="ml-4 rounded border border-white/10 px-1.5 py-0.5 text-[9px] text-slate-500">
//                 ⌘ K
//               </span>
//             </div>

//             <button
//               type="button"
//               aria-label="Notifications"
//               className="relative rounded-lg p-2 text-slate-400 transition hover:bg-white/[0.05] hover:text-white"
//             >
//               <Bell className="h-[18px] w-[18px]" />
//               <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-teal-400" />
//             </button>

//             <div className="flex items-center gap-2 border-l border-white/[0.08] pl-4">
//               <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-400/10 text-xs font-semibold text-teal-400">
//                 A
//               </div>
//               <div className="hidden sm:block">
//                 <div className="text-[11px] font-medium text-slate-200">
//                   Administrator
//                 </div>
//                 <div className="text-[10px] text-slate-500">
//                   System access
//                 </div>
//               </div>
//               <ChevronDown className="hidden h-3.5 w-3.5 text-slate-500 sm:block" />
//             </div>
//           </div>
//         </header>

//         <main className="min-h-[calc(100vh-76px)] p-5 sm:p-8">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }




'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    Activity,
    Shield,
    LayoutDashboard,
    Search,
    FileText,
    Bell,
    ChartNoAxesCombined,
    Map,
    Newspaper,
    GraduationCap,
    Database,
    Settings,
    UserRound,
    ChevronDown,
    Radio,
    Menu,
    X,
} from 'lucide-react';

const navigation = [
    {
        section: 'OPERATIONS',
        items: [
            { name: 'Command Center', path: '/dashboard', icon: LayoutDashboard },
            { name: 'Cyber Check', path: '/cyber-check', icon: Search },
            { name: 'Cyber Report', path: '/cyber-report', icon: FileText },
            { name: 'Cyber Alert', path: '/cyber-alert', icon: Bell },
        ],
    },
    {
        section: 'INTELLIGENCE',
        items: [
            { name: 'Cyber Analysis', path: '/cyber-analysis', icon: ChartNoAxesCombined },
            { name: 'Cyber Geomap', path: '/cyber-geomap', icon: Map },
            { name: 'Cyber News', path: '/cyber-news', icon: Newspaper },
            { name: 'Regional Intelligence', path: '/regional-intelligence', icon: Radio },
            { name: 'Cyber Academy', path: '/cyber-academy', icon: GraduationCap },
            { name: 'Cyber Registry', path: '/cyber-registry', icon: Database },
        ],
    },
    {
        section: 'SYSTEM',
        items: [
            { name: 'Administration', path: '/administration', icon: Shield },
            { name: 'Settings', path: '/settings', icon: Settings },
            { name: 'Profile', path: '/profile', icon: UserRound },
        ],
    },
];

function SidebarContent({ activePath, onNavigate }) {
    return (
        <>
            <div className="flex h-[76px] shrink-0 items-center gap-3 border-b border-white/[0.06] px-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-400/10">
                    <Shield className="h-5 w-5 text-teal-400" />
                </div>
                <div>
                    <div className="text-[14px] font-bold tracking-[0.12em] text-white">
                        CYBER SHIELD
                    </div>
                    <div className="text-[10px] tracking-[0.2em] text-slate-500">
                        CENTRAL ASIA
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-6">
                {navigation.map((group) => (
                    <div key={group.section} className="mb-7">
                        <div className="mb-3 px-3 text-[10px] font-semibold tracking-[0.18em] text-slate-500">
                            {group.section}
                        </div>

                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;
                                const active = activePath === item.path;

                                return (
                                    <Link
                                        key={item.path}
                                        href={item.path}
                                        onClick={onNavigate}
                                        className={`flex min-h-[42px] items-center gap-3 rounded-lg px-3 py-2.5 text-[12px] transition-colors ${active
                                                ? 'border border-teal-400/10 bg-teal-400/[0.09] text-teal-400'
                                                : 'border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                                            }`}
                                    >
                                        <Icon className="h-[17px] w-[17px] shrink-0" />
                                        <span className="flex-1">{item.name}</span>
                                        {active && (
                                            <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            <div className="shrink-0 border-t border-white/[0.06] p-4">
                <div className="flex items-center gap-2.5 rounded-lg bg-[#101b29] p-3">
                    <div className="relative">
                        <span className="block h-2 w-2 rounded-full bg-emerald-400" />
                        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/40" />
                    </div>
                    <div>
                        <div className="text-[11px] font-medium text-slate-300">
                            System Status
                        </div>
                        <div className="text-[10px] text-slate-500">
                            Demo environment
                        </div>
                    </div>
                </div>
                <div className="mt-3 text-center text-[10px] text-slate-600">
                    CYBER SHIELD CA · 2026
                </div>
            </div>
        </>
    );
}

export default function PlatformShell({
    children,
    activePath,
    title,
    section = 'PLATFORM',
}) {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="min-h-screen overflow-x-hidden bg-[#080e17] text-slate-200">

            {/* Desktop sidebar */}
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-[250px] flex-col border-r border-white/[0.06] bg-[#0b1420] lg:flex">
                <SidebarContent activePath={activePath} />
            </aside>

            {/* Mobile and tablet navigation */}
            {mobileOpen && (
                <div className="fixed inset-0 z-[60] lg:hidden">
                    <button
                        type="button"
                        aria-label="Close navigation"
                        onClick={() => setMobileOpen(false)}
                        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                    />

                    <aside className="absolute inset-y-0 left-0 flex w-[min(290px,85vw)] flex-col border-r border-white/[0.08] bg-[#0b1420] shadow-2xl">
                        <div className="absolute right-3 top-5 z-10">
                            <button
                                type="button"
                                onClick={() => setMobileOpen(false)}
                                aria-label="Close menu"
                                className="rounded-lg p-2 text-slate-400 hover:bg-white/[0.06] hover:text-white"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <SidebarContent
                            activePath={activePath}
                            onNavigate={() => setMobileOpen(false)}
                        />
                    </aside>
                </div>
            )}

            <div className="min-h-screen lg:ml-[250px]">

                {/* Responsive header */}
                <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-white/[0.06] bg-[#080e17]/95 px-3 backdrop-blur-xl sm:h-[76px] sm:px-5 md:px-7 lg:px-8">

                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Open navigation"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-[#101b29] text-slate-300 hover:border-teal-400/30 hover:text-teal-400 lg:hidden"
                        >
                            <Menu className="h-[18px] w-[18px]" />
                        </button>

                        <div className="min-w-0">
                            <div className="hidden truncate text-[9px] font-medium tracking-[0.16em] text-slate-500 sm:block">
                                {section}
                            </div>
                            <h1 className="truncate text-[14px] font-semibold text-white sm:mt-1 sm:text-[16px]">
                                {title}
                            </h1>
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-4">
                        <div className="hidden items-center gap-2 rounded-lg border border-white/[0.07] bg-[#101b29] px-3 py-2 xl:flex">
                            <Search className="h-3.5 w-3.5 text-slate-500" />
                            <span className="text-[11px] text-slate-500">
                                Search platform...
                            </span>
                            <span className="ml-4 rounded border border-white/10 px-1.5 py-0.5 text-[9px] text-slate-500">
                                ⌘ K
                            </span>
                        </div>

                        <button
                            type="button"
                            aria-label="Notifications"
                            className="relative rounded-lg p-2 text-slate-400 transition hover:bg-white/[0.05] hover:text-white"
                        >
                            <Bell className="h-[18px] w-[18px]" />
                            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-teal-400" />
                        </button>

                        <div className="flex items-center gap-2 border-l border-white/[0.08] pl-2 sm:pl-4">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-400/10 text-xs font-semibold text-teal-400">
                                A
                            </div>
                            <div className="hidden sm:block">
                                <div className="text-[11px] font-medium text-slate-200">
                                    Administrator
                                </div>
                                <div className="text-[10px] text-slate-500">
                                    System access
                                </div>
                            </div>
                            <ChevronDown className="hidden h-3.5 w-3.5 text-slate-500 md:block" />
                        </div>
                    </div>
                </header>

                {/* Responsive page content */}
                <main className="min-h-[calc(100vh-68px)] w-full min-w-0 p-3 sm:p-5 md:p-6 lg:min-h-[calc(100vh-76px)] lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
