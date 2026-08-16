import React from 'react';
import {
  Mic,
  ArrowRight,
  ShieldCheck,
  Languages,
  Clock,
  Play,
  Volume2
} from 'lucide-react';
import { VoiceOrb3D } from '../scenes/VoiceOrb3D';
import { CitizenEmblem3D } from './CitizenEmblem3D';
import { SupportedLanguage, VoiceState } from '../types/voice';
import { SUGGESTED_QUERIES } from '../data/siteContent';
import { LOCALIZED_QUERIES } from '../data/localizedContent';
import { TRANSLATIONS } from '../data/translations';

interface HeroProps {
  currentLanguage: SupportedLanguage;
  voiceState: VoiceState;
  onStartVoice: () => void;
  onSelectQuery: (query: string) => void;
  highContrast: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  currentLanguage,
  voiceState,
  onStartVoice,
  onSelectQuery,
  highContrast
}) => {
  const t = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS.en;

  return (
    <section
      id="home"
      className={`relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 ${
        highContrast
          ? 'bg-black text-white'
          : 'bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white'
      }`}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top pill badge with 3D micro emblem */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-300 border border-sky-500/30">
              <CitizenEmblem3D size={20} className="shrink-0" />
              <span>{t.hero.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
              {t.hero.titlePrefix} <br />
              <span className="bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                {t.hero.titleHighlight}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {t.hero.description}
            </p>

            {/* CTA Buttons Group */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-start-voice-btn"
                type="button"
                onClick={onStartVoice}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-2xl font-bold text-base bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-xl shadow-sky-500/30 hover:shadow-sky-500/40 active:scale-98 transition-all group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mic className="w-4 h-4 text-white" />
                </div>
                <span>{t.hero.startVoiceBtn}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl font-semibold text-base bg-slate-800/80 hover:bg-slate-700/90 text-slate-200 border border-slate-700 hover:border-slate-600 transition shadow-md"
              >
                <span>{t.hero.browseSchemesBtn}</span>
              </a>
            </div>

            {/* Sourced Rural Citizen Prompts from Google Trends */}
            <div className="pt-4 space-y-2.5">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-sky-400" />
                <span>{t.hero.ruralQueriesHeading}:</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {(LOCALIZED_QUERIES[currentLanguage.code] || SUGGESTED_QUERIES).slice(0, 5).map((query, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSelectQuery(query)}
                    className="text-xs px-3 py-1.5 rounded-lg bg-slate-800/70 hover:bg-sky-950 hover:text-sky-300 hover:border-sky-500/40 text-slate-300 border border-slate-700/80 text-left transition flex items-center gap-1.5 active:scale-95 cursor-pointer"
                  >
                    <Play className="w-2.5 h-2.5 text-sky-400 shrink-0" />
                    <span>{query}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Micro Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <Languages className="w-4 h-4 text-sky-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">10 Dialects</div>
                  <div className="text-[10px] text-slate-400">Mother Tongue</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">Official Data</div>
                  <div className="text-[10px] text-slate-400">Direct Portals</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">24×7 Access</div>
                  <div className="text-[10px] text-slate-400">Zero Wait Time</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Audio Visualizer Orb */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-md aspect-square rounded-3xl bg-gradient-to-b from-slate-800/50 to-slate-900/80 border border-slate-700/60 p-6 flex flex-col items-center justify-center shadow-2xl backdrop-blur-xl group">
              {/* 3D Voice Orb Canvas */}
              <div className="w-full h-64 sm:h-72">
                <VoiceOrb3D state={voiceState} />
              </div>

              {/* Status Pill beneath Orb */}
              <div className="mt-2 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-950/90 text-sky-300 border border-sky-500/30">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                  <span>
                    {voiceState === 'listening'
                      ? t.hero.speechListening
                      : voiceState === 'processing'
                      ? t.hero.speechProcessing
                      : t.hero.speechReady}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-2">
                  Interactive 3D soundwave model • Move cursor to inspect
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
