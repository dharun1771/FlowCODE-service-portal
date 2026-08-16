import React from 'react';
import {
  Mic2,
  Languages,
  Accessibility,
  DatabaseZap,
  ShieldCheck,
  Headphones,
  Sparkles
} from 'lucide-react';
import { SupportedLanguage } from '../types/voice';
import { TRANSLATIONS } from '../data/translations';

interface FeaturesGridProps {
  currentLanguage: SupportedLanguage;
  highContrast: boolean;
}

export const FeaturesGrid: React.FC<FeaturesGridProps> = ({ currentLanguage, highContrast }) => {
  const t = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS.en;

  const features = [
    {
      icon: <Mic2 className="w-6 h-6 text-sky-400" />,
      title: t.features.f1Title,
      desc: t.features.f1Desc
    },
    {
      icon: <Languages className="w-6 h-6 text-teal-400" />,
      title: t.features.f2Title,
      desc: t.features.f2Desc
    },
    {
      icon: <Accessibility className="w-6 h-6 text-indigo-400" />,
      title: t.features.f3Title,
      desc: t.features.f3Desc
    },
    {
      icon: <DatabaseZap className="w-6 h-6 text-amber-400" />,
      title: t.features.f4Title,
      desc: t.features.f4Desc
    },
    {
      icon: <Headphones className="w-6 h-6 text-rose-400" />,
      title: t.features.f5Title,
      desc: t.features.f5Desc
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
      title: t.features.f6Title,
      desc: t.features.f6Desc
    }
  ];

  return (
    <section
      className={`py-16 md:py-24 ${
        highContrast ? 'bg-black text-white' : 'bg-slate-950 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.features.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {t.features.heading}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            {t.features.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 hover:border-slate-700 hover:bg-slate-850 transition duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center mb-4">
                {feat.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-2">{feat.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
