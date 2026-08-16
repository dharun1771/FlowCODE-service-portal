import React from 'react';
import { Mic, Sparkles } from 'lucide-react';
import { SupportedLanguage } from '../types/voice';
import { TRANSLATIONS } from '../data/translations';

interface CtaSectionProps {
  currentLanguage: SupportedLanguage;
  onStartVoice: () => void;
  highContrast: boolean;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ currentLanguage, onStartVoice, highContrast }) => {
  const t = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS.en;

  return (
    <section
      className={`py-16 md:py-20 relative overflow-hidden ${
        highContrast
          ? 'bg-black text-white border-y-2 border-yellow-400'
          : 'bg-gradient-to-r from-sky-900 via-blue-900 to-indigo-950 text-white'
      }`}
    >
      {/* Decorative Glow */}
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl bg-slate-950/70 border border-sky-500/30 p-8 sm:p-12 backdrop-blur-xl shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/40">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.cta.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {t.cta.heading}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl">
              {t.cta.subheading}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <button
              id="cta-start-voice-btn"
              type="button"
              onClick={onStartVoice}
              className="px-8 py-4 rounded-2xl font-bold text-base bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-300 hover:to-blue-400 text-slate-950 shadow-xl shadow-sky-400/25 active:scale-95 transition flex items-center gap-2 cursor-pointer"
            >
              <Mic className="w-5 h-5 text-slate-950" />
              <span>{t.cta.launchVoiceBtn}</span>
            </button>
            <a
              href="#services"
              className="px-6 py-4 rounded-2xl font-semibold text-sm bg-slate-800/90 hover:bg-slate-750 text-white border border-slate-700 hover:border-slate-600 transition"
            >
              {t.cta.browseSchemesBtn}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
