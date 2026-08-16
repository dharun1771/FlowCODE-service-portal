import React from 'react';
import {
  Mic,
  ShieldCheck,
  Phone,
  ArrowUp,
  Award
} from 'lucide-react';
import { SupportedLanguage } from '../types/voice';
import { TRANSLATIONS } from '../data/translations';

interface FooterProps {
  currentLanguage: SupportedLanguage;
  highContrast: boolean;
}

export const Footer: React.FC<FooterProps> = ({ currentLanguage, highContrast }) => {
  const t = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS.en;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const emergencyHelplines = [
    { label: 'All-in-One Emergency', number: '112' },
    { label: 'Cyber Crime Fraud', number: '1930' },
    { label: 'Ayushman Health', number: '14555' },
    { label: 'UIDAI Aadhaar Support', number: '1947' },
    { label: 'CPGRAMS Grievance', number: '1800-11-0031' },
    { label: 'National Consumer Helpline', number: '14443' }
  ];

  return (
    <footer
      id="main-footer"
      className={`border-t transition-colors ${
        highContrast
          ? 'bg-black text-yellow-300 border-yellow-400'
          : 'bg-slate-950 text-slate-400 border-slate-800'
      }`}
    >
      {/* Emergency Helpline Strip */}
      <div className="border-b border-slate-800/80 bg-slate-900/60 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
            <Phone className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>{t.footer.emergencyStrip}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {emergencyHelplines.map((item, idx) => (
              <a
                key={idx}
                href={`tel:${item.number}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700/80 text-xs font-mono transition"
              >
                <span className="text-slate-400 font-sans">{item.label}:</span>
                <span className="text-sky-400 font-bold">{item.number}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/20">
                <Mic className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg text-white">
                  FlowCODE <span className="text-sky-400">Voice</span>
                </span>
                <p className="text-[11px] text-slate-400">{t.header.portalTagline}</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              {t.footer.portalDesc}
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.footer.certifiedLabel}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">{t.footer.navigation}</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#home" className="hover:text-white transition">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#assistant" className="hover:text-white transition">
                  {t.nav.assistant}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition">
                  {t.nav.howItWorks}
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-white transition">
                  {t.nav.faqs}
                </a>
              </li>
              <li>
                <a href="#team" className="text-amber-400 hover:text-amber-300 font-semibold transition flex items-center gap-1">
                  <Award className="w-3 h-3" />
                  <span>{t.nav.team}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Major Portals */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.officialPortals}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://india.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  National Portal of India
                </a>
              </li>
              <li>
                <a
                  href="https://myaadhaar.uidai.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  UIDAI myAadhaar
                </a>
              </li>
              <li>
                <a
                  href="https://pmkisan.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  PM-Kisan Portal
                </a>
              </li>
              <li>
                <a
                  href="https://beneficiary.nha.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  Ayushman PM-JAY
                </a>
              </li>
              <li>
                <a
                  href="https://pgportal.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  CPGRAMS Public Grievances
                </a>
              </li>
              <li>
                <a
                  href="https://scholarships.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  National Scholarship Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Languages Supported */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.supportedLanguages}
            </h4>
            <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-400">
              <span>English (IN)</span>
              <span>हिन्दी (Hindi)</span>
              <span>தமிழ் (Tamil)</span>
              <span>తెలుగు (Telugu)</span>
              <span>ಕನ್ನಡ (Kannada)</span>
              <span>മലയാളം (Malayalam)</span>
              <span>বাংলা (Bengali)</span>
              <span>मराठी (Marathi)</span>
              <span>ગુજરાતી (Gujarati)</span>
              <span>ਪੰਜਾਬੀ (Punjabi)</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            {t.footer.copyright}
          </p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>{t.footer.backToTop}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
