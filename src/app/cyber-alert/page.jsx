
import {
    Bell,
    ShieldAlert,
    AlertTriangle,
    Info,
    MapPin,
    Clock3,
    ArrowUpRight,
    Filter,
    Radio,
    Activity,
    ChevronRight,
} from 'lucide-react';

import PlatformShell from '@/components/layout/PlatformShell';

const alerts = [
    {
        id: 'ALT-001',
        title: 'Suspicious APK Distribution',
        description:
            'A mobile application impersonating a delivery service has been reported for review.',
        category: 'Malicious APK',
        country: 'Uzbekistan',
        time: 'Illustrative record',
        level: 'Critical',
        color: 'rose',
    },
    {
        id: 'ALT-002',
        title: 'Voice Cloning Fraud Campaign',
        description:
            'Reports describe suspicious calls potentially using cloned voices to impersonate trusted contacts.',
        category: 'Deepfake / Voice Clone',
        country: 'Kazakhstan',
        time: 'Illustrative record',
        level: 'High',
        color: 'amber',
    },
    {
        id: 'ALT-003',
        title: 'Investment Scam Funnel',
        description:
            'A suspected fraudulent investment promotion is being reviewed for further indicators.',
        category: 'Investment Scam',
        country: 'Tajikistan',
        time: 'Illustrative record',
        level: 'Medium',
        color: 'yellow',
    },
    {
        id: 'ALT-004',
        title: 'Fake Mobile Operator Message',
        description:
            'A suspicious message requests account renewal through an unverified external link.',
        category: 'Phishing',
        country: 'Kyrgyzstan',
        time: 'Illustrative record',
        level: 'High',
        color: 'amber',
    },
];

const levelStyles = {
    Critical: 'border-rose-400/20 bg-rose-400/[0.08] text-rose-300',
    High: 'border-amber-400/20 bg-amber-400/[0.08] text-amber-300',
    Medium: 'border-yellow-400/20 bg-yellow-400/[0.08] text-yellow-300',
};

const levelDots = {
    Critical: 'bg-rose-400',
    High: 'bg-amber-400',
    Medium: 'bg-yellow-400',
};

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
            <div className="mt-1 text-[10px] text-slate-500">{note}</div>
        </div>
    );
}

export default function CyberAlertPage() {
    return (
        <PlatformShell
            activePath="/cyber-alert"
            title="Cyber Alert"
            section="THREAT MONITORING / ALERT CENTER"
        >
            <div className="mx-auto max-w-[1400px] space-y-6">

                {/* Heading */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-2 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                            <span className="text-[10px] font-semibold tracking-[0.2em] text-teal-400">
                                SECURITY NOTIFICATIONS
                            </span>
                        </div>
                        <h2 className="text-2xl font-semibold text-white">
                            Cyber Alert Center
                        </h2>
                        <p className="mt-2 max-w-xl text-[13px] leading-6 text-slate-400">
                            Monitor cybersecurity alerts, review threat notifications and
                            follow incidents across Central Asia.
                        </p>
                    </div>

                    <div className="flex w-fit items-center gap-2 rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-3 py-2">
                        <Activity className="h-3.5 w-3.5 text-amber-400" />
                        <span className="text-[10px] text-amber-300">
                            Monitoring service not connected
                        </span>
                    </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                    <MetricCard
                        icon={Bell}
                        label="TOTAL ALERTS"
                        value="04"
                        note="Illustrative records"
                    />
                    <MetricCard
                        icon={ShieldAlert}
                        label="CRITICAL"
                        value="01"
                        note="Example severity"
                    />
                    <MetricCard
                        icon={AlertTriangle}
                        label="HIGH PRIORITY"
                        value="02"
                        note="Example severity"
                    />
                    <MetricCard
                        icon={Radio}
                        label="REGIONAL COVERAGE"
                        value="05"
                        note="Central Asian countries"
                    />
                </div>

                {/* Severity overview */}
                <div className="rounded-xl border border-white/[0.07] bg-[#101b29] p-5 sm:p-6">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h3 className="text-[13px] font-semibold text-white">
                                Threat Severity Overview
                            </h3>
                            <p className="mt-1 text-[10px] text-slate-500">
                                Distribution of illustrative alert records
                            </p>
                        </div>
                        <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-[9px] text-slate-500">
                            SAMPLE DATA
                        </span>
                    </div>

                    <div className="space-y-4">
                        {[
                            { label: 'Critical', count: 1, width: '25%', color: 'bg-rose-400' },
                            { label: 'High', count: 2, width: '50%', color: 'bg-amber-400' },
                            { label: 'Medium', count: 1, width: '25%', color: 'bg-yellow-400' },
                            { label: 'Low', count: 0, width: '0%', color: 'bg-teal-400' },
                        ].map((item) => (
                            <div key={item.label} className="grid grid-cols-[65px_1fr_25px] items-center gap-3">
                                <span className="text-[10px] text-slate-400">{item.label}</span>
                                <div className="h-2 overflow-hidden rounded-full bg-[#080e17]">
                                    <div
                                        className={`h-full rounded-full ${item.color}`}
                                        style={{ width: item.width }}
                                    />
                                </div>
                                <span className="text-right text-[10px] tabular-nums text-slate-400">
                                    {item.count}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Alert list */}
                <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#101b29]">
                    <div className="flex flex-col justify-between gap-3 border-b border-white/[0.06] p-5 sm:flex-row sm:items-center">
                        <div>
                            <h3 className="text-[14px] font-semibold text-white">
                                Recent Security Alerts
                            </h3>
                            <p className="mt-1 text-[10px] text-slate-500">
                                Example incidents for interface demonstration
                            </p>
                        </div>

                        <button
                            type="button"
                            disabled
                            className="flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-[#080e17] px-3 py-2 text-[10px] text-slate-400 opacity-60"
                        >
                            <Filter className="h-3.5 w-3.5" />
                            Filters unavailable
                        </button>
                    </div>

                    <div className="divide-y divide-white/[0.05]">
                        {alerts.map((alert) => (
                            <div
                                key={alert.id}
                                className="p-4 transition hover:bg-white/[0.015] sm:p-5"
                            >
                                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                                    <div className="flex min-w-0 gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-[#080e17]">
                                            <ShieldAlert className="h-5 w-5 text-slate-400" />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="mb-2 flex flex-wrap items-center gap-2">
                                                <span className={`rounded-md border px-2 py-1 text-[9px] font-semibold ${levelStyles[alert.level]}`}>
                                                    <span className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full ${levelDots[alert.level]}`} />
                                                    {alert.level}
                                                </span>
                                                <span className="text-[9px] text-slate-600">
                                                    {alert.id}
                                                </span>
                                            </div>

                                            <h4 className="break-words text-[13px] font-semibold text-slate-200">
                                                {alert.title}
                                            </h4>
                                            <p className="mt-2 max-w-2xl text-[11px] leading-5 text-slate-500">
                                                {alert.description}
                                            </p>

                                            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                                                <span className="flex items-center gap-1.5 text-[10px] text-slate-500">
                                                    <MapPin className="h-3 w-3" />
                                                    {alert.country}
                                                </span>
                                                <span className="flex items-center gap-1.5 text-[10px] text-slate-500">
                                                    <Clock3 className="h-3 w-3" />
                                                    {alert.time}
                                                </span>
                                                <span className="text-[10px] text-slate-500">
                                                    {alert.category}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        disabled
                                        className="flex shrink-0 items-center justify-center gap-1 self-start rounded-lg border border-white/[0.07] px-3 py-2 text-[10px] text-slate-500 opacity-60"
                                    >
                                        Details
                                        <ChevronRight className="h-3 w-3" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-white/[0.06] px-5 py-3">
                        <p className="text-[9px] leading-5 text-slate-600">
                            All alerts on this page are illustrative. No live threat
                            monitoring or incident verification is currently active.
                        </p>
                    </div>
                </div>

                {/* Information panel */}
                <div className="flex items-start gap-3 rounded-xl border border-teal-400/10 bg-teal-400/[0.035] p-4">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                    <div>
                        <h4 className="text-[11px] font-semibold text-slate-200">
                            About the Alert Center
                        </h4>
                        <p className="mt-1 text-[10px] leading-5 text-slate-500">
                            The production version will receive alerts from the reporting
                            system and threat intelligence services. Alert filtering,
                            investigation workflows and notifications will be connected
                            during backend development.
                        </p>
                    </div>
                </div>

            </div>
        </PlatformShell>
    );
}
