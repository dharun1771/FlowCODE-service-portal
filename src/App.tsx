/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { VoiceAssistant } from './components/VoiceAssistant';
import { ServiceCatalog } from './components/ServiceCatalog';
import { HowItWorks } from './components/HowItWorks';
import { FeaturesGrid } from './components/FeaturesGrid';
import { FaqSection } from './components/FaqSection';
import { CtaSection } from './components/CtaSection';
import { TeamSection } from './components/TeamSection';
import { Footer } from './components/Footer';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import { SUPPORTED_LANGUAGES } from './data/siteContent';
import { SupportedLanguage, VoiceState, GovService } from './types/voice';

export default function App() {
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>(SUPPORTED_LANGUAGES[0]);
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [activeQuery, setActiveQuery] = useState<string>('');
  const [selectedServiceModal, setSelectedServiceModal] = useState<GovService | null>(null);

  // Accessibility State
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'larger'>('normal');
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Speech Recognition Hook
  const {
    isListening,
    transcript,
    interimTranscript,
    error: speechError,
    startListening,
    stopListening,
    resetTranscript
  } = useSpeechRecognition({
    language: currentLanguage.speechCode,
    onError: (err) => {
      console.warn('Speech Recognition Notice:', err);
      setVoiceState('error');
    }
  });

  // Speech Synthesis (TTS) Hook with enhanced pronunciation
  const { isSpeaking, speak, stop: stopSpeech } = useSpeechSynthesis();

  // Scroll to Voice Assistant when initiated from other parts
  const scrollToAssistant = () => {
    const el = document.getElementById('assistant');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartVoiceFromAnywhere = () => {
    scrollToAssistant();
    setTimeout(() => {
      stopSpeech();
      startListening();
    }, 400);
  };

  const handleSelectQueryFromAnywhere = (query: string) => {
    setActiveQuery(query);
    scrollToAssistant();
  };

  // Font size class mapper
  const getFontSizeClass = () => {
    if (fontSize === 'large') return 'text-[17px]';
    if (fontSize === 'larger') return 'text-[19px]';
    return 'text-[15px]';
  };

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-all duration-200 ${getFontSizeClass()} ${
        highContrast ? 'bg-black text-yellow-300 contrast-125' : 'bg-slate-950 text-slate-100'
      }`}
    >
      {/* 1. Header with navigation, language selector & accessibility controls */}
      <Header
        currentLanguage={currentLanguage}
        onLanguageChange={(lang) => {
          setCurrentLanguage(lang);
          stopSpeech();
        }}
        onOpenVoiceConsole={handleStartVoiceFromAnywhere}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        highContrast={highContrast}
        onHighContrastToggle={() => setHighContrast(!highContrast)}
        soundEnabled={soundEnabled}
        onSoundToggle={() => {
          if (soundEnabled) stopSpeech();
          setSoundEnabled(!soundEnabled);
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 2. Hero Section with 3D Audio Visualizer Orb */}
        <Hero
          currentLanguage={currentLanguage}
          voiceState={voiceState}
          onStartVoice={handleStartVoiceFromAnywhere}
          onSelectQuery={handleSelectQueryFromAnywhere}
          highContrast={highContrast}
        />

        {/* 3. Public Schemes and Services Directory */}
        <ServiceCatalog
          currentLanguage={currentLanguage}
          onSelectServiceQuery={handleSelectQueryFromAnywhere}
          onOpenServiceModal={(service) => setSelectedServiceModal(service)}
          highContrast={highContrast}
        />

        {/* 4. Interactive How It Works Guide */}
        <HowItWorks
          currentLanguage={currentLanguage}
          highContrast={highContrast}
        />

        {/* 5. Features Grid - Inclusive Public Infrastructure */}
        <FeaturesGrid
          currentLanguage={currentLanguage}
          highContrast={highContrast}
        />

        {/* 6. Interactive Multilingual Voice Facilitator Console */}
        <VoiceAssistant
          currentLanguage={currentLanguage}
          onLanguageChange={setCurrentLanguage}
          voiceState={voiceState}
          setVoiceState={setVoiceState}
          isListening={isListening}
          transcript={transcript}
          interimTranscript={interimTranscript}
          speechError={speechError}
          startListening={startListening}
          stopListening={stopListening}
          resetTranscript={resetTranscript}
          speak={speak}
          stopSpeech={stopSpeech}
          isSpeaking={isSpeaking}
          activeQuery={activeQuery}
          setActiveQuery={setActiveQuery}
          soundEnabled={soundEnabled}
          highContrast={highContrast}
        />

        {/* 8. Frequently Asked Questions */}
        <FaqSection
          currentLanguage={currentLanguage}
          onSpeak={(text, langCode) => {
            if (soundEnabled) speak(text, langCode || currentLanguage.speechCode);
          }}
          highContrast={highContrast}
        />

        {/* 9. Call to Action Banner */}
        <CtaSection
          currentLanguage={currentLanguage}
          onStartVoice={handleStartVoiceFromAnywhere}
          highContrast={highContrast}
        />

        {/* 10. Meet Our Team Section */}
        <TeamSection
          currentLanguage={currentLanguage}
          highContrast={highContrast}
        />
      </main>

      {/* 11. Government Portal Footer with Emergency Helplines */}
      <Footer
        currentLanguage={currentLanguage}
        highContrast={highContrast}
      />

      {/* Service Detail Modal */}
      {selectedServiceModal && (
        <ServiceDetailModal
          service={selectedServiceModal}
          currentLanguage={currentLanguage}
          onClose={() => setSelectedServiceModal(null)}
          onSelectQuery={handleSelectQueryFromAnywhere}
        />
      )}
    </div>
  );
}
