import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Search, Volume2 } from 'lucide-react';
import { FAQ_DATA } from '../data/siteContent';
import { LOCALIZED_FAQS } from '../data/localizedContent';
import { SupportedLanguage } from '../types/voice';
import { TRANSLATIONS } from '../data/translations';

interface FaqSectionProps {
  currentLanguage: SupportedLanguage;
  onSpeak: (text: string, langCode?: string) => void;
  highContrast: boolean;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ currentLanguage, onSpeak, highContrast }) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [searchTerm, setSearchTerm] = useState('');

  const t = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS.en;
  const currentFaqList = LOCALIZED_FAQS[currentLanguage.code] || FAQ_DATA;

  const filteredFaqs = currentFaqList.filter(
    (item) =>
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section
      id="faqs"
      className={`py-16 md:py-24 ${
        highContrast ? 'bg-black text-white' : 'bg-slate-900 text-white'
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t.faqs.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {t.faqs.heading}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto">
            {t.faqs.subheading}
          </p>

          {/* Search FAQ */}
          <div className="pt-4 max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.faqs.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl bg-slate-800/60 border border-slate-700/80 overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-800 transition cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 font-semibold border border-sky-500/20">
                      {faq.category}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white">{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-sky-400' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-300 border-t border-slate-700/40 bg-slate-900/40 leading-relaxed">
                    <p>{faq.answer}</p>
                    <div className="mt-3 pt-2 flex items-center justify-end">
                      <button
                        type="button"
                        onClick={() => onSpeak(faq.answer, currentLanguage.speechCode)}
                        className="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 transition cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{t.faqs.listenAnswer}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
