import React, { useState, useEffect } from 'react';
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  ExternalLink,
  Phone,
  FileCheck2,
  ListOrdered,
  Sparkles,
  Copy,
  Check,
  Trash2,
  AlertCircle,
  Sliders
} from 'lucide-react';
import { VoiceWaveform } from './VoiceWaveform';
import { SupportedLanguage, VoiceState, ConversationMessage } from '../types/voice';
import { KNOWLEDGE_BASE_RESPONSES, SUGGESTED_QUERIES } from '../data/siteContent';
import { LOCALIZED_QUERIES } from '../data/localizedContent';
import { TRANSLATIONS } from '../data/translations';
import { getLocalSchemeResponse } from '../utils/voiceQueryEngine';

interface VoiceAssistantProps {
  currentLanguage: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  voiceState: VoiceState;
  setVoiceState: (state: VoiceState) => void;
  isListening: boolean;
  transcript: string;
  interimTranscript: string;
  speechError: string | null;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
  speak: (text: string, langCode?: string) => void;
  stopSpeech: () => void;
  isSpeaking: boolean;
  activeQuery: string;
  setActiveQuery: (q: string) => void;
  soundEnabled: boolean;
  highContrast: boolean;
}

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({
  currentLanguage,
  voiceState,
  setVoiceState,
  isListening,
  transcript,
  interimTranscript,
  speechError,
  startListening,
  stopListening,
  resetTranscript,
  speak,
  stopSpeech,
  isSpeaking,
  activeQuery,
  setActiveQuery,
  soundEnabled,
  highContrast
}) => {
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [voiceRate, setVoiceRate] = useState(1.0);
  const [voicePitch, setVoicePitch] = useState(1.0);

  const t = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS.en;

  // Initialize with welcoming system message in user's selected language
  useEffect(() => {
    const welcomeStepsMap: Record<string, string[]> = {
      ta: [
        'கீழே உள்ள மைக் (Microphone) பொத்தானை அழுத்தி உங்கள் சொந்த மொழியில் (தமிழில்) பேசுங்கள்.',
        'அல்லது உங்கள் கேள்வியை தேடல் பெட்டியில் தட்டச்சு செய்யலாம் (எ.கா: "பிஎம் கிசான் தவணை", "100 நாள் வேலை அட்டை").',
        'மேல் பட்டியில் உள்ள மொழி விருப்பம் மூலம் எந்த நேரத்திலும் மொழியை மாற்றிக் கொள்ளலாம்.'
      ],
      te: [
        'క్రింది మైక్రోఫోన్ బటన్‌ను నొక్కి మీ మాతృభాషలో మాట్లాడండి.',
        'లేదా శోధన పెట్టెలో మీ ప్రశ్నను టైప్ చేయండి (ఉదా: "పీఎం కిసాన్", "ఉపాధి హామీ జాబ్ కార్డు").',
        'మొత్తం పోర్టల్‌ను అనువదించడానికి ఎప్పుడైనా భాషను మార్చవచ్చు.'
      ],
      hi: [
        'नीचे दिए गए माइक बटन पर क्लिक करके अपनी भाषा में बोलें।',
        'या सर्च बॉक्स में अपना सवाल टाइप करें (जैसे "पीएम किसान 17वीं किस्त", "मनरेगा जॉब कार्ड").',
        'ऊपर भाषा मेनू से किसी भी समय अपनी भाषा बदल सकते हैं।'
      ],
      ml: [
        'മൈക്രോഫോൺ ബട്ടൺ ക്ലിക്ക് ചെയ്ത് മലയാളത്തിൽ സംസാരിക്കുക.',
        'അല്ലെങ്കിൽ ചോദ്യം ടൈപ്പ് ചെയ്യുക (ഉദാ: "പിഎം കിസാൻ", "തൊഴിലുറപ്പ് കാർഡ്").',
        'മുകളിൽ നിന്ന് ഏത് സമയത്തും ഭാഷ മാറ്റാവുന്നതാണ്.'
      ],
      kn: [
        'ಮೈಕ್ರೊಫೋನ್ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ.',
        'ಅಥವಾ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ (ಉದಾ: "ಪಿಎಂ ಕಿಸಾನ್", "ನರೇಗಾ ಜಾಬ್ ಕಾರ್ಡ್").',
        'ಮೇಲ್ಭಾಗದಲ್ಲಿರುವ ಭಾಷಾ ಆಯ್ಕೆಯಿಂದ ಭಾಷೆಯನ್ನು ಬದಲಾಯಿಸಬಹುದು.'
      ],
      mr: [
        'माईक बटणावर क्लिक करून आपल्या भाषेत बोला.',
        'किंवा सर्च बॉक्समध्ये प्रश्न टाईप करा (उदा: "पीएम किसान", "जॉब कार्ड").',
        'वर दिलेल्या मेनूमधून कधीही भाषा बदलू शकता.'
      ],
      bn: [
        'মাইক্রোফোন বোতামে ক্লিক করে বাংলায় কথা বলুন।',
        'অথবা আপনার প্রশ্নটি টাইপ করুন (যেমন: "পিএম কিষাণ", "১০০ দিনের কাজ").',
        'উপরের মেনু থেকে যেকোনো সময় ভাষা পরিবর্তন করতে পারেন।'
      ],
      en: [
        'Click the microphone button below and speak in your mother tongue.',
        'Or type your question in the search box (e.g. "PM Kisan installment", "MGNREGA 100 days job card").',
        'You can change languages anytime from the top bar to translate the entire portal.'
      ]
    };

    const currentSteps = welcomeStepsMap[currentLanguage.code] || welcomeStepsMap.en;

    setMessages([
      {
        id: 'welcome-msg-' + currentLanguage.code,
        sender: 'assistant',
        text: currentLanguage.greeting,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        speechSummary: currentLanguage.greeting,
        category: 'FlowCODE Citizen Voice Console',
        steps: currentSteps
      }
    ]);
  }, [currentLanguage]);

  // When external query is passed (e.g. from Hero or Service cards)
  useEffect(() => {
    if (activeQuery) {
      handleProcessQuery(activeQuery);
      setActiveQuery('');
    }
  }, [activeQuery]);

  // When speech recognition produces a final transcript
  useEffect(() => {
    if (transcript && !isListening) {
      handleProcessQuery(transcript);
      resetTranscript();
    }
  }, [transcript, isListening]);

  // Update voice state from props
  useEffect(() => {
    if (isListening) {
      setVoiceState('listening');
    } else if (voiceState === 'listening' && !isListening) {
      if (!transcript) {
        setVoiceState('idle');
      }
    }
  }, [isListening]);

  // Query processing engine
  const handleProcessQuery = async (queryText: string) => {
    if (!queryText.trim()) return;

    setVoiceState('processing');
    const userMsgId = 'user-' + Date.now();
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newUserMsg: ConversationMessage = {
      id: userMsgId,
      sender: 'user',
      text: queryText,
      timestamp: timeStr,
      language: currentLanguage.code
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInputText('');

    try {
      let voiceData: any = null;

      // Attempt backend Gemini AI endpoint first
      try {
        const res = await fetch('/api/voice-query', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query: queryText,
            language: currentLanguage.code
          })
        });
        if (res.ok) {
          const json = await res.json();
          if (json?.data && json.data.speechSummary && json.source === 'voice-engine') {
            voiceData = json.data;
          }
        }
      } catch (apiErr) {
        console.warn('Backend voice query API notice:', apiErr);
      }

      // If backend AI key is not configured or offline, use our comprehensive multilingual scheme database
      if (!voiceData || !voiceData.speechSummary) {
        voiceData = getLocalSchemeResponse(queryText, currentLanguage.code);
      }

      const assistantMsgId = 'assistant-' + Date.now();
      const newAssistantMsg: ConversationMessage = {
        id: assistantMsgId,
        sender: 'assistant',
        text: voiceData.speechSummary || voiceData.detailedAnswer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        speechSummary: voiceData.speechSummary,
        category: voiceData.category,
        steps: voiceData.steps,
        documentsRequired: voiceData.documentsRequired,
        officialPortal: voiceData.officialPortal,
        helpline: voiceData.helpline,
        estimatedDays: voiceData.estimatedDays
      };

      setMessages((prev) => [...prev, newAssistantMsg]);
      setVoiceState('success');

      // Speak response in native language dialect if sound is enabled
      if (soundEnabled && voiceData.speechSummary) {
        speak(voiceData.speechSummary, currentLanguage.speechCode);
      }
    } catch (err) {
      console.error('Error handling query:', err);
      setVoiceState('error');
      const errText = currentLanguage.code === 'ta'
        ? 'உங்கள் கோரிக்கையை செயல்படுத்துவதில் பிழை ஏற்பட்டது. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.'
        : 'We encountered an issue processing your query. Please try again or rephrase.';

      setMessages((prev) => [
        ...prev,
        {
          id: 'err-' + Date.now(),
          sender: 'assistant',
          text: errText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  const handleMicToggle = () => {
    if (isListening) {
      stopListening();
      setVoiceState('idle');
    } else {
      stopSpeech();
      startListening();
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      handleProcessQuery(inputText.trim());
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChatHistory = () => {
    stopSpeech();
    setVoiceState('idle');
    setMessages([
      {
        id: 'reset-msg',
        sender: 'assistant',
        text: currentLanguage.greeting,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <section
      id="assistant"
      className={`py-12 md:py-20 ${
        highContrast ? 'bg-black text-white' : 'bg-slate-950 text-white'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.assistant.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {t.assistant.heading}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            {t.assistant.subheading}
          </p>
        </div>

        {/* Main Console Container */}
        <div className="rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl">
          {/* Console Header Bar */}
          <div className="bg-slate-950/80 border-b border-slate-800/80 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-3 h-3 rounded-full ${
                  voiceState === 'listening'
                    ? 'bg-rose-500 animate-ping'
                    : voiceState === 'processing'
                    ? 'bg-indigo-500 animate-spin'
                    : voiceState === 'success'
                    ? 'bg-emerald-400'
                    : voiceState === 'error'
                    ? 'bg-amber-500'
                    : 'bg-sky-400'
                }`}
              />
              <span className="text-sm font-semibold text-slate-200">
                {voiceState === 'listening'
                  ? t.assistant.listeningState
                  : voiceState === 'processing'
                  ? t.assistant.processingState
                  : t.assistant.idleState}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Pronunciation & Voice Settings Toggle */}
              <button
                type="button"
                onClick={() => setShowVoiceSettings(!showVoiceSettings)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition flex items-center gap-1.5 ${
                  showVoiceSettings
                    ? 'bg-sky-600 text-white border-sky-500'
                    : 'text-slate-300 bg-slate-800 hover:bg-slate-700 border-slate-700'
                }`}
                title="Adjust voice pronunciation rate and pitch"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Voice Tuner</span>
              </button>

              {/* Clear History */}
              <button
                id="clear-conversation-btn"
                type="button"
                onClick={clearChatHistory}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition flex items-center gap-1 cursor-pointer"
                title={t.assistant.clear}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.assistant.clear}</span>
              </button>
            </div>
          </div>

          {/* Voice Tuner Panel (Expandable) */}
          {showVoiceSettings && (
            <div className="bg-slate-900 border-b border-slate-800 px-6 py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-3">
                <span className="text-slate-400 font-medium">{t.assistant.speedLabel}</span>
                <input
                  type="range"
                  min="0.7"
                  max="1.3"
                  step="0.1"
                  value={voiceRate}
                  onChange={(e) => setVoiceRate(parseFloat(e.target.value))}
                  className="w-24 accent-sky-500 cursor-pointer"
                />
                <span className="text-sky-300 font-mono">{voiceRate}x</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-400 font-medium">{t.assistant.pitchLabel}</span>
                <input
                  type="range"
                  min="0.8"
                  max="1.2"
                  step="0.1"
                  value={voicePitch}
                  onChange={(e) => setVoicePitch(parseFloat(e.target.value))}
                  className="w-24 accent-sky-500 cursor-pointer"
                />
                <span className="text-sky-300 font-mono">{voicePitch}</span>
              </div>
              <span className="text-slate-400 italic">Dialect: {currentLanguage.speechCode}</span>
            </div>
          )}

          {/* Conversation Stream */}
          <div
            id="chat-messages-container"
            className="p-6 space-y-6 max-h-[480px] overflow-y-auto min-h-[280px] bg-gradient-to-b from-slate-900/50 to-slate-950/70"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center shrink-0 shadow-md">
                    <Mic className="w-4 h-4 text-white" />
                  </div>
                )}

                <div
                  className={`max-w-2xl rounded-2xl p-4 sm:p-5 shadow-lg transition-all ${
                    msg.sender === 'user'
                      ? 'bg-sky-600 text-white rounded-br-none'
                      : 'bg-slate-800/90 text-slate-100 border border-slate-700/70 rounded-bl-none'
                  }`}
                >
                  {/* Category Pill */}
                  {msg.category && (
                    <div className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30 mb-2">
                      {msg.category}
                    </div>
                  )}

                  {/* Main Text */}
                  <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                  {/* Step-by-Step Action Items */}
                  {msg.steps && msg.steps.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-slate-700/60 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                        <ListOrdered className="w-3.5 h-3.5" />
                        <span>{t.assistant.stepsHeading}</span>
                      </div>
                      <ol className="space-y-1.5 pl-1">
                        {msg.steps.map((step, idx) => (
                          <li key={idx} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2">
                            <span className="w-4 h-4 rounded-full bg-sky-500/20 text-sky-400 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Required Documents */}
                  {msg.documentsRequired && msg.documentsRequired.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-slate-700/60 space-y-1.5">
                      <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                        <FileCheck2 className="w-3.5 h-3.5" />
                        <span>{t.assistant.docsHeading}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.documentsRequired.map((doc, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs"
                          >
                            ✓ {doc}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Official Portal Link & Helpline Bar */}
                  {(msg.officialPortal || msg.helpline) && (
                    <div className="mt-4 pt-3 border-t border-slate-700/60 flex flex-wrap items-center gap-3">
                      {msg.officialPortal && (
                        <a
                          href={msg.officialPortal}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/20 text-sky-300 hover:bg-sky-500/30 border border-sky-500/40 transition"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>{t.assistant.portalLabel}</span>
                        </a>
                      )}
                      {msg.helpline && (
                        <a
                          href={`tel:${msg.helpline.split('/')[0].trim()}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-700/80 text-slate-200 hover:bg-slate-700 border border-slate-600 transition"
                        >
                          <Phone className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{t.assistant.helplineLabel} {msg.helpline}</span>
                        </a>
                      )}
                    </div>
                  )}

                  {/* Card Action Footer */}
                  {msg.sender === 'assistant' && (
                    <div className="mt-3 pt-2 flex items-center justify-between text-xs text-slate-400">
                      <span>{msg.timestamp}</span>
                      <div className="flex items-center gap-2">
                        {/* Listen with TTS */}
                        <button
                          type="button"
                          onClick={() => {
                            if (isSpeaking) {
                              stopSpeech();
                            } else {
                              speak(msg.speechSummary || msg.text, currentLanguage.speechCode);
                            }
                          }}
                          className="p-1.5 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-200 hover:text-white transition flex items-center gap-1 cursor-pointer"
                          title={isSpeaking ? t.assistant.stopAudio : t.assistant.readAloud}
                        >
                          {isSpeaking ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-sky-400" />}
                          <span className="text-[11px] font-medium">{isSpeaking ? t.assistant.stopAudio : t.assistant.readAloud}</span>
                        </button>

                        {/* Copy button */}
                        <button
                          type="button"
                          onClick={() => handleCopyText(msg.id, msg.text)}
                          className="p-1.5 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
                          title="Copy text"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Real-time speech listening indicator / interim transcript */}
            {isListening && (
              <div className="p-4 rounded-2xl bg-sky-950/60 border border-sky-500/40 animate-pulse flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-sky-300 uppercase tracking-wider">{t.assistant.listeningState}</p>
                  <p className="text-sm text-slate-200 italic mt-0.5">
                    {interimTranscript || transcript || 'Speak clearly in ' + currentLanguage.nativeName + '...'}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Audio Waveform Bar */}
          <div className="px-6 py-1 bg-slate-950/60 border-t border-slate-800">
            <VoiceWaveform active={isListening || isSpeaking} />
          </div>

          {/* Speech Error Banner if any */}
          {speechError && (
            <div className="px-6 py-2.5 bg-amber-950/50 border-t border-amber-800/60 text-amber-200 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{speechError}</span>
              </div>
              <span className="font-semibold text-[11px] underline cursor-pointer" onClick={() => resetTranscript()}>
                Dismiss
              </span>
            </div>
          )}

          {/* Central Interactive Microphone & Input Controls */}
          <div className="p-6 bg-slate-950/90 border-t border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {/* Glowing Microphone Button */}
              <button
                id="voice-mic-main-button"
                type="button"
                onClick={handleMicToggle}
                className={`relative w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 active:scale-95 group cursor-pointer ${
                  isListening
                    ? 'bg-gradient-to-tr from-rose-600 to-red-500 text-white shadow-rose-500/50 scale-105'
                    : 'bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 text-white shadow-sky-500/30 hover:scale-105'
                }`}
                aria-label={isListening ? t.assistant.stopListening : t.assistant.tapToSpeak}
              >
                {isListening && (
                  <span className="absolute inset-0 rounded-full border-4 border-rose-400 animate-ping opacity-75" />
                )}
                {isListening ? (
                  <MicOff className="w-9 h-9 animate-pulse" />
                ) : (
                  <Mic className="w-9 h-9 group-hover:scale-110 transition-transform" />
                )}
              </button>

              {/* Text Input Fallback Bar */}
              <form onSubmit={handleTextSubmit} className="flex-1 w-full max-w-xl">
                <div className="relative flex items-center">
                  <input
                    id="text-query-fallback-input"
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={t.assistant.inputPlaceholder}
                    className="w-full pl-4 pr-12 py-3.5 rounded-2xl bg-slate-900 border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent shadow-inner"
                  />
                  <button
                    id="text-query-submit-btn"
                    type="submit"
                    disabled={!inputText.trim()}
                    className="absolute right-2 p-2 rounded-xl bg-sky-600 text-white hover:bg-sky-500 disabled:opacity-40 disabled:hover:bg-sky-600 transition cursor-pointer"
                    aria-label="Send query"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>

            {/* Sourced Google Rural Citizen Questions */}
            <div className="pt-2">
              <p className="text-xs text-slate-400 font-semibold mb-2 text-center sm:text-left">
                {t.assistant.ruralQueriesTitle}
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                {(LOCALIZED_QUERIES[currentLanguage.code] || SUGGESTED_QUERIES).slice(0, 4).map((query, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleProcessQuery(query)}
                    className="text-xs px-3 py-1.5 rounded-full bg-slate-800/80 hover:bg-sky-900/60 hover:text-sky-300 text-slate-300 border border-slate-700/80 transition active:scale-95 cursor-pointer text-left"
                  >
                    {query}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
