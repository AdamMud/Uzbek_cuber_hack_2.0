
import {
  FileText,
  ShieldAlert,
  Globe2,
  MessageSquare,
  Paperclip,
  Send,
  Info,
  Clock3,
  AlertTriangle,
} from 'lucide-react';

import PlatformShell from '@/components/layout/PlatformShell';

const inputClass =
  'mt-2 w-full rounded-lg border border-white/[0.08] bg-[#080e17] px-3.5 py-3 text-[12px] text-slate-300 outline-none placeholder:text-slate-600 focus:border-teal-400/40';

const labelClass = 'text-[11px] font-medium text-slate-300';

export default function CyberReportPage() {
  return (
    <PlatformShell
      activePath="/cyber-report"
      title="Cyber Report"
      section="INCIDENT MANAGEMENT / REPORTING"
    >
      <div className="mx-auto max-w-[1400px] space-y-6">

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
              <span className="text-[10px] font-semibold tracking-[0.2em] text-teal-400">
                INCIDENT REPORTING
              </span>
            </div>
            <h2 className="text-2xl font-semibold text-white">
              Cyber Report
            </h2>
            <p className="mt-2 max-w-xl text-[13px] leading-6 text-slate-400">
              Submit a cybersecurity incident report and provide information
              to support threat investigation and regional intelligence.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-3 py-2">
            <Clock3 className="h-3.5 w-3.5 text-amber-400" />
            <span className="text-[10px] font-medium text-amber-300">
              Submission service not connected
            </span>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_320px]">

          {/* Report form */}
          <div className="rounded-xl border border-white/[0.07] bg-[#101b29] p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-3 border-b border-white/[0.06] pb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-teal-400/15 bg-teal-400/[0.08]">
                <FileText className="h-5 w-5 text-teal-400" />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-white">
                  Incident Information
                </h3>
                <p className="mt-1 text-[11px] text-slate-500">
                  Complete the fields below to prepare a report.
                </p>
              </div>
            </div>

            <div className="space-y-5">

              <div>
                <label className={labelClass}>Incident Title</label>
                <input
                  className={inputClass}
                  placeholder="Briefly describe the incident"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Threat Category</label>
                  <select className={inputClass} defaultValue="">
                    <option value="" disabled>Select threat category</option>
                    <option>Phishing</option>
                    <option>Malicious APK</option>
                    <option>Fake Bank / Authority Call</option>
                    <option>Investment Scam</option>
                    <option>Deepfake / Voice Clone</option>
                    <option>Account Takeover</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Detection Channel</label>
                  <select className={inputClass} defaultValue="">
                    <option value="" disabled>Select detection channel</option>
                    <option>Telegram</option>
                    <option>WhatsApp</option>
                    <option>SMS</option>
                    <option>Phone Call</option>
                    <option>Website</option>
                    <option>Social Network</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Country</label>
                  <select className={inputClass} defaultValue="">
                    <option value="" disabled>Select country</option>
                    <option>Uzbekistan</option>
                    <option>Kazakhstan</option>
                    <option>Kyrgyzstan</option>
                    <option>Tajikistan</option>
                    <option>Turkmenistan</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Incident Date</label>
                  <input
                    type="date"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Suspicious URL or Digital Indicator</label>
                <input
                  className={inputClass}
                  placeholder="https://example.com or suspicious domain"
                />
              </div>

              <div>
                <label className={labelClass}>Incident Description</label>
                <textarea
                  rows={5}
                  className={`${inputClass} resize-y`}
                  placeholder="Describe what happened, how it was detected, and any relevant details..."
                />
                <p className="mt-2 text-[10px] text-slate-600">
                  Include relevant details without sharing passwords or sensitive personal information.
                </p>
              </div>

              <div>
                <label className={labelClass}>Evidence Attachments</label>
                <div className="mt-2 flex flex-col items-center justify-center rounded-lg border border-dashed border-white/[0.12] bg-[#080e17]/60 px-5 py-8 text-center">
                  <Paperclip className="mb-3 h-5 w-5 text-slate-500" />
                  <p className="text-[12px] font-medium text-slate-300">
                    Attach screenshots or supporting files
                  </p>
                  <p className="mt-1 text-[10px] text-slate-600">
                    File upload will be available after backend integration.
                  </p>
                </div>
              </div>

              <div className="border-t border-white/[0.06] pt-5">
                <div className="mb-4 flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-teal-400" />
                  <h4 className="text-[12px] font-semibold text-white">
                    Reporter Information
                  </h4>
                  <span className="text-[10px] text-slate-600">
                    (Optional)
                  </span>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Name</label>
                    <input className={inputClass} placeholder="Your name" />
                  </div>
                  <div>
                    <label className={labelClass}>Contact Email</label>
                    <input
                      type="email"
                      className={inputClass}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-amber-400/10 bg-amber-400/[0.04] p-3">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                <p className="text-[10px] leading-5 text-slate-400">
                  Reports will be reviewed by the platform team after the
                  submission service and database are connected.
                </p>
              </div>

              <button
                type="button"
                disabled
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-teal-400/20 bg-teal-400/10 py-3 text-[12px] font-semibold text-teal-300 opacity-50"
              >
                <Send className="h-4 w-4" />
                Submit Incident Report
              </button>

            </div>
          </div>

          {/* Right information panel */}
          <div className="space-y-4">

            <div className="rounded-xl border border-white/[0.07] bg-[#101b29] p-5">
              <div className="mb-4 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-teal-400" />
                <h3 className="text-[13px] font-semibold text-white">
                  Reporting Guidelines
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  ['Be specific', 'Provide a clear description of the incident.'],
                  ['Include evidence', 'Screenshots and suspicious links can support investigation.'],
                  ['Select the country', 'Identify where the incident occurred or was detected.'],
                  ['Protect privacy', 'Never include passwords or private authentication codes.'],
                ].map(([title, description], index) => (
                  <div key={title} className="flex gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-teal-400/[0.08] text-[10px] font-semibold text-teal-400">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div>
                      <div className="text-[11px] font-medium text-slate-200">
                        {title}
                      </div>
                      <p className="mt-1 text-[10px] leading-5 text-slate-500">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.07] bg-[#101b29] p-5">
              <div className="mb-4 flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-teal-400" />
                <h3 className="text-[13px] font-semibold text-white">
                  Regional Coverage
                </h3>
              </div>

              <div className="space-y-3">
                {[
                  'Uzbekistan',
                  'Kazakhstan',
                  'Kyrgyzstan',
                  'Tajikistan',
                  'Turkmenistan',
                ].map((country) => (
                  <div
                    key={country}
                    className="flex items-center justify-between border-b border-white/[0.05] pb-2 last:border-0"
                  >
                    <span className="text-[11px] text-slate-400">{country}</span>
                    <span className="text-[9px] text-teal-400">SUPPORTED</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-amber-400/10 bg-amber-400/[0.04] p-5">
              <div className="mb-3 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-400" />
                <h3 className="text-[12px] font-semibold text-amber-300">
                  Service Notice
                </h3>
              </div>
              <p className="text-[10px] leading-5 text-slate-400">
                This is a frontend preview. Reports are not transmitted or
                stored yet. Backend integration is required to activate
                submission and evidence storage.
              </p>
            </div>

          </div>
        </div>
      </div>
    </PlatformShell>
  );
}
