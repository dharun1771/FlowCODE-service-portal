import React from 'react';
import { Mic, Volume2, CheckCircle2, Sparkles, ArrowRight, Layers } from 'lucide-react';
import { SupportedLanguage } from '../types/voice';
import { TRANSLATIONS } from '../data/translations';

interface HowItWorksProps {
  currentLanguage: SupportedLanguage;
  highContrast: boolean;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ currentLanguage, highContrast }) => {
  const t = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS.en;

  const steps = [
    {
      step: '01',
      title: t.howItWorks.step1Title,
      desc: t.howItWorks.step1Desc,
      icon: <Mic className="w-6 h-6 text-sky-400" />
    },
    {
      step: '02',
      title: t.howItWorks.step2Title,
      desc: t.howItWorks.step2Desc,
      icon: <Layers className="w-6 h-6 text-indigo-400" />
    },
    {
      step: '03',
      title: t.howItWorks.step3Title,
      desc: t.howItWorks.step3Desc,
      icon: <CheckCircle2 className="w-6 h-6 text-teal-400" />
    },
    {
      step: '04',
      title: t.howItWorks.step4Title,
      desc: t.howItWorks.step4Desc,
      icon: <Volume2 className="w-6 h-6 text-emerald-400" />
    }
  ];

  return (
    <section
      id="how-it-works"
      className={`py-16 md:py-24 ${
        highContrast ? 'bg-black text-white' : 'bg-slate-900 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.howItWorks.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {t.howItWorks.heading}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            {t.howItWorks.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div
              key={step.step}
              className="relative rounded-3xl bg-slate-800/50 border border-slate-700/70 p-6 flex flex-col justify-between hover:border-sky-500/40 hover:bg-slate-800 transition group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  <span className="font-mono text-3xl font-extrabold text-slate-700 group-hover:text-sky-500/40 transition-colors">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{step.desc}</p>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                  <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-500">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
