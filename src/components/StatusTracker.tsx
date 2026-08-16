import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  Building,
  FileSearch,
  Volume2
} from 'lucide-react';
import { TrackingRecord, SupportedLanguage } from '../types/voice';
import { TRANSLATIONS } from '../data/translations';

interface StatusTrackerProps {
  currentLanguage: SupportedLanguage;
  onSpeak: (text: string, langCode?: string) => void;
  highContrast: boolean;
}

export const StatusTracker: React.FC<StatusTrackerProps> = ({ currentLanguage, onSpeak, highContrast }) => {
  const [trackIdInput, setTrackIdInput] = useState('PMK-98231');
  const [loading, setLoading] = useState(false);
  const [record, setRecord] = useState<TrackingRecord | null>({
    id: 'PMK-98231',
    applicantName: 'Ramesh Kumar',
    serviceName: 'PM-Kisan 17th Installment e-KYC Verification',
    department: 'Ministry of Agriculture & Farmers Welfare',
    submittedDate: '2026-08-02',
    currentStatus: 'Approved & Disbursement Queued',
    statusCode: 'APPROVED',
    progressPercent: 85,
    timeline: [
      { date: '2026-08-02', title: 'Application Submitted', desc: 'Online portal registration verified via Aadhaar OTP', completed: true },
      { date: '2026-08-05', title: 'Land Record Verification', desc: 'State revenue department verified 2.4-acre holding', completed: true },
      { date: '2026-08-09', title: 'e-KYC & Bank Seeding', desc: 'NPCI Aadhaar link active with State Bank of India', completed: true },
      { date: '2026-08-14', title: 'Approved by Nodal Officer', desc: 'Direct Benefit Transfer (DBT) batch scheduled', completed: true },
      { date: '2026-08-18', title: 'Disbursement to Bank Account', desc: '₹2,000 credit will be sent via PFMS', completed: false }
    ]
  });

  const t = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS.en;

  const handleTrackSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!trackIdInput.trim()) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/track-status/${encodeURIComponent(trackIdInput.trim())}`);
      if (res.ok) {
        const json = await res.json();
        if (json.data) {
          setRecord(json.data);
        }
      }
    } catch (err) {
      console.warn('Tracker fetch fallback:', err);
    } finally {
      setLoading(false);
    }
  };

  const sampleTokens = [
    { label: 'PM-Kisan (Approved)', id: 'PMK-98231' },
    { label: 'Ayushman Card (Ready)', id: 'AYUSH-44021' },
    { label: 'Grievance (In Progress)', id: 'CPG-2026-8819' }
  ];

  const handleReadStatusAloud = () => {
    if (!record) return;
    const speechText = `Status update for application ID ${record.id}. Applicant: ${record.applicantName}. Service: ${record.serviceName}. Current status is: ${record.currentStatus}. Progress: ${record.progressPercent} percent completed.`;
    onSpeak(speechText, currentLanguage.speechCode);
  };

  return (
    <section
      id="status"
      className={`py-16 md:py-24 ${
        highContrast ? 'bg-black text-white' : 'bg-slate-950 text-white'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <FileSearch className="w-3.5 h-3.5" />
            <span>{t.status.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {t.status.heading}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            {t.status.subheading}
          </p>
        </div>

        {/* Tracker Search Box */}
        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
          <form onSubmit={handleTrackSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                id="tracker-input-field"
                type="text"
                value={trackIdInput}
                onChange={(e) => setTrackIdInput(e.target.value)}
                placeholder={t.status.placeholder}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-950 border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono uppercase"
              />
            </div>
            <button
              id="tracker-submit-btn"
              type="submit"
              disabled={loading}
              className="px-7 py-3.5 rounded-2xl font-bold text-sm bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/20 active:scale-95 transition cursor-pointer"
            >
              {loading ? 'Searching...' : t.status.trackBtn}
            </button>
          </form>

          {/* Sample Preset Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800">
            <span className="text-xs text-slate-400 font-medium">{t.status.quickTokens}:</span>
            {sampleTokens.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTrackIdInput(item.id);
                  setTimeout(() => {
                    handleTrackSubmit();
                  }, 50);
                }}
                className={`text-xs px-3 py-1 rounded-lg border transition cursor-pointer ${
                  trackIdInput === item.id
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
                    : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Result Card */}
          {record && (
            <div className="pt-6 border-t border-slate-800 space-y-6">
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-950 border border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      TOKEN #{record.id}
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="text-xs text-slate-400">{t.status.submitted}: {record.submittedDate}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-1">{record.serviceName}</h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                    <Building className="w-3.5 h-3.5 text-sky-400" />
                    <span>{record.department}</span>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleReadStatusAloud}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-2 text-xs font-medium transition cursor-pointer"
                    title="Listen to status update"
                  >
                    <Volume2 className="w-4 h-4 text-emerald-400" />
                    <span>{t.status.listenStatus}</span>
                  </button>

                  <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold text-xs">
                    {record.currentStatus}
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-300">Milestone Progress</span>
                  <span className="text-emerald-400">{record.progressPercent}% Completed</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
                    style={{ width: `${record.progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Step-by-Step Timeline */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {t.status.timelineHeading}
                </h4>
                <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
                  {record.timeline.map((step, idx) => (
                    <div key={idx} className="relative flex items-start gap-4">
                      {/* Step Indicator Dot */}
                      <div
                        className={`absolute -left-6 w-5 h-5 rounded-full flex items-center justify-center border-2 ${
                          step.completed
                            ? 'bg-emerald-500 border-emerald-400 text-white'
                            : 'bg-slate-900 border-slate-700 text-slate-500'
                        }`}
                      >
                        {step.completed && <CheckCircle2 className="w-3 h-3" />}
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p
                            className={`text-sm font-bold ${
                              step.completed ? 'text-white' : 'text-slate-400'
                            }`}
                          >
                            {step.title}
                          </p>
                          <span className="text-[11px] font-mono text-slate-500">{step.date}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
