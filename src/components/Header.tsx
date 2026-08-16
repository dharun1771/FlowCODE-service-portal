import React, { useState } from 'react';
import {
  Mic,
  Globe,
  Menu,
  X,
  Volume2,
  VolumeX,
  Shield,
  Award
} from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../data/siteContent';
import { SupportedLanguage } from '../types/voice';
import { TRANSLATIONS } from '../data/translations';

interface HeaderProps {
  currentLanguage: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  onOpenVoiceConsole: () => void;
  fontSize: 'normal' | 'large' | 'larger';
  onFontSizeChange: (size: 'normal' | 'large' | 'larger') => void;
  highContrast: boolean;
  onHighContrastToggle: () => void;
  soundEnabled: boolean;
  onSoundToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  onLanguageChange,
  onOpenVoiceConsole,
  fontSize,
  onFontSizeChange,
  highContrast,
  onHighContrastToggle,
  soundEnabled,
  onSoundToggle
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const t = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS.en;

  const navLinks = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.assistant, href: '#assistant' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.howItWorks, href: '#how-it-works' },
    { name: t.nav.faqs, href: '#faqs' },
    { name: t.nav.team, href: '#team', isTeam: true }
  ];

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        highContrast
          ? 'bg-black text-yellow-300 border-b-2 border-yellow-400'
          : 'bg-slate-900/90 backdrop-blur-md text-white border-b border-slate-800'
      }`}
    >
      {/* Top Citizen Utility Bar */}
      <div className="border-b border-slate-800/80 bg-slate-950/70 text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="inline-flex items-center gap-1 font-medium text-emerald-400">
              <Shield className="w-3.5 h-3.5" />
              {t.header.portalName}
            </span>
            <span className="hidden md:inline text-slate-500">•</span>
            <span className="hidden md:inline text-slate-400">
              {t.header.portalTagline}
            </span>
          </div>

          {/* Accessibility Controls */}
          <div className="flex items-center gap-3">
            {/* Font Size Adjuster */}
            <div className="flex items-center gap-1 border border-slate-700 rounded px-1.5 py-0.5 bg-slate-900">
              <span className="text-[10px] text-slate-400 mr-1">{t.header.accessibility}:</span>
              <button
                id="font-size-normal"
                type="button"
                onClick={() => onFontSizeChange('normal')}
                className={`px-1.5 py-0.5 rounded text-xs transition ${
                  fontSize === 'normal' ? 'bg-sky-600 text-white font-bold' : 'text-slate-300 hover:text-white'
                }`}
                title="Normal Text Size"
              >
                A
              </button>
              <button
                id="font-size-large"
                type="button"
                onClick={() => onFontSizeChange('large')}
                className={`px-1.5 py-0.5 rounded text-sm transition ${
                  fontSize === 'large' ? 'bg-sky-600 text-white font-bold' : 'text-slate-300 hover:text-white'
                }`}
                title="Large Text Size"
              >
                A+
              </button>
              <button
                id="font-size-larger"
                type="button"
                onClick={() => onFontSizeChange('larger')}
                className={`px-1.5 py-0.5 rounded text-base transition ${
                  fontSize === 'larger' ? 'bg-sky-600 text-white font-bold' : 'text-slate-300 hover:text-white'
                }`}
                title="Largest Text Size"
              >
                A++
              </button>
            </div>

            {/* High Contrast Toggle */}
            <button
              id="toggle-high-contrast"
              type="button"
              onClick={onHighContrastToggle}
              className={`px-2 py-0.5 rounded text-[11px] font-medium border transition ${
                highContrast
                  ? 'bg-yellow-400 text-black border-yellow-300'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
              }`}
              title="Toggle High Contrast Mode"
            >
              {highContrast ? 'Normal' : t.header.highContrast}
            </button>

            {/* Audio Readout Toggle */}
            <button
              id="toggle-sound"
              type="button"
              onClick={onSoundToggle}
              className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium border transition ${
                soundEnabled
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
              title={soundEnabled ? 'Voice Audio Active' : 'Voice Audio Muted'}
            >
              {soundEnabled ? <Volume2 className="w-3 h-3 text-emerald-400" /> : <VolumeX className="w-3 h-3" />}
              <span className="hidden sm:inline">{soundEnabled ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Identity */}
          <a href="#home" className="flex items-center gap-3 group" id="brand-logo-link">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform duration-200">
              <Mic className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white flex items-center gap-1">
                  FlowCODE <span className="text-sky-400 font-semibold text-sm">Voice</span>
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/30">
                  v2.6
                </span>
              </div>
              <p className="text-[11px] text-slate-400 tracking-wide font-normal">
                {t.header.portalTagline}
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition duration-150 ${
                  link.isTeam
                    ? 'text-amber-300 hover:text-amber-200 hover:bg-amber-500/10 font-semibold flex items-center gap-1'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {link.isTeam && <Award className="w-3.5 h-3.5 text-amber-400 inline" />}
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Area (Language Selector + Voice CTA) */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                id="language-selector-button"
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm font-medium text-slate-200 transition shadow-sm"
                aria-expanded={langDropdownOpen}
              >
                <Globe className="w-4 h-4 text-sky-400" />
                <span className="font-semibold">{currentLanguage.nativeName}</span>
                <span className="text-xs text-slate-400 font-mono">({currentLanguage.code.toUpperCase()})</span>
              </button>

              {langDropdownOpen && (
                <div
                  id="language-dropdown-menu"
                  className="absolute right-0 mt-2 w-56 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl py-2 z-50 max-h-80 overflow-y-auto"
                >
                  <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Select Language / மொழியைத் தேர்ந்தெடுக்கவும்
                  </div>
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        onLanguageChange(lang);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-sm flex items-center justify-between transition ${
                        currentLanguage.code === lang.code
                          ? 'bg-sky-600/30 text-sky-300 font-semibold'
                          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.nativeName}</span>
                      </span>
                      <span className="text-xs text-slate-400">{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Launch Voice Assistant CTA */}
            <button
              id="header-launch-voice-btn"
              type="button"
              onClick={onOpenVoiceConsole}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-lg shadow-sky-500/25 active:scale-95 transition-all"
            >
              <Mic className="w-4 h-4" />
              <span>{t.header.askVoiceBtn}</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="mobile-voice-trigger-btn"
              type="button"
              onClick={onOpenVoiceConsole}
              className="p-2 rounded-lg bg-sky-600 text-white shadow-md active:scale-95"
              aria-label="Launch voice query"
            >
              <Mic className="w-5 h-5" />
            </button>
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-navigation-drawer" className="lg:hidden border-t border-slate-800 bg-slate-900/95 px-4 pt-3 pb-6 space-y-3">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                  link.isTeam
                    ? 'text-amber-300 bg-amber-500/10 font-bold flex items-center gap-2'
                    : 'text-slate-200 hover:bg-slate-800'
                }`}
              >
                {link.isTeam && <Award className="w-4 h-4 text-amber-400 inline" />}
                {link.name}
              </a>
            ))}
          </div>

          {/* Language Selector Mobile Grid */}
          <div className="pt-2 border-t border-slate-800">
            <p className="text-xs text-slate-400 font-semibold mb-2">
              Select Language / மொழியைத் தேர்ந்தெடுக்கவும்:
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    onLanguageChange(lang);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-2.5 py-1.5 text-xs rounded-lg text-left flex items-center justify-between ${
                    currentLanguage.code === lang.code
                      ? 'bg-sky-600 text-white font-bold'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  <span>{lang.nativeName}</span>
                  <span className="text-[10px] opacity-75">{lang.code.toUpperCase()}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
